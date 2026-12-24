const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../utils/nutritionDb.js');
let content = fs.readFileSync(dbPath, 'utf8');

// Batch 1: Fruits (ids 1-30) - verified against IFCT 2017 (ICMR-NIN) and USDA FoodData Central
const batch1 = {
  1:  { name: "Banana", calories: 89, protein: "1.1g", carbs: "22.8g", fats: "0.3g", unit: "g", source: "USDA FoodData Central FDC 173944 - Bananas, raw (per 100g)" },
  2:  { name: "Apple", calories: 62, protein: "0.3g", carbs: "13.1g", fats: "0.6g", unit: "g", source: "IFCT 2017 ICMR-NIN E001 - Apple, big (seb) (per 100g)" },
  3:  { name: "Orange", calories: 37, protein: "0.7g", carbs: "7.9g", fats: "0.1g", unit: "g", source: "IFCT 2017 ICMR-NIN E047 - Orange, pulp (santra) (per 100g)" },
  4:  { name: "Mango", calories: 42, protein: "0.5g", carbs: "8.2g", fats: "0.6g", unit: "g", source: "IFCT 2017 ICMR-NIN E036 - Mango, ripe, banganapalli (per 100g)" },
  5:  { name: "Papaya", calories: 24, protein: "0.4g", carbs: "4.6g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN E049 - Papaya, ripe (papita) (per 100g)" },
  6:  { name: "Watermelon", calories: 20, protein: "0.6g", carbs: "3.9g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN E065 - Water melon, dark green (tarbooz) (per 100g)" },
  7:  { name: "Strawberry", calories: 32, protein: "0.7g", carbs: "7.7g", fats: "0.3g", unit: "g", source: "USDA FoodData Central - Strawberries, raw (per 100g)" },
  8:  { name: "Grape", calories: 54, protein: "0.6g", carbs: "11.8g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN E026 - Grapes, seedless, round, green (angoor) (per 100g)" },
  9:  { name: "Pineapple", calories: 43, protein: "0.5g", carbs: "9.4g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN E053 - Pineapple (ananas) (per 100g)" },
  10: { name: "Pomegranate", calories: 55, protein: "1.3g", carbs: "11.6g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN E055 - Pomegranate, maroon seeds (anar) (per 100g)" },
  11: { name: "Guava", calories: 32, protein: "1.4g", carbs: "5.1g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN E028 - Guava, white flesh (amrood) (per 100g)" },
  12: { name: "Kiwi", calories: 61, protein: "1.1g", carbs: "14.7g", fats: "0.5g", unit: "g", source: "USDA FoodData Central - Kiwi fruit, raw, green (per 100g)" },
  13: { name: "Peach", calories: 40, protein: "0.9g", carbs: "9.5g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN - Peach (per 100g)" },
  14: { name: "Pear", calories: 38, protein: "0.4g", carbs: "8.1g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN E051 - Pear (nashpati) (per 100g)" },
  15: { name: "Plum", calories: 57, protein: "0.6g", carbs: "11.4g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN - Plum (per 100g)" },
  16: { name: "Cherry", calories: 50, protein: "1g", carbs: "12.2g", fats: "0.3g", unit: "g", source: "USDA FoodData Central - Cherries, raw (per 100g)" },
  17: { name: "Blueberry", calories: 57, protein: "0.7g", carbs: "14.5g", fats: "0.3g", unit: "g", source: "USDA FoodData Central - Blueberries, raw (per 100g)" },
  18: { name: "Fig", calories: 74, protein: "0.8g", carbs: "19.2g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN E020 - Fig (per 100g)" },
  19: { name: "Apricot", calories: 48, protein: "1.4g", carbs: "11.1g", fats: "0.4g", unit: "g", source: "USDA FoodData Central - Apricots, raw (per 100g)" },
  20: { name: "Avocado", calories: 160, protein: "2g", carbs: "8.5g", fats: "14.7g", unit: "g", source: "USDA FoodData Central - Avocado, raw (per 100g)" },
  21: { name: "Raspberry", calories: 52, protein: "1.2g", carbs: "11.9g", fats: "0.7g", unit: "g", source: "USDA FoodData Central - Raspberries, raw (per 100g)" },
  22: { name: "Blackberry", calories: 43, protein: "1.4g", carbs: "9.6g", fats: "0.5g", unit: "g", source: "USDA FoodData Central - Blackberries, raw (per 100g)" },
  23: { name: "Coconut", calories: 409, protein: "3.8g", carbs: "6.3g", fats: "41.4g", unit: "g", source: "IFCT 2017 ICMR-NIN H007 - Coconut, kernel, fresh (per 100g)" },
  24: { name: "Lemon", calories: 37, protein: "0.4g", carbs: "9.3g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN - Lemon (per 100g)" },
  25: { name: "Lime", calories: 30, protein: "0.7g", carbs: "10.5g", fats: "0.2g", unit: "g", source: "USDA FoodData Central - Limes, raw (per 100g)" },
  26: { name: "Musk Melon", calories: 23, protein: "0.4g", carbs: "4.2g", fats: "0.2g", unit: "g", source: "IFCT 2017 ICMR-NIN E045 - Musk melon, orange flesh (per 100g)" },
  27: { name: "Sweet Lime", calories: 43, protein: "0.8g", carbs: "9.3g", fats: "0.3g", unit: "g", source: "IFCT 2017 ICMR-NIN E034 - Sweet lime, pulp (mosambi) (per 100g)" },
  28: { name: "Custard Apple", calories: 94, protein: "2.1g", carbs: "23.6g", fats: "0.6g", unit: "g", source: "IFCT 2017 ICMR-NIN - Custard Apple (per 100g)" },
  29: { name: "Sapodilla", calories: 73, protein: "0.9g", carbs: "13.9g", fats: "1.3g", unit: "g", source: "IFCT 2017 ICMR-NIN E060 - Sapota (chikoo) (per 100g)" },
  30: { name: "Jackfruit", calories: 72, protein: "2.7g", carbs: "23.2g", fats: "0.6g", unit: "g", source: "IFCT 2017 ICMR-NIN E030 - Jackfruit, ripe (per 100g)" },
};

// Build report
const report = { batch: 1, range: "ids 1-30 (Fruits)", verified: [], unchanged: [] };

for (const [id, updates] of Object.entries(batch1)) {
  const idNum = parseInt(id);
  // Find and replace the item object in the array
  const itemRegex = new RegExp(
    `\\{\\s*id: ${idNum},[\\s\\S]*?\\}\\s*(?=,|\\n  \\})`,
    'g'
  );
  
  // Simpler: replace specific fields within the item
  let itemContent = null;
  const itemStart = content.indexOf(`{ id: ${idNum},`);
  if (itemStart === -1) {
    console.log(`Item ${idNum} not found`);
    continue;
  }
  // Find the end of this item (next }, at start of line or followed by comma/newline)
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
  
  // Update fields within the item block
  let newBlock = itemBlock;
  newBlock = newBlock.replace(/(calories:\s*)\d+/g, `$1${updates.calories}`);
  newBlock = newBlock.replace(/(protein:\s*)"[\d.]+g"/g, `$1"${updates.protein}"`);
  newBlock = newBlock.replace(/(carbs:\s*)"[\d.]+g"/g, `$1"${updates.carbs}"`);
  newBlock = newBlock.replace(/(fats:\s*)"[\d.]+g"/g, `$1"${updates.fats}"`);
  // Add source field before closing brace
  newBlock = newBlock.replace(/\}(?=\s*[,\n])$/, `, source: "${updates.source}" }`);
  
  content = content.slice(0, itemStart) + newBlock + content.slice(itemEnd);
  
  // Read old values for report
  const oldCal = itemBlock.match(/calories:\s*(\d+)/)?.[1];
  const oldP = itemBlock.match(/protein:\s*"([\d.]+)g"/)?.[1];
  const oldC = itemBlock.match(/carbs:\s*"([\d.]+)g"/)?.[1];
  const oldF = itemBlock.match(/fats:\s*"([\d.]+)g"/)?.[1];
  
  report.verified.push({
    id: idNum,
    name: updates.name,
    old: { calories: oldCal, protein: oldP + 'g', carbs: oldC + 'g', fats: oldF + 'g' },
    new: { calories: updates.calories, protein: updates.protein, carbs: updates.carbs, fats: updates.fats },
    source: updates.source,
    changed: oldCal !== String(updates.calories) || oldP !== updates.protein.replace('g','') || oldC !== updates.carbs.replace('g','') || oldF !== updates.fats.replace('g','')
  });
}

fs.writeFileSync(dbPath, content);

// Save batch report
const reportPath = path.join(__dirname, 'batch-1-report.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

console.log(`Batch 1 complete. Updated ${Object.keys(batch1).length} items.`);
console.log(`Report saved to scripts/batch-1-report.json`);
report.verified.forEach(r => {
  const changed = r.changed ? 'CHANGED' : 'same';
  console.log(`  [${r.id}] ${r.name}: ${changed} - C:${r.old.calories}->${r.new.calories} P:${r.old.protein}->${r.new.protein} C:${r.old.carbs}->${r.new.carbs} F:${r.old.fats}->${r.new.fats}`);
});
