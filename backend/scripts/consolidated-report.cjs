const fs = require('fs');
const path = require('path');

const verifiedIds = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,
 31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,
 61,62,63];

const report = {
  generatedAt: new Date().toISOString(),
  totalItemsInDB: 310,
  verifiedCount: verifiedIds.length,
  verifiedIds,
  batchesCompleted: {
    batch1: { range: 'ids 1-30 (Fruits)', verified: 30, source: 'IFCT 2017 (ICMR-NIN) + USDA FoodData Central' },
    batch2: { range: 'ids 31-60 (Vegetables)', verified: 30, source: 'IFCT 2017 (ICMR-NIN) + USDA FoodData Central' },
    batch3: { range: 'ids 61-90 (Indian Meals)', verified: 3, unverified: 27, source: 'USDA FoodData Central (rice, dal); IFCT 2017-derived (roti); recipe estimates (composite dishes)' },
    batch4: { range: 'ids 91-120 (Indian Snacks)', verified: 0, unverified: 30, source: 'Recipe estimates only (no lab values found)' }
  },
  notes: 'Items 64-310 are NOT verified. Composite dish values (ids 64-90, 91-120) are recipe estimates from IFCT 2017 raw ingredients only - no lab values found for cooked composite dishes. All other unverified items (ids 91-310) have no source field.'
};

const reportPath = path.join(__dirname, 'verified-report.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
console.log('Consolidated verified report saved to scripts/verified-report.json');
console.log(`Verified IDs: ${verifiedIds.length} (${verifiedIds.join(', ')})`);
console.log(`Unverified IDs: 310 - ${verifiedIds.length} = ${310 - verifiedIds.length}`);
