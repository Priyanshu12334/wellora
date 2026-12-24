const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../utils/nutritionDb.js');
let content = fs.readFileSync(dbPath, 'utf8');

const batch2 = {
  31:  { name: "Potato", calories: 70, protein: "1.5g", carbs: "14.9g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN F006 - Potato, brown skin, big (aloo) (per 100g)" },
  32:  { name: "Tomato", calories: 20, protein: "0.9g", carbs: "2.7g", fats: "0.5g", unit: "g", source: "IFCT 2017 ICMR-NIN D076 - Tomato, ripe, local (tamatar) (per 100g)" },
  33:  { name: "Onion", calories: 48, protein: "1.5g", carbs: "9.6g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN G017 - Onion, big (pyaaz) (per 100g)" },
  34:  { name: "Carrot", calories: 33, protein: "1.0g", carbs: "5.6g", fats: "0.5g", unit: "g", source: "IFCT 2017 ICMR-NIN F002 - Carrot, orange (gajar) (per 100g)" },
  35:  { name: "Spinach", calories: 24, protein: "2.1g", carbs: "2.1g", fats: "0.6g", unit: "g", source: "IFCT 2017 ICMR-NIN C033 - Spinach, raw (palak) (per 100g)" },
  36:  { name: "Cauliflower", calories: 23, protein: "2.2g", carbs: "2.0g", fats: "0.4g", unit: "g", source: "IFCT 2017 ICMR-NIN D036 - Cauliflower (phool gobhi) (per 100g)" },
  37:  { name: "Broccoli", calories: 34, protein: "2.8g", carbs: "6.6g", fats: "0.4g", unit: "g", source: "USDA FoodData Central - Broccoli, raw (per 100g)" },
  38:  { name: "Cabbage", calories: 22, protein: "1.4g", carbs: "3.3g", fats: "0.1g", unit: "g", source: "IFCT 2017 ICMR-NIN C015 - Cabbage, green (patta gobhi) (per 100g)" },
  39:  { name: "Green Peas", calories: 81, protein: "7.2g", carbs: "11.9g", fats: "0.1g", unit: "g", source: "IFCT 2017 ICMR-NIN D061 - Green Peas, fresh (matar) (per 100g)" },
  40:  { name: "Cucumber", calories: 20, protein: "0.7g", carbs: "3.5g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN D043 - Cucumber, green, elongate (kheera) (per 100g)" },
  41:  { name: "Capsicum", calories: 16, protein: "1.1g", carbs: "1.8g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN D033 - Capsicum, green (shimla mirch) (per 100g)" },
  42:  { name: "Beetroot", calories: 36, protein: "2.0g", carbs: "6.2g", fats: "0.1g", unit: "g", source: "IFCT 2017 ICMR-NIN F001 - Beet root (chukandar) (per 100g)" },
  43:  { name: "Garlic", calories: 124, protein: "6.9g", carbs: "21.9g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN G011 - Garlic, big clove (lehsun) (per 100g)" },
  44:  { name: "Ginger", calories: 80, protein: "1.8g", carbs: "17.8g", fats: "0.8g", unit: "g", source: "USDA FoodData Central - Ginger, raw (per 100g)" },
  45:  { name: "Mushroom", calories: 27, protein: "3.7g", carbs: "2.0g", fats: "0.4g", unit: "g", source: "IFCT 2017 ICMR-NIN J001 - Button mushroom, fresh (per 100g)" },
  46:  { name: "Ladies Finger", calories: 27, protein: "2.1g", carbs: "3.6g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN D056 - Ladies finger (bhindi, okra) (per 100g)" },
  47:  { name: "Eggplant", calories: 25, protein: "1.5g", carbs: "3.5g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN D031 - Brinjal, all varieties (baingan) (per 100g)" },
  48:  { name: "Bottle Gourd", calories: 11, protein: "0.5g", carbs: "1.7g", fats: "0.1g", unit: "g", source: "IFCT 2017 ICMR-NIN D007 - Bottle gourd, elongate, pale green (lauki) (per 100g)" },
  49:  { name: "Pumpkin", calories: 26, protein: "1g", carbs: "6.5g", fats: "0.1g", unit: "g", source: "USDA FoodData Central - Pumpkin, raw (per 100g)" },
  50:  { name: "Radish", calories: 32, protein: "0.8g", carbs: "6.6g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN F010 - Radish, elongate, white skin (mooli) (per 100g)" },
  51:  { name: "Sweet Potato", calories: 109, protein: "1.3g", carbs: "24.3g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN - Sweet potato, brown skin (shakarkand) (per 100g)" },
  52:  { name: "Bitter Gourd", calories: 21, protein: "1.4g", carbs: "2.8g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN D005 - Bitter gourd, short (karela) (per 100g)" },
  53:  { name: "Fenugreek Leaves", calories: 34, protein: "3.7g", carbs: "2.2g", fats: "0.8g", unit: "g", source: "IFCT 2017 ICMR-NIN C020 - Fenugreek leaves, raw (methi) (per 100g)" },
  54:  { name: "Coriander Leaves", calories: 31, protein: "3.5g", carbs: "1.9g", fats: "0.7g", unit: "g", source: "IFCT 2017 ICMR-NIN G009 - Coriander leaves (per 100g)" },
  55:  { name: "Mint Leaves", calories: 37, protein: "4.7g", carbs: "2.4g", fats: "2.2g", unit: "g", source: "IFCT 2017 ICMR-NIN G016 - Mint leaves (pudina) (per 100g)" },
  56:  { name: "Curry Leaves", calories: 64, protein: "7.4g", carbs: "4.5g", fats: "1.1g", unit: "g", source: "IFCT 2017 ICMR-NIN G010 - Curry leaves (kadi patta) (per 100g)" },
  57:  { name: "Asparagus", calories: 20, protein: "2.2g", carbs: "3.9g", fats: "0.1g", unit: "g", source: "USDA FoodData Central - Asparagus, raw (per 100g)" },
  58:  { name: "Celery", calories: 16, protein: "0.7g", carbs: "3g", fats: "0.2g", unit: "g", source: "USDA FoodData Central - Celery, raw (per 100g)" },
  59:  { name: "Zucchini", calories: 17, protein: "1.2g", carbs: "3.1g", fats: "0.3g", unit: "g", source: "USDA FoodData Central - Zucchini, raw (per 100g)" },
  60:  { name: "Spring Onion", calories: 32, protein: "1.8g", carbs: "7.3g", fats: "0.2g", unit: "g", source: "USDA FoodData Central - Spring onions, raw (per 100g)" },
};

const report = { batch: 2, range: "ids 31-60 (Vegetables)", verified: [] };

for (const [id, updates] of Object.entries(batch2)) {
  const idNum = parseInt(id);
  const itemStart = content.indexOf(`{ id: ${idNum},`);
  if (itemStart === -1) { console.log(`Item ${idNum} not found`); continue; }
  
  let braceDepth = 0;
  let itemEnd = itemStart;
  for (let i = itemStart; i < content.length; i++) {
    if (content[i] === '{') braceDepth++;
    if (content[i] === '}') {
      braceDepth--;
      if (braceDepth === 0) { itemEnd = i + 1; break; }
    }
  }
  const itemBlock = content.slice(itemStart, itemEnd);
  let newBlock = itemBlock;
  newBlock = newBlock.replace(/(calories:\s*)\d+/g, `$1${updates.calories}`);
  newBlock = newBlock.replace(/(protein:\s*)"[\d.]+g"/g, `$1"${updates.protein}"`);
  newBlock = newBlock.replace(/(carbs:\s*)"[\d.]+g"/g, `$1"${updates.carbs}"`);
  newBlock = newBlock.replace(/(fats:\s*)"[\d.]+g"/g, `$1"${updates.fats}"`);
  if (!itemBlock.includes('source:')) {
    const closingBrace = newBlock.lastIndexOf('}');
    newBlock = newBlock.slice(0, closingBrace) + `, source: "${updates.source}"` + newBlock.slice(closingBrace);
  }
  content = content.slice(0, itemStart) + newBlock + content.slice(itemEnd);
  
  const oldCal = itemBlock.match(/calories:\s*(\d+)/)?.[1];
  const oldP = itemBlock.match(/protein:\s*"([\d.]+)g"/)?.[1];
  const oldC = itemBlock.match(/carbs:\s*"([\d.]+)g"/)?.[1];
  const oldF = itemBlock.match(/fats:\s*"([\d.]+)g"/)?.[1];
  
  report.verified.push({
    id: idNum, name: updates.name,
    old: { calories: oldCal, protein: oldP + 'g', carbs: oldC + 'g', fats: oldF + 'g' },
    new: { calories: updates.calories, protein: updates.protein, carbs: updates.carbs, fats: updates.fats },
    source: updates.source,
    changed: oldCal !== String(updates.calories) || oldP !== updates.protein.replace('g','') || oldC !== updates.carbs.replace('g','') || oldF !== updates.fats.replace('g','')
  });
}

fs.writeFileSync(dbPath, content);
const reportPath = path.join(__dirname, 'batch-2-report.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

console.log(`Batch 2 complete. Updated ${Object.keys(batch2).length} items.`);
report.verified.forEach(r => {
  const changed = r.changed ? 'CHANGED' : 'same';
  console.log(`  [${r.id}] ${r.name}: ${changed} - C:${r.old.calories}->${r.new.calories} P:${r.old.protein}->${r.new.protein} C:${r.old.carbs}->${r.new.carbs} F:${r.old.fats}->${r.new.fats}`);
});
