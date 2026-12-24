import { nutritionDb } from '../utils/nutritionDb.js';

console.log('=== NUTRITION DATA VALIDATION REPORT ===\n');

let flagged = 0;
let unverified = 0;

for (const food of nutritionDb) {
  const p = parseFloat(food.protein);
  const c = parseFloat(food.carbs);
  const f = parseFloat(food.fats);
  const calcCals = Math.round(4 * p + 4 * c + 9 * f);
  const actualCals = food.calories;
  const calDiffPct = actualCals ? Math.abs(actualCals - calcCals) / actualCals * 100 : 0;

  let flags = [];

  // Calorie mismatch flag (>25% difference)
  if (calDiffPct > 25 && actualCals > 10) {
    flags.push(`CALORIE MISMATCH: actual ${actualCals} vs calc ${calcCals} (${calDiffPct.toFixed(1)}% diff)`);
  }

  // Unrealistically high protein (>60g/100g for whole foods, >90g for isolates)
  if (p > 90) {
    flags.push(`PROTEIN UNREALISTICALLY HIGH: ${p}g per 100g`);
  } else if (p > 60 && !food.name.toLowerCase().includes('whey') && !food.name.toLowerCase().includes('spirulina') && !food.name.toLowerCase().includes('isolate')) {
    flags.push(`PROTEIN HIGH: ${p}g per 100g`);
  }

  // Negative or zero values for items that should have macros
  if (actualCals > 50 && p === 0 && c === 0 && f === 0) {
    flags.push('ALL MACROS ZERO but calories > 50');
  }

  // Missing source
  if (!food.source) {
    flags.push('MISSING SOURCE');
    unverified++;
  }

  if (flags.length > 0) {
    flagged++;
    console.log(`[${food.id}] ${food.name} (${food.category})`);
    for (const flag of flags) {
      console.log(`   ! ${flag}`);
    }
    console.log(`   Current: C=${actualCals} P=${food.protein} C=${food.carbs} F=${food.fats} | Calc=${calcCals}`);
    console.log('');
  }
}

console.log(`=== SUMMARY ===`);
console.log(`Total items: ${nutritionDb.length}`);
console.log(`Flagged items: ${flagged}`);
console.log(`Unverified (no source): ${unverified}`);
