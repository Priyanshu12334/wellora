import express from 'express';
import { searchFood, getMealSuggestions } from '../controllers/nutritionController.js';
import { protect } from '../middleware/auth.js';
import { getFoodLog, addFoodLog, saveUsualFood, deleteFoodLog, deleteUsualFood } from '../controllers/foodLogController.js';

const router = express.Router();

router.get('/search', protect, searchFood);
router.get('/suggestions', protect, getMealSuggestions);
router.get('/log', protect, getFoodLog);
router.post('/log', protect, addFoodLog);
router.delete('/log/:id', protect, deleteFoodLog);
router.post('/usuals', protect, saveUsualFood);
router.delete('/usuals/:id', protect, deleteUsualFood);

export default router;
