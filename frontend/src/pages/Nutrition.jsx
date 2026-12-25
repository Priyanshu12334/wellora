import React, { useState, useEffect } from 'react';
import { Search, Apple, Sparkles, ChefHat, Activity, ArrowRight, Trash2, RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../utils/api';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';

const Nutrition = () => {
  const getKolkataToday = () => new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date());
  const shiftDate = (date, amount) => {
    const next = new Date(`${date}T00:00:00.000Z`);
    next.setUTCDate(next.getUTCDate() + amount);
    return next.toISOString().slice(0, 10);
  };
  const [selectedLogDate, setSelectedLogDate] = useState(getKolkataToday);
  const todayLogDate = getKolkataToday();
  const [earliestLogDate, setEarliestLogDate] = useState(todayLogDate);
  const logTitle = selectedLogDate === todayLogDate
    ? "Today's log"
    : `Log · ${new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' })
        .format(new Date(`${selectedLogDate}T00:00:00.000Z`))}`;
  const [query, setQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [foodResult, setFoodResult] = useState(null);
  const [alternatives, setAlternatives] = useState([]);
  const [errorText, setErrorText] = useState('');
  const [portion, setPortion] = useState('100');
  const [logs, setLogs] = useState([]);
  const [usuals, setUsuals] = useState([]);
  const [lastAdded, setLastAdded] = useState(null);

  const [preference, setPreference] = useState(localStorage.getItem('nutritionPreference') || 'vegetarian');

  const [suggestionLoading, setSuggestionLoading] = useState(true);
  const [suggestions, setSuggestions] = useState(null);
  const [contentOpacity, setContentOpacity] = useState(1);
  const reducedMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const numericMacro = value => Number.parseFloat(String(value || 0)) || 0;
  const portionGrams = Number.parseFloat(portion);
  const portionValid = Number.isFinite(portionGrams) && portionGrams > 0;
  const getFoodPayload = (food, amount = 1) => ({
    foodId: String(food.id || food.foodId || food.name.toLowerCase()), name: food.name, portion: amount * 100,
    unit: food.unit === '100g' ? getItemUnit(food) : String(food.unit || 'g').toLowerCase(),
    calories: Math.round(numericMacro(food.calories) * amount), protein: Number((numericMacro(food.protein) * amount).toFixed(1)),
    carbs: Number((numericMacro(food.carbs) * amount).toFixed(1)), fats: Number((numericMacro(food.fats) * amount).toFixed(1))
  });
  const getItemUnit = item => item.unit === '100g'
    ? (/(^water$|juice|tea|coffee|milk|buttermilk|lassi|soda|shake|smoothie|drink|beverage|soup|nectar|kombucha|cola)/i.test(item.name) ? 'ml' : 'g')
    : String(item.unit || 'g').toLowerCase();
  const getUsualAmount = item => item.unit === '100g' ? Number(item.portion) : Number(item.portion) / 100;
  const getDisplayedQuantity = item => item.unit === '100g' ? Number(item.portion) * 100 : Number(item.portion);

  const refreshFoodLog = async (date = selectedLogDate) => {
    try {
      const res = await api.get(`/nutrition/log?date=${encodeURIComponent(date)}`);
      setLogs(res.data.logs || []);
      setUsuals(res.data.usuals || []);
      if (res.data.earliestDate) setEarliestLogDate(res.data.earliestDate);
    } catch (err) {
      console.error('Failed to load food log', err);
      const earliest = err.response?.data?.earliestDate;
      if (err.response?.status === 403 && earliest) {
        setEarliestLogDate(earliest);
        setSelectedLogDate(current => current < earliest ? earliest : current);
      }
    }
  };
  useEffect(() => { refreshFoodLog(selectedLogDate); }, [selectedLogDate]);

  const navigateLogDay = (amount) => {
    setSelectedLogDate(current => {
      const next = shiftDate(current, amount);
      if (amount < 0 && earliestLogDate && next < earliestLogDate) return current;
      if (amount > 0 && next > todayLogDate) return current;
      return next;
    });
  };

  const addFood = async (food, amount = 1) => {
    try {
      const res = await api.post('/nutrition/log', getFoodPayload(food, amount));
      if (selectedLogDate === todayLogDate) {
        setLogs(current => [res.data, ...current]);
        setLastAdded(res.data._id);
      }
      toast.success(`${food.name} added to today's log`);
    } catch (err) { toast.error(err.response?.data?.message || 'Unable to add food'); }
  };
  const saveUsual = async () => {
    try {
      const res = await api.post('/nutrition/usuals', { ...getFoodPayload(foodResult, 1), portion: portionGrams });
      setUsuals(current => [res.data, ...current.filter(item => item.name.trim().toLocaleLowerCase('en') !== res.data.name.trim().toLocaleLowerCase('en'))]);
      toast.success('Saved to your usuals');
    } catch (err) { toast.error(err.response?.data?.message || 'Unable to save usual'); }
  };
  const removeLog = async id => {
    try { await api.delete(`/nutrition/log/${id}`); setLogs(current => current.filter(item => item._id !== id)); if (lastAdded === id) setLastAdded(null); }
    catch (err) { toast.error('Unable to delete food'); }
  };
  const removeUsual = async id => {
    try { await api.delete(`/nutrition/usuals/${id}`); setUsuals(current => current.filter(item => item._id !== id)); }
    catch (err) { toast.error('Unable to remove usual'); }
  };

  // Fetch meal suggestions on load or when preference changes
  const fetchMealSuggestions = async (pref = preference) => {
    const isFirst = !suggestions;
    try {
      if (isFirst) setSuggestionLoading(true);
      const dashboardHealthScore = localStorage.getItem('dashboardHealthScore') !== null
        ? Number(localStorage.getItem('dashboardHealthScore'))
        : 0;
      const res = await api.get(`/nutrition/suggestions?preference=${pref}&healthScore=${dashboardHealthScore}`);
      setSuggestions(res.data);
      if (!isFirst && !reducedMotion) {
        setContentOpacity(0);
        requestAnimationFrame(() => requestAnimationFrame(() => setContentOpacity(1)));
      }
    } catch (err) {
      console.error('Failed to load meal suggestions', err);
    } finally {
      if (isFirst) setSuggestionLoading(false);
    }
  };

  useEffect(() => {
    localStorage.setItem('nutritionPreference', preference);
    fetchMealSuggestions(preference);
  }, [preference]);

  const handleSearch = async (e, searchQuery = query) => {
    if (e) e.preventDefault();

    const cleanQuery = searchQuery.trim();
    if (!cleanQuery) {
      toast.warn('Search query is required');
      setErrorText('Search for a food item');
      setFoodResult(null);
      setAlternatives([]);
      return;
    }

    setSearchLoading(true);
    setErrorText('');
    try {
      const res = await api.get(`/nutrition/search?q=${encodeURIComponent(cleanQuery)}`);
      setFoodResult({ ...res.data.data, unit: String(res.data.data.unit || 'g').toLowerCase() === 'ml' ? 'ml' : 'g' });
      setPortion('100');
      setAlternatives(res.data.alternatives || []);
    } catch (err) {
      console.error(err);
      setFoodResult(null);
      setAlternatives([]);
      setErrorText(err.response?.data?.message || 'Unable to fetch nutrition information.');
      toast.error(err.response?.data?.message || 'Food search failed');
    } finally {
      setSearchLoading(false);
    }
  };

  // Helper to color code health rating
  const getRatingColor = (rating) => {
    if (rating >= 8) return 'text-emerald-500 border-emerald-500/20 bg-emerald-500/10';
    if (rating >= 5) return 'text-yellow-500 border-yellow-500/20 bg-yellow-500/10';
    return 'text-rose-500 border-rose-500/20 bg-rose-500/10';
  };

  return (
    <div className="space-y-6">
      <header className="mb-4">
        <h2 className="text-lg sm:text-2xl font-bold flex items-center gap-2">
          <Apple className="text-red-500 fill-red-500 h-5 w-5 sm:h-6 sm:w-6" /> Nutrition Coach
        </h2>
        <p className="text-text-secondary text-xs sm:text-sm mt-1.5">
          Get instant nutrition insights, healthier food choices, and personalized meal recommendations tailored to your wellness journey.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start max-w-[1460px] mx-auto">
        {/* Left/Main Section: Search & Results */}
        <div className="md:col-span-2 space-y-6">
          {/* Search Bar */}
          <div className="glass-card p-6">
            <form onSubmit={e => handleSearch(e)} className="flex gap-3">
              <div className="relative flex-1">
                <input
                  type="text"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search food item (e.g. Samosa, Oats, Egg, Avocado)..."
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-surface border border-transparent focus:border-sky-500 focus:bg-card outline-none transition-all duration-200 text-text-sky text-sm"
                />
                <Search className="w-5 h-5 text-text-secondary absolute left-4 top-1/2 -translate-y-1/2 cursor-pointer" />
              </div>
              <button
                type="submit"
                disabled={searchLoading}
                className="px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-xl shadow-md shadow-sky-500/25 transition-all flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 shrink-0 text-sm"
              >
                {searchLoading ? 'Searching...' : 'Search'}
              </button>
            </form>

            {usuals.length > 0 && <div className="mt-5"><div className="text-xs font-bold uppercase tracking-wider text-text-secondary mb-2">Your usuals</div><div className="flex flex-wrap gap-2">{usuals.map(item => <div key={item._id} className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200 shadow-xs text-[#0F172A] pl-3 pr-1 py-1 text-xs md:hover:bg-slate-50 transition-colors"><button onClick={() => addFood(item, getUsualAmount(item))} className="font-semibold text-[#0F172A] cursor-pointer">{item.name} · {getDisplayedQuantity(item)} {getItemUnit(item).toLowerCase()}</button><button onClick={() => removeUsual(item._id)} aria-label={`Remove ${item.name} from usuals`} className="p-1 text-text-secondary hover:text-rose-500 cursor-pointer"><Trash2 className="w-3.5 h-3.5 cursor-pointer text-[#0F172A] hover:text-[#DC2626]" /></button></div>)}</div></div>}

            {errorText && (
              <p className="text-sm text-center text-rose-500 mt-4 font-medium">
                {errorText}
              </p>
            )}

            {!foodResult && !searchLoading && !errorText && (
              <p className="text-sm text-center text-text-secondary mt-4">
                Search any food, meal, snack, fruit, or beverage to view nutrition facts and health recommendations.
              </p>
            )}
          </div>

          {/* Search Loader Skeleton */}
          {searchLoading && (
            <div className="animate-pulse glass-card p-6 space-y-4">
              <div className="h-6 w-48 bg-slate-200 dark:bg-slate-800 rounded-md"></div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-16 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
                ))}
              </div>
              <div className="h-12 bg-slate-200 dark:bg-slate-800 rounded-xl"></div>
            </div>
          )}

          {/* Nutrition Information & Recommendation Cards */}
          {foodResult && !searchLoading && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Main Food Card */}
              <div className="glass-card p-6 space-y-4 relative overflow-hidden">
                <div className="flex justify-between items-start gap-4 flex-wrap">
                  <div>
                    <h3 className="text-2xl font-bold text-text-sky capitalize">{foodResult.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-text-secondary uppercase tracking-wider font-semibold">
                        Category: {foodResult.category}
                      </span>
                      <span className="text-xs text-white bg-sky-500 px-2 py-0.5 rounded-full font-bold">
                        {foodResult.category === 'AI Analysis' ? 'AI Sourced' : 'Verified'}
                      </span>
                    </div>
                  </div>
                  
                  {/* Health Rating Pill */}
                  <div className={`border px-3.5 py-1.5 rounded-2xl flex flex-col items-center shrink-0 ${getRatingColor(foodResult.healthRating)}`}>
                    <span className="text-lg font-bold leading-none">{foodResult.healthRating} <span className="text-xs font-normal">/ 10</span></span>
                    <span className="text-[9px] uppercase tracking-wider font-bold mt-1">Health Rating</span>
                  </div>
                </div>

                {/* Macro values Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-[#FFF7ED] border border-[#FED7AA] p-3 rounded-xl text-center">
                    <span className="text-xs font-semibold text-orange-800 block">Calories</span>
                    <span className="text-xl font-bold text-orange-900 block mt-1">{Math.round(numericMacro(foodResult.calories) * (portionValid ? portionGrams / 100 : 0))} kcal</span>
                  </div>
                  <div className="bg-[#ECFDF5] border border-[#A7F3D0] p-3 rounded-xl text-center">
                    <span className="text-xs font-semibold text-emerald-800 block">Protein</span>
                    <span className="text-xl font-bold text-emerald-900 block mt-1">{(numericMacro(foodResult.protein) * (portionValid ? portionGrams / 100 : 0)).toFixed(1)}g</span>
                  </div>
                  <div className="bg-[#FFFBEB] border border-[#FDE68A] p-3 rounded-xl text-center">
                    <span className="text-xs font-semibold text-amber-800 block">Carbs</span>
                    <span className="text-xl font-bold text-amber-900 block mt-1">{(numericMacro(foodResult.carbs) * (portionValid ? portionGrams / 100 : 0)).toFixed(1)}g</span>
                  </div>
                  <div className="bg-[#FFF1F2] border border-[#FECDD3] p-3 rounded-xl text-center">
                    <span className="text-xs font-semibold text-pink-800 block">Fats</span>
                    <span className="text-xl font-bold text-pink-900 block mt-1">{(numericMacro(foodResult.fats) * (portionValid ? portionGrams / 100 : 0)).toFixed(1)}g</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-end gap-3"><label className="text-xs font-semibold text-text-secondary">Quantity ({foodResult.unit || 'g'})<input type="text" inputMode="decimal" value={portion} onChange={e => setPortion(e.target.value)} className="block mt-1 w-28 h-10 px-3 py-0 rounded-lg bg-surface border border-border-color text-text-sky" /></label><button disabled={!portionValid} onClick={() => addFood(foodResult, portionGrams / 100)} className="h-10 px-4 w-[170px] flex-1 md:flex-none text-[14px] rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap">Add to today's log</button><button disabled={!portionValid} onClick={saveUsual} className="h-10 px-4 w-[170px] flex-1 md:flex-none text-[14px] rounded-xl bg-white border border-slate-200 shadow-xs text-text-sky font-semibold cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap">Save as usual</button></div>

                {/* Recommendation Panel */}
                <div className="p-4 bg-[#FAFAF7] border border-[#E5E7EB] rounded-xl flex items-start gap-3">
                  <Activity className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900">Recommendation</h4>
                    <p className="text-sm text-slate-800 leading-relaxed mt-1">
                      {foodResult.recommendation}
                    </p>
                  </div>
                </div>
              </div>

              {/* Suggested Alternatives Card */}
              {alternatives.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="glass-card p-6 space-y-4"
                >
                  <h3 className="font-bold text-lg text-text-sky flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-500" /> Suggested Healthy Alternatives
                  </h3>
                  <p className="text-xs text-text-secondary">
                    Consider these nutrient-dense options in the same category to support your wellness goals:
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {alternatives.map(item => (
                      <div
                        key={item.id}
                        onClick={() => {
                          setQuery(item.name);
                          handleSearch(null, item.name);
                        }}
                        className="p-3 bg-surface hover:bg-slate-200 dark:hover:bg-slate-200/60 border border-border-color hover:border-sky-500/50 rounded-xl transition-all cursor-pointer flex flex-col justify-between"
                      >
                        <div className="flex justify-between items-start gap-2">
                          <span className="font-bold text-sm text-text-sky capitalize truncate">{item.name}</span>
                          <span className="text-xs bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded-md font-bold leading-none shrink-0">{item.healthRating}/10</span>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-text-secondary mt-3">
                          <span>{item.calories} kcal</span>
                          <span className="flex items-center gap-0.5 text-sky-600 dark:text-sky-400 font-bold hover:underline">
                            Search <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}

          <div className="glass-card p-6 space-y-4"><div className="space-y-2"><div className="flex items-center justify-between gap-3"><h3 className="font-bold text-lg text-text-sky">{logTitle}</h3><div className="flex items-center gap-1"><button onClick={() => navigateLogDay(-1)} disabled={!earliestLogDate || selectedLogDate <= earliestLogDate} aria-label="View previous day" className="p-2 rounded-lg text-text-secondary hover:text-sky-600 hover:bg-surface cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"><ChevronLeft className="w-4 h-4" /></button><button onClick={() => navigateLogDay(1)} disabled={selectedLogDate >= todayLogDate} aria-label="View next day" className="p-2 rounded-lg text-text-secondary hover:text-sky-600 hover:bg-surface cursor-pointer disabled:cursor-not-allowed disabled:opacity-40"><ChevronRight className="w-4 h-4" /></button></div></div><div className="flex items-center justify-between gap-2"><div className="whitespace-nowrap sm:px-3 sm:py-1 sm:text-lg sm:font-semibold rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-slate-700"><span>{logs.length} {logs.length === 1 ? 'item' : 'items'}</span><span className="font-bold text-sky-900"> · {Math.round(logs.reduce((sum, item) => sum + item.calories, 0))} kcal</span></div><div className="flex items-center gap-1">{lastAdded && selectedLogDate === todayLogDate && <button onClick={() => removeLog(lastAdded)} className="flex items-center gap-1 text-xs text-sky-600 font-semibold cursor-pointer"><RotateCcw className="w-3.5 h-3.5 cursor-pointer" /> Undo</button>}</div></div></div>{logs.length === 0 ? <p className="text-sm text-text-secondary">No foods logged for this date.</p> : <div className="space-y-2">{logs.map(item => <div key={item._id} className="flex items-center justify-between gap-3 p-3 bg-white border border-[#E0F2FE] rounded-xl"><div><div className="text-sm font-semibold text-text-sky"><span className="capitalize">{item.name}</span> <span className="text-xs text-text-secondary font-normal">· {getDisplayedQuantity(item)} {getItemUnit(item)}</span></div><div className="text-xs text-text-secondary mt-1">{item.calories} kcal · P {item.protein}g · C {item.carbs}g · F {item.fats}g</div></div><button onClick={() => removeLog(item._id)} aria-label={`Delete ${item.name}`} className="p-2 text-text-secondary hover:text-rose-500 cursor-pointer"><Trash2 className="w-4 h-4 cursor-pointer" /></button></div>)}</div>}</div>
        </div>

        {/* Right Section: Meal Suggestions (Featured Recommendation Card) */}
    <div className="w-full space-y-6 max-w-[1460px] mx-auto" style={{ background: '#F8FAFC', backgroundImage: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(186,230,253,0.35), transparent), radial-gradient(ellipse 60% 30% at 80% 0%, rgba(187,247,208,0.25), transparent)' }}>
          <div className="glass-card p-6 w-full bg-gradient-to-br from-sky-600 to-sky-700 text-white relative overflow-hidden min-h-[430px] sm:min-h-[460px] shrink-0">
            <div className="absolute top-0 right-0 p-6 opacity-10 pointer-events-none">
              <ChefHat className="w-32 h-32" />
            </div>
            
            <div className="relative z-10 space-y-4">
              <h3 className="font-bold text-lg text-white flex items-center gap-2">
                <ChefHat className="w-5 h-5 text-yellow-300" /> Meal Recommendations
              </h3>

              {/* Food Preference Selector */}
              <div className="flex items-center justify-between bg-white/10 p-1.5 rounded-xl text-xs">
                <span className="text-white/80 font-medium ml-1">Preference</span>
                <div className="flex gap-1">
                  <button
                    onClick={() => setPreference('vegetarian')}
                    className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      preference === 'vegetarian'
                        ? 'bg-white text-sky-700 shadow-sm'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    Vegetarian
                  </button>
                  <button
                    onClick={() => setPreference('non-vegetarian')}
                    className={`px-3 py-1 rounded-lg font-semibold transition-all cursor-pointer ${
                      preference === 'non-vegetarian'
                        ? 'bg-white text-sky-700 shadow-sm'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    Non-Veg
                  </button>
                </div>
              </div>

              {suggestionLoading ? (
                <div className="animate-pulse space-y-4 pt-2">
                  <div className="h-4 w-2/3 bg-white/20 rounded"></div>
                  <div className="h-[46px] bg-white/20 rounded-xl"></div>
                  <div className="h-[46px] bg-white/20 rounded-xl"></div>
                  <div className="h-[46px] bg-white/20 rounded-xl"></div>
                  <div className="h-[40px] bg-white/20 rounded-xl"></div>
                </div>
              ) : suggestions ? (
                <div className="space-y-4" style={{ opacity: contentOpacity, transition: reducedMotion ? 'none' : 'opacity 200ms' }}>
                  <div>
                    <div className="flex justify-between items-center border-b border-white/20 pb-2">
                      <span className="text-xs text-white">Based on Daily Wellness Score</span>
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs font-bold">{suggestions.score} %</span>
                    </div>
                  </div>

                  <div className="space-y-3" key={preference}>
                    <div className="bg-white p-3 rounded-xl meal-card-in" style={{ animationDelay: '0ms' }}>
                      <span className="text-[10px] uppercase font-bold tracking-wider block" style={{ color: preference === 'vegetarian' ? '#15803D' : '#DC2626' }}>Breakfast Suggestion</span>
                      <span className="text-sm font-semibold block mt-0.5 text-slate-900">{suggestions.breakfast}</span>
                    </div>

                    <div className="bg-white p-3 rounded-xl meal-card-in" style={{ animationDelay: '80ms' }}>
                      <span className="text-[10px] uppercase font-bold tracking-wider block" style={{ color: preference === 'vegetarian' ? '#15803D' : '#DC2626' }}>Lunch Suggestion</span>
                      <span className="text-sm font-semibold block mt-0.5 text-slate-900">{suggestions.lunch}</span>
                    </div>

                    <div className="bg-white p-3 rounded-xl meal-card-in" style={{ animationDelay: '160ms' }}>
                      <span className="text-[10px] uppercase font-bold tracking-wider block" style={{ color: preference === 'vegetarian' ? '#15803D' : '#DC2626' }}>Dinner Suggestion</span>
                      <span className="text-sm font-semibold block mt-0.5 text-slate-900">{suggestions.dinner}</span>
                    </div>
                  </div>

                  <div className="p-3 bg-white/10 rounded-xl border border-white/5 text-xs italic text-center text-white/95">
                    {suggestions.advice}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-white/75 pt-2">
                  Log sleep, water, and mood on the dashboard to calculate meal recommendations.
                </p>
              )}
            </div>
          </div>

          {/* Quick FAQ info panel removed */}
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
