// Turns the 2026-12-08 draft into Sheet-bridge command files, applying the owner's answers (2026-12-08):
// - Installment YES: Preloved Windows Laptop, Brand New Android Tablet, Preloved Samsung (all series in one tab),
//   Preloved Motorola, Preloved Google Pixel.
// - Installment NO: Brand New China Phones (Airtab + Sumax + Calus in one tab, brand new), Apple Accessories,
//   Gadgets Accessories, Combo Deals.
// - No warranty text anywhere. Combo 001 (399) removed. Rows without a price removed. Small prices kept.
// - Names: Fixer's recommended names used ("(?)" dropped).
// HELD (owner did not list them): Preloved Chromebook, Brand New Motorola, Brand New Itel & Nokia, Brand New Huawei,
// Brand New Gaming Laptop, Libero Flip, LG Velvet.
const fs = require('fs');
const path = require('path');
const CC = '1_XBOMhta286uVw5vOsV-t-5Nu7gAR8lLdqIE4l1XR0A';
const TODAY = '2026-12-08';
const HEADERS = ['ID', 'Brand', 'Model', 'Display Name', 'RAM', 'Storage', 'Color', 'Version', 'Design Extra', 'Condition',
  'Warranty', 'Chip', 'Camera', 'Battery', 'Other specs', 'Installment', 'Cash Price (AED)', 'Retail Price (AED)',
  'Struck Price (AED)', 'Installment Total (AED)', '4M', '6M', '8M', '12M', 'Stock', 'Notes', 'Image URL',
  'Specs verified?', 'Fixer status', 'Needs owner check', 'Raw text (source)'];
const draft = JSON.parse(fs.readFileSync(path.join(__dirname, 'uae-new-tabs-2026-12-08.json'), 'utf8'));
const byTab = Object.fromEntries(draft.map(t => [t.tab, t]));

const cleanName = s => s.replace(/\s*\(\?\)/g, '').replace(/\s+/g, ' ').trim();
const RENAME = {
  'Microsoft Surface Touch': 'Microsoft Surface Touch',
  'Honor Pad 10 PaperMatte Wi-Fi': 'Honor Pad 10 PaperMatte Edition Wi-Fi',
  'AirPods Max–style Headphones': 'Wireless Over-Ear Headphones', // not Apple — never use the AirPods name
};
// flags answered by the owner → dropped; only these stay as owner checks
const KEEP_FLAG = /Brand new or preloved\?/;

function row(src, idPrefix, n, opt) {
  const name = RENAME[cleanName(src.Model)] || cleanName(src.Model);
  const brand = src.Brand && src.Brand !== '—' ? src.Brand.replace(/\s*\(\?\)/, '') : '';
  const model = brand && name.toLowerCase().startsWith(brand.toLowerCase() + ' ') ? name.slice(brand.length + 1) : name;
  const r = {
    ID: `${idPrefix}-${String(n).padStart(3, '0')}`,
    Brand: brand,
    Model: model,
    'Display Name': name,
    Condition: opt.condition || src.Condition,
    Installment: opt.inst ? 'Yes' : 'No',
    'Cash Price (AED)': src.CashPrice,
    'Specs verified?': 'No',
    'Fixer status': `Built ${TODAY}`,
    'Raw text (source)': src.RawText,
  };
  if (src.RAM) r.RAM = src.RAM;
  if (src.Storage) r.Storage = src.Storage;
  if (src.Color) r.Color = src.Color;
  if (src.Version) r.Version = src.Version;
  if (src.Chip) r.Chip = src.Chip;
  let notes = src.Notes || '';
  if (opt.designExtra && /Free mouse \+ laptop bag/.test(notes)) {
    r['Design Extra'] = 'FREE Mouse + Laptop Bag';
    notes = notes.replace(/Free mouse \+ laptop bag;?\s*/, '');
  }
  if (notes) r.Notes = notes;
  if (src.NeedsCheck && KEEP_FLAG.test(src.NeedsCheck)) r['Needs owner check'] = src.NeedsCheck;
  if (opt.inst) {
    r['Struck Price (AED)'] = '=ROUND(Q{row}*1.1,0)';
    r['Installment Total (AED)'] = '=ROUND(Q{row}*1.1,0)';
    for (const m of [4, 6, 8, 12]) r[`${m}M`] = `=ROUND(Q{row}*1.1/${m},0)`;
  }
  return r;
}

function build(name, idPrefix, srcRows, opt) {
  const rows = srcRows.filter(s => s.CashPrice != null).map((s, i) => row(s, idPrefix, (opt.start || 1) + i, opt));
  return { name, rows, opt };
}

const plan = [];
// existing tab — append only
const samNew = [
  ['SAMSUNG Z FOLD 3 256GB', 1699, 'Galaxy Z Fold3', '256GB'],
  ['SAMSUNG Z FOLD 4 256GB', 1899, 'Galaxy Z Fold4', '256GB'],
  ['SAMSUNG Z FOLD 5 256GB', 2199, 'Galaxy Z Fold5', '256GB'],
  ['SAMSUNG FOLD 6 256GB', 2499, 'Galaxy Z Fold6', '256GB'],
  ['SAMSUNG FOLD 7 256GB', 3499, 'Galaxy Z Fold7', '256GB'],
  ['SAMSUNG S21 FE 128GB', 599, 'Galaxy S21 FE', '128GB'],
  ['SAMSUNG S22 128GB', 899, 'Galaxy S22', '128GB'],
  ['SAMSUNG S22 ULTRA 128GB', 1299, 'Galaxy S22 Ultra', '128GB'],
  ['SAMSUNG S23 ULTRA 256GB', 1799, 'Galaxy S23 Ultra', '256GB'],
  ['SAMSUNG S24 128GB', 1299, 'Galaxy S24', '128GB'],
  ['SAMSUNG S24 ULTRA 256GB', 2199, 'Galaxy S24 Ultra', '256GB'],
  ['SAMSUNG S25 128GB', 1599, 'Galaxy S25', '128GB'],
  ['SAMSUNG S25 ULTRA 256GB', 2599, 'Galaxy S25 Ultra', '256GB'],
  ['SAMSUNG S26 ULTRA 256GB', 3199, 'Galaxy S26 Ultra', '256GB'],
].map(([raw, p, model, st]) => ({ Brand: 'Samsung', Model: 'Samsung ' + model, Storage: st, Condition: 'Preloved', CashPrice: p, RawText: raw }));
plan.push(Object.assign(build('Preloved Samsung', 'UAE-PL-SAM', samNew, { inst: true, start: 28 }), { existing: true }));

plan.push(build('Preloved Windows Laptop', 'UAE-PL-WIN', byTab['Preloved Windows Laptop'].rows, { inst: true, designExtra: true }));
plan.push(build('Brand New Android Tablet', 'UAE-BN-ATAB', byTab['Brand New Android Tablet'].rows, { inst: true }));
plan.push(build('Preloved Motorola', 'UAE-PL-MOTO', byTab['Preloved Motorola'].rows, { inst: true }));
plan.push(build('Preloved Google Pixel', 'UAE-PL-PIXEL', byTab['Preloved Google Pixel'].rows, { inst: true }));
plan.push(build('Brand New China Phones', 'UAE-BN-CHINA',
  [...byTab['Preloved Airtab'].rows, ...byTab['Preloved Sumax'].rows, ...byTab['Preloved Calus'].rows], { inst: false, condition: 'Brand New' }));
plan.push(build('Apple Accessories', 'UAE-BN-APACC', byTab['Apple Accessories'].rows, { inst: false }));
plan.push(build('Gadgets Accessories', 'UAE-GAD', byTab['Gadgets Accessories'].rows, { inst: false }));
// Combo: owner 2026-12-08 — remove combo 001 (399); keep 018 at 449
plan.push(build('Combo Deals', 'UAE-COMBO', byTab['Combo Deals'].rows.filter(r => r.ID !== 'UAE-COMBO-001'), { inst: false, condition: 'Combo' }));

const outDir = path.join(__dirname, 'bridge-2026-12-08');
fs.mkdirSync(outDir, { recursive: true });
const stamp = '20261208-' + (process.argv[2] || '0000');
const summary = [];
for (const t of plan) {
  const ops = [];
  if (!t.existing) ops.push({ op: 'create_sheet', name: t.name, headers: HEADERS });
  ops.push({ op: 'append', sheet: t.name, rows: t.rows });
  for (const r of t.rows) if (r['Needs owner check']) ops.push({ op: 'highlight', sheet: t.name, id: r.ID, color: '#FFF2CC' });
  const cmd = { target: CC, agent: 'Fixer', action: (t.existing ? 'Add rows to ' : 'Build tab ') + t.name,
    note: `${t.rows.length} products from "Dubai Master Price list 2026" (owner answers ${TODAY})`, ops };
  const slug = t.name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
  const file = `UAE_${stamp}_${t.existing ? 'add-' : 'tab-'}${slug}.txt`;
  JSON.parse(JSON.stringify(cmd)); // sanity
  fs.writeFileSync(path.join(outDir, file), JSON.stringify(cmd));
  summary.push(`${file}\t${t.rows.length} rows\t${t.rows.filter(r => r['Needs owner check']).length} flagged`);
}
console.log(summary.join('\n'));
console.log('TOTAL rows', plan.reduce((a, t) => a + t.rows.length, 0));
// quick look at names that changed
for (const t of plan) for (const r of t.rows) if (/Surface|PaperMatte|Over-Ear|Razr|Spin|X9b|Hoguo|MagSafe Wireless/.test(r['Display Name'])) console.log(' ', r.ID, r['Display Name'], '| Model:', r.Model, '| Brand:', r.Brand);
