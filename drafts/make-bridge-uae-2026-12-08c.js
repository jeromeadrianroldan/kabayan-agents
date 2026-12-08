// Owner 2026-12-08: tabs without installment use struck = cash × 1.10 (same as iPad cash-only). Combo Deals excluded.
const fs = require('fs'), path = require('path');
const CC = '1_XBOMhta286uVw5vOsV-t-5Nu7gAR8lLdqIE4l1XR0A';
const tabs = [['Brand New China Phones', 'UAE-BN-CHINA', 6], ['Apple Accessories', 'UAE-BN-APACC', 15],
  ['Gadgets Accessories', 'UAE-GAD', 35], ['Preloved Chromebook', 'UAE-PL-CHB', 25]];
for (const [sheet, p, n] of tabs) {
  const ops = [];
  for (let i = 1; i <= n; i++) ops.push({ op: 'update', sheet, id: `${p}-${String(i).padStart(3, '0')}`, values: { 'Struck Price (AED)': '=ROUND(Q{row}*1.1,0)' } });
  const cmd = { target: CC, agent: 'Fixer', action: `Struck price = cash × 1.10 on ${sheet}`, note: 'Owner 2026-12-08: no-installment tabs use struck = cash × 1.10', ops };
  const f = `UAE_20261208-1500_struck-${sheet.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
  fs.writeFileSync(path.join(__dirname, 'bridge-2026-12-08', f), JSON.stringify(cmd));
  console.log(f, ops.length, fs.statSync(path.join(__dirname, 'bridge-2026-12-08', f)).size);
}
