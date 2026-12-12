// UAE 2026-12-12: match Control Center to "Dubai Master Price list 2026" (owner request in chat).
// Usage: node make-bridge-uae-2026-12-12-prices.js <dir with Control Center tab dumps (cc2txt)>
const fs = require('fs');
const CC = process.argv[2];
const note = 'Master price list 2026-12-12';
const T = {
  SAM: 'Brand New Samsung Android Phone', IP17: 'Brand New iPhone 17', IP18: 'Brand New iPhone 18', PLIP: 'Preloved iPhones',
  PLSAM: 'Preloved Samsung', MOTO: 'Brand New Motorola', ITNK: 'Brand New Itel & Nokia', HUA: 'Brand New Huawei',
  ATAB: 'Brand New Android Tablet', WIN: 'Brand New Windows Laptop', PLWIN: 'Preloved Windows Laptop', COMBO: 'Combo Deals',
};
const FILE = k => T[k].replace('&', '_');

// read a dumped tab -> {header: value} rows keyed by ID
const tab = k => {
  const L = fs.readFileSync(`${CC}/${FILE(k)}.txt`, 'utf8').split('\n').filter(Boolean).map(l => {
    const c = {}; l.slice(l.indexOf(':') + 2).split(' | ').forEach(p => { const i = p.indexOf('='); c[p.slice(0, i)] = p.slice(i + 1); }); return c; });
  const h = L[0]; const rows = {};
  L.slice(1).forEach(r => { const o = {}; Object.keys(r).forEach(col => { if (h[col]) o[h[col]] = r[col]; }); if (o.ID) rows[o.ID] = o; });
  return rows;
};

const inst = { 'Struck Price (AED)': '=ROUND(Q{row}*1.1,0)', 'Installment Total (AED)': '=ROUND(Q{row}*1.1,0)',
  '4M': '=ROUND(Q{row}*1.1/4,0)', '6M': '=ROUND(Q{row}*1.1/6,0)', '8M': '=ROUND(Q{row}*1.1/8,0)', '12M': '=ROUND(Q{row}*1.1/12,0)' };
const ops = [];
const price = (k, id, cash, extra = {}) => ops.push({ op: 'update', sheet: T[k], id: 'UAE-' + id,
  values: Object.assign({ 'Cash Price (AED)': cash }, inst, { Notes: `${note}: cash → ${cash}` }, extra) });
const out = (k, ids) => ids.forEach(id => ops.push({ op: 'update', sheet: T[k], id: 'UAE-' + id,
  values: { Stock: 'Not in stock', Notes: `Not in ${note} — do not post` } }));
const KEEP = ['Brand', 'Model', 'Display Name', 'RAM', 'Storage', 'Color', 'Version', 'Design Extra', 'Condition', 'Warranty', 'Chip',
  'Camera', 'Battery', 'Other specs', 'Installment', 'Retail Price (AED)', 'Image URL', 'Specs verified?'];
const copyFrom = (k, sib, over) => { const s = tab(k)['UAE-' + sib]; if (!s) throw new Error('no sibling ' + sib);
  const o = {}; KEEP.forEach(h => { if (s[h] !== undefined && s[h] !== '') o[h] = s[h]; }); return Object.assign(o, over); };
const newRow = (base, id, cash, raw, installment = true) => Object.assign(base, { ID: 'UAE-' + id, 'Cash Price (AED)': cash },
  installment ? inst : {}, { Stock: 'In stock', Notes: `New in ${note}`, 'Fixer status': 'Added 2026-12-12', 'Raw text (source)': raw });

// ---- Brand New Samsung
[['BN-SAM-011', 749], ['BN-SAM-012', 899], ['BN-SAM-016', 1099], ['BN-SAM-019', 1199], ['BN-SAM-020', 1399], ['BN-SAM-022', 1249],
 ['BN-SAM-023', 1349], ['BN-SAM-026', 1499], ['BN-SAM-027', 1549], ['BN-SAM-028', 1749], ['BN-SAM-032', 4499], ['BN-SAM-033', 4649],
 ['BN-SAM-035', 5699], ['BN-SAM-036', 5599], ['BN-SAM-037', 5699], ['BN-SAM-038', 6499], ['BN-SAM-039', 5599], ['BN-SAM-040', 6799],
 ['BN-SAM-041', 2599], ['BN-SAM-044', 3699], ['BN-SAM-045', 2899], ['BN-SAM-048', 4499]].forEach(([id, p]) => price('SAM', id, p));
out('SAM', ['BN-SAM-002', 'BN-SAM-014', 'BN-SAM-015', 'BN-SAM-018', 'BN-SAM-024', 'BN-SAM-029', 'BN-SAM-030', 'BN-SAM-031',
  'BN-SAM-034', 'BN-SAM-042', 'BN-SAM-046', 'BN-SAM-049']);
ops.push({ op: 'append', sheet: T.SAM, rows: [
  newRow(copyFrom('SAM', 'BN-SAM-001', { Version: 'TDRA', 'Specs verified?': 'Needs check' }), 'BN-SAM-050', 549, 'A06 (4/64) Tra'),
  newRow({ Brand: 'Samsung', Model: 'Galaxy A18', 'Display Name': 'Samsung Galaxy A18', RAM: '4GB', Storage: '128GB', Version: 'International Version',
    Condition: 'Brand New', Warranty: 'With Warranty', Installment: 'Yes', 'Specs verified?': 'Needs check' }, 'BN-SAM-051', 799, 'A18 (4/128) ENG'),
] });

// ---- Brand New iPhone 17 (list now prices each colour separately; Japan 17 Pro 256/512 gone)
out('IP17', ['BN-IP17-005', 'BN-IP17-007', 'BN-IP17-008']);
price('IP17', 'BN-IP17-006', 4299, { Color: 'Orange', 'Raw text (source)': '17 PRO 256GB ORANGE | UAE' });
price('IP17', 'BN-IP17-009', 4999, { Color: 'Orange', 'Raw text (source)': '17 PRO 512GB ORANGE | UAE' });
price('IP17', 'BN-IP17-010', 5199, { Color: 'Blue / Silver', 'Raw text (source)': '17 PRO 512GB BLUE | UAE ; 17 PRO 512GB SILVER | UAE' });
price('IP17', 'BN-IP17-011', 4699, { Color: 'Blue', 'Raw text (source)': '17 PRO MAX 256GB BLUE | UAE' });
price('IP17', 'BN-IP17-013', 4799); price('IP17', 'BN-IP17-014', 4699);
price('IP17', 'BN-IP17-015', 5199); price('IP17', 'BN-IP17-016', 5499); price('IP17', 'BN-IP17-018', 5999);
ops.push({ op: 'append', sheet: T.IP17, rows: [
  newRow(copyFrom('IP17', 'BN-IP17-006', { Color: 'Silver' }), 'BN-IP17-019', 4499, '17 PRO 256GB SILVER | UAE'),
  newRow(copyFrom('IP17', 'BN-IP17-006', { Color: 'Blue' }), 'BN-IP17-020', 4599, '17 PRO 256GB BLUE | UAE'),
  newRow(copyFrom('IP17', 'BN-IP17-011', { Color: 'Orange' }), 'BN-IP17-021', 4599, '17 PRO MAX 256GB ORANGE | UAE'),
] });

// ---- Brand New iPhone 18: Pro Max 256GB Japan 5,799 → 5,499
['BN-IP18-024', 'BN-IP18-025', 'BN-IP18-026', 'BN-IP18-027'].forEach(id => price('IP18', id, 5499));

// ---- Preloved iPhones
price('PLIP', 'PL-IP-043', 3299);
ops.push({ op: 'append', sheet: T.PLIP, rows: [
  newRow(copyFrom('PLIP', 'PL-IP-043', { Model: 'iPhone 15 Pro Max', 'Display Name': 'Apple iPhone 15 Pro Max', Storage: '1TB' }), 'PL-IP-045', 3499, 'iphone 15 pro max 1 TB'),
  newRow(copyFrom('PLIP', 'PL-IP-043', { Storage: '512GB' }), 'PL-IP-046', 3499, 'iphone 16 pro max 512 gb'),
  newRow(copyFrom('PLIP', 'PL-IP-043', { Storage: '1TB' }), 'PL-IP-047', 3899, 'iphone 16 pro max 1 TB'),
] });

// ---- Preloved Samsung
price('PLSAM', 'PL-SAM-035', 1499);

// ---- Motorola
price('MOTO', 'BN-MOTO-003', 799); price('MOTO', 'BN-MOTO-005', 699); price('MOTO', 'BN-MOTO-006', 999);
out('MOTO', ['BN-MOTO-004', 'BN-MOTO-008', 'BN-MOTO-009', 'BN-MOTO-012', 'BN-MOTO-014']);

// ---- Itel & Nokia: Nokia no longer in the list
out('ITNK', ['BN-ITNK-006', 'BN-ITNK-007']);

// ---- Huawei: nova 14 and Mate X7 gone, nova 15 Max new
out('HUA', ['BN-HUA-001', 'BN-HUA-002']);
ops.push({ op: 'append', sheet: T.HUA, rows: [newRow({ Brand: 'Huawei', Model: 'nova 15 Max', 'Display Name': 'Huawei nova 15 Max', RAM: '8GB', Storage: '256GB',
  Condition: 'Brand New', Warranty: 'With Warranty', Installment: 'Yes', 'Specs verified?': 'Needs check' }, 'BN-HUA-003', 1199, 'NOVA 15 MAX (8/256)')] });

// ---- Android tablets
price('ATAB', 'BN-ATAB-013', 999); price('ATAB', 'BN-ATAB-014', 1399);
out('ATAB', ['BN-ATAB-008', 'BN-ATAB-010']);

// ---- Brand New Windows Laptop: the list now has 11 different models
out('WIN', ['BN-WIN-001', 'BN-WIN-002', 'BN-WIN-003', 'BN-WIN-004', 'BN-WIN-005', 'BN-WIN-006', 'BN-WIN-007', 'BN-WIN-008', 'BN-WIN-009', 'BN-WIN-010', 'BN-WIN-011']);
const lap = (n, brand, model, ram, sto, chip, other, cash, raw) => newRow({ Brand: brand, Model: model, 'Display Name': brand + ' ' + model, RAM: ram,
  Storage: sto, Chip: chip, 'Other specs': other, Condition: 'Brand New', Warranty: 'With Warranty', Installment: 'Yes', 'Specs verified?': 'Needs check' },
  'BN-WIN-' + n, cash, raw);
ops.push({ op: 'append', sheet: T.WIN, rows: [
  lap('012', 'HP', '15-FD1134NIA', '8GB', '512GB SSD', 'Intel Core 3 100U', '15.6"', 2199, 'HP 15-FD1134NIA CORE 3 100U 15.6 | 8GB 512GB SSD | 2199'),
  lap('013', 'HP', 'AI 15-FD2104TU', '8GB', '512GB SSD', 'Intel Core Ultra 5 225U', '15.6"', 2499, 'HP AI 15-FD2104TU CORE U5 225U 15.6 | 8GB 512GB SSD | 2499'),
  lap('014', 'HP', '15-FD Ultra 7 255U', '8GB', '512GB SSD', 'Intel Core Ultra 7 255U', '15.6"', 2699, 'HP 15FD ULTRA7 255U 15.6 | 8GB RAM 512GB SSD | 2700'),
  lap('015', 'HP', 'OmniBook 14-HZ0088DX', '8GB', '256GB SSD', 'Snapdragon X8', '', 2099, 'HP OMNIBOOK 14-HZ0088DX SNAPDRAGON X8 | 8GB 256GB SSD | 2100'),
  lap('016', 'HP', 'OmniBook 3 16-BY0015DX', '8GB', '256GB SSD', 'AMD Ryzen 5', '2K Touch', 2099, 'HP OMNIBOOK 3 16-BY0015DX RYZEN 5 40 2K TOUCH | 8GB 256GB SSD | 2100'),
  lap('017', 'HP', 'OmniBook 14-FM0013DX x360', '16GB', '512GB SSD', 'Intel Core Ultra 5 226V', '2K x360 Touch', 3099, 'HP OMNIBOOK 14-FM0013DX ULTRA 5 226V 2K X360 TOUCH | 16GB 512GB SSD | 3100'),
  lap('018', 'HP', 'OmniBook 16-BU0305DX', '8GB', '512GB SSD', 'Intel Core Ultra 5 225U', '2K Touch', 2399, 'HP OMNIBOOK 16-BU0305DX CORE U5 225U 2K TOUCH | 8GB 512GB SSD | 2399'),
  lap('019', 'Lenovo', 'Core i3 13th Gen', '8GB', '256GB SSD', 'Intel Core i3 13th Gen', '', 2099, 'LENOVO CORE I3-13TH | 8GB RAM 256GB SSD | 2100'),
  lap('020', 'Lenovo', 'V14 i5-13420H', '8GB', '512GB SSD', 'Intel Core i5-13420H', '14"', 2499, 'LENOVO V14 CORE I5 13420H | 8GB 512GB SSD | 2499'),
  lap('021', 'Lenovo', 'V15 i5-13420H', '8GB', '512GB SSD', 'Intel Core i5-13420H', '15.6"', 2399, 'LENOVO V15 CORE I5 13420H | 8GB 512GB SSD | 2399'),
  lap('022', 'Lenovo', 'IdeaPad Slim 3 i7-13620H', 'Needs check (list says 6GB)', '512GB SSD', 'Intel Core i7-13620H', '', 2999, 'LENOVO IP SLIM 3 I7 13620H | 6GB RAM 512G | 3000'),
] });

// ---- Preloved Windows Laptop: HP EliteBook 430 G3 gone
out('PLWIN', ['PL-WIN-006']);

// ---- Combo Deals: first combo (Sumax 18 Pro Max + iPad 4 16GB, 399) missing from Control Center (owner 2026-11-21 kept it)
ops.push({ op: 'append', sheet: T.COMBO, rows: [{ ID: 'UAE-COMBO-022', Model: 'Sumax 18 Pro Max + iPad 4 16GB', 'Display Name': 'Sumax 18 Pro Max + iPad 4 16GB',
  Condition: 'Combo', Installment: 'No', 'Cash Price (AED)': 399, Stock: 'In stock', Notes: `New in ${note}`, 'Specs verified?': 'No',
  'Fixer status': 'Added 2026-12-12', 'Raw text (source)': 'SUMAX 18 PROMAX + IPAD 4 16GB' }] });

// ---- Designs rows that did not land on 2026-12-12 (earlier bridge files used a wrong field name)
const D = (cat, ids, file, title, status) => ({ Category: cat, 'Product IDs': ids, Theme: 'Winter dark', 'Canva file': `${title} (${file}) https://www.canva.com/design/${file}/edit`,
  Version: 'winter-full-v1', Status: status, Updated: '2026-12-12' });
ops.push({ op: 'append', sheet: 'Designs', rows: [
  D('Brand New Vivo', 'UAE-BN-VIVO-001, 002, 004, 005, 006, 007 + placeholders 009, 010', 'DAHdNZkYI3Q', 'UAE – Brand New Vivo – WINTER – 2026-12-09', 'Built – awaiting owner check; 009/010 placeholder photo, do not post'),
  D('Preloved iPhones', 'UAE-PL-IP-001 to 044 (44)', 'DAHdNXt7UQM', 'UAE – Preloved iPhones – WINTER – 2026-12-09', 'Built – awaiting owner check'),
  D('Brand New Redmi', 'UAE-BN-RDM-001 to 014 (14)', 'DAHdNb6V-ug', 'UAE – Brand New Redmi – WINTER – 2026-12-09', 'Built – awaiting owner check (Xiaomi 15T/17T 5G removed 2026-12-12)'),
  D('Brand New Speakers and Headphones', 'UAE-BN-JBL-001 to 022 (22)', 'DAHdNYTcnWk', 'UAE – Speakers & Headphones (JBL) – WINTER – 2026-12-09', 'Built – awaiting owner check'),
  D('Brand New Infinix', 'UAE-BN-INF-001 to 005 + placeholder 006', 'DAHdNSoGqok', 'UAE – Brand New Infinix – WINTER – 2026-12-09', 'Built – awaiting owner check; 006 placeholder photo, do not post'),
  D('Brand New Realme', 'UAE-BN-RLM-001 to 004 (4)', 'DAHdNdEaZao', 'UAE – Brand New Realme – WINTER – 2026-12-09', 'Built – awaiting owner check'),
] });

const job = { target: '1_XBOMhta286uVw5vOsV-t-5Nu7gAR8lLdqIE4l1XR0A', agent: 'Fixer', action: 'Match Control Center to master price list (owner request 2026-12-12)',
  note: 'Price changes, new rows and Not-in-stock flags from Dubai Master Price list 2026; plus 6 missing Designs rows', ops };
const file = `${__dirname}/bridge-2026-12-08/UAE_20261212-2200_prices-master-update.txt`;
fs.writeFileSync(file, JSON.stringify(job));
const c = {}; ops.forEach(o => { const k = o.sheet + ' ' + o.op; c[k] = (c[k] || 0) + (o.rows ? o.rows.length : 1); });
console.log(file, fs.statSync(file).size, 'ops', ops.length); console.table(c);
