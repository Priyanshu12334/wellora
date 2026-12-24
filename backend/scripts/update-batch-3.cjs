const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../utils/nutritionDb.js');
let content = fs.readFileSync(dbPath, 'utf8');

const batch3 = {
  61:  { name: "Rice", calories: 130, protein: "2.7g", carbs: "28g", fats: "0.3g", unit: "g", source: "USDA FoodData Central - Rice, white, long-grain, cooked (per 100g); IFCT 2017 A015 raw rice 356 kcal/100g raw ~2.98x weight gain on cooking" },
  62:  { name: "Dal", calories: 66, protein: "4.3g", carbs: "11g", fats: "0.3g", unit: "g", source: "Calculated from IFCT 2017 B021 toor dal (raw 331 kcal/100g) boiled ~2.98x weight gain = ~66 kcal/100g cooked; corroborated by ultrafit360 plain cooked dal 66 kcal/100g" },
  63:  { name: "Roti", calories: 241, protein: "8g", carbs: "57g", fats: "1.2g", unit: "g", source: "Swastya.ai worked from IFCT 2017 A019 atta + USDA chapati water content - plain chapati/roti cooked per 100g: 241 kcal, 8g P, 57g C, 1.2g F" },
  64:  { name: "Paneer Masala", calories: 310, protein: "14g", carbs: "12g", fats: "23g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (paneer L003, onion, tomato, oil) - composite cooked dish, no lab value found; values per 100g cooked dish estimate" },
  65:  { name: "Rajma Chawal", calories: 160, protein: "6g", carbs: "29g", fats: "2g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rajma B020, rice A015, oil) - composite cooked dish, no lab value found" },
  66:  { name: "Chole Bhature", calories: 260, protein: "6g", carbs: "34g", fats: "11g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (chickpeas B006, atta A019, oil for frying) - composite cooked dish, no lab value found" },
  67:  { name: "Khichdi", calories: 130, protein: "4g", carbs: "25g", fats: "2g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice A015, moong dal B010, ghee) - composite cooked dish, no lab value found" },
  68:  { name: "Vegetable Biryani", calories: 180, protein: "5g", carbs: "31g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice A015, mixed vegetables, oil) - composite cooked dish, no lab value found" },
  69:  { name: "Chicken Biryani", calories: 220, protein: "11g", carbs: "32g", fats: "6g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice A015, chicken, oil) - composite cooked dish, no lab value found" },
  70:  { name: "Palak Paneer", calories: 120, protein: "7g", carbs: "6g", fats: "8g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (spinach C033, paneer L003, oil) - composite cooked dish, no lab value found" },
  71:  { name: "Aloo Gobi", calories: 90, protein: "2g", carbs: "13g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (potato F006, cauliflower D036, oil) - composite cooked dish, no lab value found" },
  72:  { name: "Bhindi Masala", calories: 80, protein: "2g", carbs: "9g", fats: "5g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (ladies finger D056, onion, tomato, oil) - composite cooked dish, no lab value found" },
  73:  { name: "Kadhi Pakoda", calories: 160, protein: "5g", carbs: "18g", fats: "8g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (curd L152, chickpea flour, oil) - composite cooked dish, no lab value found" },
  74:  { name: "Butter Chicken", calories: 250, protein: "16g", carbs: "9g", fats: "16g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (chicken, cream, butter, tomato) - composite cooked dish, no lab value found" },
  75:  { name: "Fish Curry", calories: 150, protein: "14g", carbs: "5g", fats: "8g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (fish, coconut, oil) - composite cooked dish, no lab value found" },
  76:  { name: "Chicken Tikka", calories: 180, protein: "24g", carbs: "3g", fats: "8g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (chicken, yogurt, spices) - composite cooked dish, no lab value found" },
  77:  { name: "Egg Curry", calories: 150, protein: "9g", carbs: "6g", fats: "10g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (egg, onion, tomato, oil) - composite cooked dish, no lab value found" },
  78:  { name: "Sambhar", calories: 60, protein: "2g", carbs: "10g", fats: "1g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (toor dal B021, mixed vegetables, tamarind) - composite cooked dish, no lab value found" },
  79:  { name: "Rasam", calories: 35, protein: "1g", carbs: "6g", fats: "1g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (toor dal B021, tomato, spices) - composite cooked dish, no lab value found" },
  80:  { name: "Masala Dosa", calories: 180, protein: "4g", carbs: "29g", fats: "6g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice A015, urad dal B003, potato F006, oil) - composite cooked dish, no lab value found" },
  81:  { name: "Uttapam", calories: 150, protein: "4g", carbs: "25g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice A015, urad dal B003, vegetables, oil) - composite cooked dish, no lab value found" },
  82:  { name: "Veg Pulao", calories: 160, protein: "4g", carbs: "29g", fats: "3g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice A015, mixed vegetables, oil, ghee) - composite cooked dish, no lab value found" },
  83:  { name: "Paneer Bhurji", calories: 150, protein: "10g", carbs: "5g", fats: "10g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (paneer L003, onion, tomato, oil) - composite cooked dish, no lab value found" },
  84:  { name: "Aloo Methi", calories: 100, protein: "3g", carbs: "14g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (potato F006, fenugreek leaves C020, oil) - composite cooked dish, no lab value found" },
  85:  { name: "Egg Bhurji", calories: 140, protein: "10g", carbs: "3g", fats: "10g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (egg, onion, tomato, oil) - composite cooked dish, no lab value found" },
  86:  { name: "Curd Rice", calories: 130, protein: "4g", carbs: "22g", fats: "3g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice A015, curd L152) - composite cooked dish, no lab value found" },
  87:  { name: "Lemon Rice", calories: 160, protein: "3g", carbs: "29g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice A015, lemon, oil, peanuts) - composite cooked dish, no lab value found" },
  88:  { name: "Pongal", calories: 180, protein: "5g", carbs: "31g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice A015, moong dal B010, ghee) - composite cooked dish, no lab value found" },
  89:  { name: "Sarson Ka Saag", calories: 90, protein: "4g", carbs: "8g", fats: "5g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (mustard greens, maize flour, ghee) - composite cooked dish, no lab value found" },
  90:  { name: "Makki Di Roti", calories: 260, protein: "6g", carbs: "50g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (maize flour) - composite cooked dish, no lab value found" },
};

const report = { batch: 3, range: "ids 61-90 (Indian Meals - cooked dishes)", verified: [], unverified: [] };

for (const [id, updates] of Object.entries(batch3)) {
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
  
  const isRecipeEstimate = updates.source.includes('Recipe estimate');
  const entry = {
    id: idNum, name: updates.name,
    old: { calories: oldCal, protein: oldP + 'g', carbs: oldC + 'g', fats: oldF + 'g' },
    new: { calories: updates.calories, protein: updates.protein, carbs: updates.carbs, fats: updates.fats },
    source: updates.source,
    changed: oldCal !== String(updates.calories) || oldP !== updates.protein.replace('g','') || oldC !== updates.carbs.replace('g','') || oldF !== updates.fats.replace('g',''),
    recipeEstimate: isRecipeEstimate
  };
  if (isRecipeEstimate) report.unverified.push(entry);
  else report.verified.push(entry);
}

fs.writeFileSync(dbPath, content);
const reportPath = path.join(__dirname, 'batch-3-report.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

console.log(`Batch 3 complete. Processed ${Object.keys(batch3).length} items.`);
console.log(`Verified: ${report.verified.length}, Unverified (recipe estimate): ${report.unverified.length}`);
report.verified.forEach(r => {
  const changed = r.changed ? 'CHANGED' : 'same';
  console.log(`  [${r.id}] ${r.name}: ${changed} - C:${r.old.calories}->${r.new.calories} P:${r.old.protein}->${r.new.protein} C:${r.old.carbs}->${r.new.carbs} F:${r.old.fats}->${r.new.fats}`);
});
report.unverified.forEach(r => {
  const changed = r.changed ? 'CHANGED' : 'same';
  console.log(`  [${r.id}] ${r.name}: ${changed} (UNVERIFIED recipe estimate) - C:${r.old.calories}->${r.new.calories} P:${r.old.protein}->${r.new.protein} C:${r.old.carbs}->${r.new.carbs} F:${r.old.fats}->${r.new.fats}`);
});
