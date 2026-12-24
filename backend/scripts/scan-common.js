import { nutritionDb } from '../utils/nutritionDb.js';
import fs from 'fs';
import path from 'path';

const verifiedIds = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,
 31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,
 61,62,63];

const verifiedSet = new Set(verifiedIds);

// Top 40 commonly eaten foods - find them in the DB
const commonNames = ['milk','curd','yogurt','yoghurt','paneer','roti','rice','dal','chhole','chana','rajma','egg','chicken','banana','poha','idli','dosa','maggi','noodle','bread','butter','cheese','tea','coffee','sugar','oil','ghee','potato','tomato','onion','sprout','soy','tofu','fish','mutton','beef','salad','soup','juice','lassi','buttermilk','coconut water'];

const commonItems = nutritionDb.filter(f => 
  commonNames.some(n => f.name.toLowerCase().includes(n))
);

console.log(`Total items in DB: ${nutritionDb.length}`);
console.log(`Verified IDs so far: ${verifiedIds.length}`);
console.log(`\nCommon food items found (${commonItems.length}):`);
commonItems.forEach(f => {
  const v = verifiedSet.has(f.id) ? 'VERIFIED' : 'NOT VERIFIED';
  const src = f.source ? 'HAS SOURCE' : 'NO SOURCE';
  console.log(`  [${f.id}] ${f.name} (${f.category}): ${v} | ${src} | C:${f.calories} P:${f.protein} C:${f.carbs} F:${f.fats} unit:${f.unit}`);
});
