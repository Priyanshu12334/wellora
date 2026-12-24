import mongoose from 'mongoose';

const usualFoodSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  foodId: { type: String, required: true },
  name: { type: String, required: true },
  portion: { type: Number, required: true, min: 0.1 },
  unit: { type: String, enum: ['g', 'ml', '100g'], default: 'g', lowercase: true },
  calories: { type: Number, required: true },
  protein: { type: Number, default: 0 },
  carbs: { type: Number, default: 0 },
  fats: { type: Number, default: 0 }
}, { timestamps: true });

usualFoodSchema.index({ userId: 1, foodId: 1 }, { unique: true });
export default mongoose.model('UsualFood', usualFoodSchema);
