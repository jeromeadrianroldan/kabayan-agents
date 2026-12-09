// UAE 2026-12-09: apply owner-approved price/listing changes from "Dubai Master Price list 2026" (see price-check-2026-12-09.md)
const fs = require('fs');
const S = { POCO: 'Brand New POCO', HON: 'Brand New Honor', RDM: 'Brand New Redmi', OPPO: 'Brand New Oppo', RLM: 'Brand New Realme', INF: 'Brand New Infinix', VIVO: 'Brand New Vivo' };
const note = 'Master price list 2026-12-09';
const prices = [
  ['POCO','UAE-BN-POCO-002',649],['POCO','UAE-BN-POCO-005',2349],['POCO','UAE-BN-POCO-006',2949],['POCO','UAE-BN-POCO-007',2099],
  ['HON','UAE-BN-HON-003',749],['HON','UAE-BN-HON-004',899],['HON','UAE-BN-HON-008',2749],
  ['RDM','UAE-BN-RDM-002',1299],['RDM','UAE-BN-RDM-003',1399],['RDM','UAE-BN-RDM-004',749],['RDM','UAE-BN-RDM-005',849],['RDM','UAE-BN-RDM-009',1699],
  ['OPPO','UAE-BN-OPPO-005',1349],['OPPO','UAE-BN-OPPO-006',1549],['OPPO','UAE-BN-OPPO-007',1749],['OPPO','UAE-BN-OPPO-012',2199],
  ['RLM','UAE-BN-RLM-004',999],
  ['INF','UAE-BN-INF-001',699],
  ['VIVO','UAE-BN-VIVO-002',1349],['VIVO','UAE-BN-VIVO-004',2399],['VIVO','UAE-BN-VIVO-006',2549],['VIVO','UAE-BN-VIVO-007',2899],
];
const missing = [['POCO','UAE-BN-POCO-001'],['HON','UAE-BN-HON-001'],['HON','UAE-BN-HON-002'],
  ['OPPO','UAE-BN-OPPO-004'],['OPPO','UAE-BN-OPPO-008'],['OPPO','UAE-BN-OPPO-009'],['OPPO','UAE-BN-OPPO-010'],['OPPO','UAE-BN-OPPO-013'],
  ['VIVO','UAE-BN-VIVO-003'],['VIVO','UAE-BN-VIVO-008']];
const f = { 'Struck Price (AED)': '=ROUND(Q{row}*1.1,0)', 'Installment Total (AED)': '=ROUND(Q{row}*1.1,0)',
  '4M': '=ROUND(Q{row}*1.1/4,0)', '6M': '=ROUND(Q{row}*1.1/6,0)', '8M': '=ROUND(Q{row}*1.1/8,0)', '12M': '=ROUND(Q{row}*1.1/12,0)' };
const nr = (id, brand, model, ram, sto, cash, raw) => Object.assign({ ID: id, Brand: brand, Model: model, 'Display Name': brand + ' ' + model,
  RAM: ram, Storage: sto, Condition: 'Brand New', Warranty: 'With Warranty', Installment: 'Yes', 'Cash Price (AED)': cash }, f,
  { Stock: 'In stock', Notes: 'New in ' + note, 'Specs verified?': 'Needs check', 'Fixer status': 'Added 2026-12-09', 'Raw text (source)': raw });
const ops = [];
prices.forEach(([k, id, p]) => ops.push({ op: 'update', sheet: S[k], id, values: { 'Cash Price (AED)': p, Notes: note + ': cash → ' + p } }));
missing.forEach(([k, id]) => ops.push({ op: 'update', sheet: S[k], id, values: { Stock: 'Not in stock', Notes: 'Not in ' + note + ' — do not post' } }));
ops.push({ op: 'append', sheet: S.HON, rows: [nr('UAE-BN-HON-012','Honor','Play 20A','4GB','128GB',649,'HONOR PLAY 20A 4/128GB'), nr('UAE-BN-HON-013','Honor','X9d','8GB','256GB',1299,'HONOR  X9D 8/256')] });
ops.push({ op: 'append', sheet: S.VIVO, rows: [nr('UAE-BN-VIVO-009','Vivo','V70 Lite 5G','8GB','128GB',1199,'VIVO V70 LITE 5G (8/128)'), nr('UAE-BN-VIVO-010','Vivo','X500 5G','12GB','512GB',4399,'VIVO X500 5G (12/512)')] });
ops.push({ op: 'delete', sheet: S.RDM, ids: ['UAE-BN-RDM-015'] });
const job = { target: '1_XBOMhta286uVw5vOsV-t-5Nu7gAR8lLdqIE4l1XR0A', agent: 'Fixer', action: 'Apply master price list changes (owner OK 2026-12-09)',
  note: '22 cash prices, 4 new rows (Honor Play 20A, X9d 8/256, Vivo V70 Lite, X500), 10 rows Not in stock, Xiaomi Pad 2 (supplier error) deleted', ops };
const out = 'bridge-2026-12-08/UAE_20261209-1500_prices-master-update.txt';
fs.writeFileSync(out, JSON.stringify(job));
console.log(out, fs.statSync(out).size, 'ops', ops.length);
