import FoodLog from '../models/FoodLog.js';
import UsualFood from '../models/UsualFood.js';

const todayInKolkata = () => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(new Date());

const formatDateInKolkata = (date) => new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
}).format(date);

const shiftDate = (date, amount) => {
  const next = new Date(`${date}T00:00:00.000Z`);
  next.setUTCDate(next.getUTCDate() + amount);
  return next.toISOString().slice(0, 10);
};

const getEarliestAllowedDay = async (user) => {
  const today = todayInKolkata();
  const ninetyDaysAgo = shiftDate(today, -90);
  const accountCreatedAt = user.createdAt ? new Date(user.createdAt) : null;
  const hasAccountDate = accountCreatedAt && !Number.isNaN(accountCreatedAt.getTime());

  if (hasAccountDate) {
    const accountDay = formatDateInKolkata(accountCreatedAt);
    return accountDay > ninetyDaysAgo ? accountDay : ninetyDaysAgo;
  }

  const earliestLog = await FoodLog.findOne({ userId: user._id }).sort({ day: 1 }).select('day').lean();
  const earliestLogDay = earliestLog?.day || null;
  if (!earliestLogDay) return ninetyDaysAgo;
  return earliestLogDay > ninetyDaysAgo ? earliestLogDay : ninetyDaysAgo;
};

const validFood = (food) => food && typeof food.name === 'string' && food.name.trim() &&
  Number.isFinite(Number(food.calories)) && Number(food.calories) > 0 && Number(food.portion) > 0;

const foodFields = (food) => ({
  foodId: food.name.trim().toLocaleLowerCase('en'),
  name: food.name.trim(), portion: Number(food.portion), unit: String(food.unit || 'g').toLowerCase(),
  calories: Number(food.calories), protein: Number(food.protein) || 0,
  carbs: Number(food.carbs) || 0, fats: Number(food.fats) || 0
});

export const getFoodLog = async (req, res) => {
  try {
    const today = todayInKolkata();
    const requestedDay = req.query.date || today;
    const isValidDay = /^\d{4}-\d{2}-\d{2}$/.test(requestedDay) &&
      !Number.isNaN(Date.parse(`${requestedDay}T00:00:00.000Z`)) &&
      new Date(`${requestedDay}T00:00:00.000Z`).toISOString().slice(0, 10) === requestedDay;
    if (!isValidDay) return res.status(400).json({ message: 'A valid log date is required (YYYY-MM-DD)' });

    const earliestDate = await getEarliestAllowedDay(req.user);
    if (requestedDay < earliestDate) {
      return res.status(403).json({
        message: `You can only view logs from ${earliestDate} onwards`,
        earliestDate
      });
    }

    const [logs, storedUsuals] = await Promise.all([
      FoodLog.find({ userId: req.user._id, day: requestedDay }).sort({ createdAt: -1 }),
      UsualFood.find({ userId: req.user._id }).sort({ updatedAt: -1 })
    ]);
    // Remove junk entries already saved in usuals
    await UsualFood.deleteMany({ userId: req.user._id, calories: { $lte: 0 } });
    const cleanedUsuals = await UsualFood.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    const uniqueUsuals = [];
    const seenFoods = new Set();
    const duplicateIds = [];
    storedUsuals.forEach(usual => {
      const key = usual.name.trim().toLocaleLowerCase('en');
      if (seenFoods.has(key)) duplicateIds.push(usual._id);
      else { seenFoods.add(key); uniqueUsuals.push(usual); }
    });
    if (duplicateIds.length) await UsualFood.deleteMany({ userId: req.user._id, _id: { $in: duplicateIds } });
    res.json({ logs, usuals: uniqueUsuals, day: requestedDay, today, earliestDate });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

export const addFoodLog = async (req, res) => {
  try {
    if (!validFood(req.body)) return res.status(400).json({ message: 'Valid food and portion are required' });
    const log = await FoodLog.create({ userId: req.user._id, day: todayInKolkata(), ...foodFields(req.body) });
    res.status(201).json(log);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

export const saveUsualFood = async (req, res) => {
  try {
    if (!validFood(req.body)) return res.status(400).json({ message: 'Valid food and portion are required' });
    const fields = foodFields(req.body);
    const sameName = new RegExp(`^${fields.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
    const matches = await UsualFood.find({ userId: req.user._id, name: sameName }).sort({ updatedAt: -1 });
    const usual = matches[0]
      ? await UsualFood.findOneAndUpdate(
        { _id: matches[0]._id, userId: req.user._id }, { $set: fields }, { new: true, runValidators: true }
      )
      : await UsualFood.create({ userId: req.user._id, ...fields });
    if (matches.length > 1) {
      await UsualFood.deleteMany({ userId: req.user._id, _id: { $in: matches.slice(1).map(item => item._id) } });
    }
    res.status(201).json(usual);
  } catch (error) { res.status(500).json({ message: error.message }); }
};

export const deleteFoodLog = async (req, res) => {
  try {
    await FoodLog.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    res.json({ message: 'Food log entry deleted' });
  } catch (error) { res.status(500).json({ message: error.message }); }
};

export const deleteUsualFood = async (req, res) => {
  try {
    await UsualFood.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
    res.json({ message: 'Usual food removed' });
  } catch (error) { res.status(500).json({ message: error.message }); }
};
