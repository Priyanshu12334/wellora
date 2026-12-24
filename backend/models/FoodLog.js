import mongoose from 'mongoose';

const foodLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  day: { type: String, required: true },
  foodId: { type: String, required: true },
  name: { type: String, required: true },
  portion: { type: Number, required: true, min: 0.1 },
  unit: { type: String, enum: ['g', 'ml', '100g'], default: 'g', lowercase: true },
  calories: { type: Number, required: true },
  protein: { type: Number, default: 0 },
  carbs: { type: Number, default: 0 },
  fats: { type: Number, default: 0 }
}, { timestamps: true });

foodLogSchema.index({ userId: 1, day: 1 });
export default mongoose.model('FoodLog', foodLogSchema);
