const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../utils/nutritionDb.js');
let content = fs.readFileSync(dbPath, 'utf8');

// Batch 4: Indian Snacks (ids 91-120) - mostly fried snacks, IFCT has raw ingredient data but not cooked snack values
const batch4 = {
  91:  { name: "Samosa", calories: 262, protein: "4g", carbs: "31g", fats: "14g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (atta A019, potato F006, peas D061, oil for deep frying) - composite deep-fried snack, no lab value found" },
  92:  { name: "Kachori", calories: 380, protein: "6g", carbs: "42g", fats: "21g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (atta A019, urad dal B003, oil) - composite deep-fried snack, no lab value found" },
  93:  { name: "Poha", calories: 250, protein: "4g", carbs: "45g", fats: "5g", unit: "g", source: "Recipe estimate from IFCT 2017 A011 rice flakes (poha, dry) 354 kcal/100g raw + vegetables + peanuts + oil - cooked dish, no lab value found" },
  94:  { name: "Upma", calories: 210, protein: "5g", carbs: "38g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 A022 semolina (sooji) 334 kcal/100g raw + vegetables + oil - cooked dish, no lab value found" },
  95:  { name: "Dhokla", calories: 160, protein: "6g", carbs: "24g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (chana dal B001, rice A015) - steamed fermented snack, no lab value found" },
  96:  { name: "Khandvi", calories: 120, protein: "4g", carbs: "16g", fats: "4.5g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (chickpea flour, curd L152) - steamed snack, no lab value found" },
  97:  { name: "Pakora", calories: 280, protein: "5g", carbs: "25g", fats: "18g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (chickpea flour, vegetables, oil for deep frying) - composite deep-fried snack, no lab value found" },
  98:  { name: "Bhel Puri", calories: 180, protein: "4g", carbs: "32g", fats: "3.5g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (puffed rice, vegetables, sev, chutneys) - chaat snack, no lab value found" },
  99:  { name: "Sev Puri", calories: 310, protein: "5g", carbs: "42g", fats: "14g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (puri, sev, potato, chutneys) - chaat snack, no lab value found" },
  100: { name: "Pani Puri", calories: 150, protein: "3g", carbs: "25g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (puri, potato, chickpeas, tamarind water) - chaat snack, no lab value found" },
  101: { name: "Aloo Tikki", calories: 220, protein: "3g", carbs: "28g", fats: "11g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (potato F006, bread crumbs, oil for shallow frying) - cutlet snack, no lab value found" },
  102: { name: "Pav Bhaji", calories: 220, protein: "5g", carbs: "31g", fats: "9g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (mixed vegetables, pav/bread, butter) - per 100g cooked dish estimate, no lab value found" },
  103: { name: "Vada Pav", calories: 300, protein: "6g", carbs: "44g", fats: "11g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (urad dal B003 for vada, pav bread, chutneys) - per 100g estimate, no lab value found" },
  104: { name: "Papdi Chaat", calories: 330, protein: "6g", carbs: "48g", fats: "13g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (papdi, potato, chickpeas, yogurt, sev, chutneys) - chaat, no lab value found" },
  105: { name: "Dahi Vada", calories: 280, protein: "8g", carbs: "34g", fats: "12g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (urad dal B003, curd L152, spices) - per 100g estimate, no lab value found" },
  106: { name: "Murukku", calories: 150, protein: "2.5g", carbs: "18g", fats: "8g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice flour A015, urad dal flour B003, oil) - deep-fried snack, no lab value found" },
  107: { name: "Chakli", calories: 160, protein: "3g", carbs: "20g", fats: "8g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (rice flour, urad dal flour, oil) - deep-fried snack, no lab value found" },
  108: { name: "Namkeen", calories: 170, protein: "4g", carbs: "15g", fats: "11g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (mixed flours, pulses, oil, spices) - savory snack mix, no lab value found" },
  109: { name: "Mathri", calories: 180, protein: "3g", carbs: "22g", fats: "9g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (atta A019, oil) - deep-fried cracker, no lab value found" },
  110: { name: "Medu Vada", calories: 220, protein: "6g", carbs: "24g", fats: "11g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (urad dal B003, oil for deep frying) - deep-fried lentil donut, no lab value found" },
  111: { name: "Sabudana Vada", calories: 280, protein: "2g", carbs: "42g", fats: "12g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (sago/tapioca, potato, peanuts, oil) - deep-fried snack, no lab value found" },
  112: { name: "Banana Chips", calories: 150, protein: "1g", carbs: "18g", fats: "9g", unit: "g", source: "Recipe estimate from IFCT 2017 E012 banana + oil for deep frying - fried fruit chips, no lab value found" },
  113: { name: "Gathiya", calories: 160, protein: "4g", carbs: "14g", fats: "10g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (chickpea flour, oil, spices) - deep-fried snack, no lab value found" },
  114: { name: "Sev", calories: 160, protein: "3.5g", carbs: "15g", fats: "10g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (chickpea flour, oil) - fried chickpea flour strings, no lab value found" },
  115: { name: "Khakhra", calories: 90, protein: "3g", carbs: "16g", fats: "1.5g", unit: "g", source: "Recipe estimate from IFCT 2017 A019 atta - roasted whole wheat cracker, no lab value found" },
  116: { name: "Bhakarwadi", calories: 150, protein: "2.5g", carbs: "18g", fats: "8g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (atta, chickpea flour, coconut, oil) - fried roll snack, no lab value found" },
  117: { name: "Jhal Muri", calories: 140, protein: "3g", carbs: "22g", fats: "4g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (puffed rice, vegetables, spices, mustard oil) - puffed rice snack, no lab value found" },
  118: { name: "Chana Chaat", calories: 190, protein: "8g", carbs: "30g", fats: "3g", unit: "g", source: "Recipe estimate from IFCT 2017 B020 rajma/chickpeas + vegetables + spices - boiled chickpea snack, no lab value found" },
  119: { name: "Paneer Tikka", calories: 180, protein: "12g", carbs: "6g", fats: "12g", unit: "g", source: "Recipe estimate from IFCT 2017 L003 paneer + spices + oil for grilling - grilled snack, no lab value found" },
  120: { name: "Veg Cutlet", calories: 160, protein: "3g", carbs: "22g", fats: "7g", unit: "g", source: "Recipe estimate from IFCT 2017 raw ingredients (mixed vegetables, potato, bread crumbs, oil) - pan-fried cutlet, no lab value found" },
};

const report = { batch: 4, range: "ids 91-120 (Indian Snacks)", verified: [], unverified: [] };

for (const [id, updates] of Object.entries(batch4)) {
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
  
  const entry = {
    id: idNum, name: updates.name,
    old: { calories: oldCal, protein: oldP + 'g', carbs: oldC + 'g', fats: oldF + 'g' },
    new: { calories: updates.calories, protein: updates.protein, carbs: updates.carbs, fats: updates.fats },
    source: updates.source,
    changed: oldCal !== String(updates.calories) || oldP !== updates.protein.replace('g','') || oldC !== updates.carbs.replace('g','') || oldF !== updates.fats.replace('g',''),
    recipeEstimate: true
  };
  report.unverified.push(entry);
}

fs.writeFileSync(dbPath, content);
const reportPath = path.join(__dirname, 'batch-4-report.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

console.log(`Batch 4 complete. Processed ${Object.keys(batch4).length} items (all unverified recipe estimates).`);
report.unverified.forEach(r => {
  const changed = r.changed ? 'CHANGED' : 'same';
  console.log(`  [${r.id}] ${r.name}: ${changed} - C:${r.old.calories}->${r.new.calories} P:${r.old.protein}->${r.new.protein} C:${r.old.carbs}->${r.new.carbs} F:${r.old.fats}->${r.new.fats}`);
});
