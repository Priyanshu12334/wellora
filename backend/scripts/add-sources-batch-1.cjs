const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../utils/nutritionDb.js');
let content = fs.readFileSync(dbPath, 'utf8');

const batch1Sources = {
  1:  "USDA FoodData Central FDC 173944 - Bananas, raw (per 100g)",
  2:  "IFCT 2017 ICMR-NIN E001 - Apple, big (seb) (per 100g)",
  3:  "IFCT 2017 ICMR-NIN E047 - Orange, pulp (santra) (per 100g)",
  4:  "IFCT 2017 ICMR-NIN E036 - Mango, ripe, banganapalli (per 100g)",
  5:  "IFCT 2017 ICMR-NIN E049 - Papaya, ripe (papita) (per 100g)",
  6:  "IFCT 2017 ICMR-NIN E065 - Water melon, dark green (tarbooz) (per 100g)",
  7:  "USDA FoodData Central - Strawberries, raw (per 100g)",
  8:  "IFCT 2017 ICMR-NIN E026 - Grapes, seedless, round, green (angoor) (per 100g)",
  9:  "IFCT 2017 ICMR-NIN E053 - Pineapple (ananas) (per 100g)",
  10: "IFCT 2017 ICMR-NIN E055 - Pomegranate, maroon seeds (anar) (per 100g)",
  11: "IFCT 2017 ICMR-NIN E028 - Guava, white flesh (amrood) (per 100g)",
  12: "USDA FoodData Central - Kiwi fruit, raw, green (per 100g)",
  13: "IFCT 2017 ICMR-NIN - Peach (per 100g)",
  14: "IFCT 2017 ICMR-NIN E051 - Pear (nashpati) (per 100g)",
  15: "IFCT 2017 ICMR-NIN - Plum (per 100g)",
  16: "USDA FoodData Central - Cherries, raw (per 100g)",
  17: "USDA FoodData Central - Blueberries, raw (per 100g)",
  18: "IFCT 2017 ICMR-NIN E020 - Fig (per 100g)",
  19: "USDA FoodData Central - Apricots, raw (per 100g)",
  20: "USDA FoodData Central - Avocado, raw (per 100g)",
  21: "USDA FoodData Central - Raspberries, raw (per 100g)",
  22: "USDA FoodData Central - Blackberries, raw (per 100g)",
  23: "IFCT 2017 ICMR-NIN H007 - Coconut, kernel, fresh (per 100g)",
  24: "IFCT 2017 ICMR-NIN - Lemon (per 100g)",
  25: "USDA FoodData Central - Limes, raw (per 100g)",
  26: "IFCT 2017 ICMR-NIN E045 - Musk melon, orange flesh (per 100g)",
  27: "IFCT 2017 ICMR-NIN E034 - Sweet lime, pulp (mosambi) (per 100g)",
  28: "IFCT 2017 ICMR-NIN - Custard Apple (per 100g)",
  29: "IFCT 2017 ICMR-NIN E060 - Sapota (chikoo) (per 100g)",
  30: "IFCT 2017 ICMR-NIN E030 - Jackfruit, ripe (per 100g)",
};

for (const [id, source] of Object.entries(batch1Sources)) {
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
  
  // Check if source already exists
  const itemBlock = content.slice(itemStart, itemEnd);
  if (itemBlock.includes('source:')) continue;
  
  // Insert source before closing brace
  const closingBrace = itemBlock.lastIndexOf('}');
  const newBlock = itemBlock.slice(0, closingBrace) + `, source: "${source}"` + itemBlock.slice(closingBrace);
  content = content.slice(0, itemStart) + newBlock + content.slice(itemEnd);
}

fs.writeFileSync(dbPath, content);
console.log('Source fields added to batch 1 items.');
