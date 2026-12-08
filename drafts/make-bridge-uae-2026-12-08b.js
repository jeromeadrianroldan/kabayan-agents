// Second batch, owner answers 2026-12-08 (later):
// - Preloved Chromebook: NO installment. Brand New Motorola, Brand New Itel & Nokia, Brand New Huawei,
//   Brand New Gaming Laptop (5 ASUS TUF): WITH installment.
// - Libero Flip and LG Velvet: removed (not added anywhere).
// - Samsung watches (Gadgets Accessories UAE-GAD-030..032): brand new → clear the owner check + highlight.
// Same rules as batch 1: recommended names, "(?)" dropped, no warranty text, rows without price dropped,
// Motorola Edge 70 = 1,799 (the 1,749 duplicate dropped).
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
const clean = s => (s || '').replace(/\s*\(\?\)/g, '').replace(/\s+/g, ' ').trim();

function row(src, idPrefix, n, opt) {
  const name = clean(src.Model);
  let brand = clean(src.Brand);
  if (brand === '?' || brand === '—') brand = '';
  const model = brand && name.toLowerCase().startsWith(brand.toLowerCase() + ' ') ? name.slice(brand.length + 1) : name;
  const r = {
    ID: `${idPrefix}-${String(n).padStart(3, '0')}`, Brand: brand, Model: model, 'Display Name': name,
    Condition: src.Condition, Installment: opt.inst ? 'Yes' : 'No', 'Cash Price (AED)': src.CashPrice,
    'Specs verified?': 'No', 'Fixer status': `Built ${TODAY}`, 'Raw text (source)': src.RawText,
  };
  for (const k of ['RAM', 'Storage', 'Color', 'Version', 'Chip', 'Other specs']) if (src[k]) r[k] = clean(src[k]);
  const notes = clean(src.Notes);
  if (notes) r.Notes = notes;
  if (opt.inst) {
    r['Struck Price (AED)'] = '=ROUND(Q{row}*1.1,0)';
    r['Installment Total (AED)'] = '=ROUND(Q{row}*1.1,0)';
    for (const m of [4, 6, 8, 12]) r[`${m}M`] = `=ROUND(Q{row}*1.1/${m},0)`;
  }
  return r;
}
const build = (name, prefix, src, opt) =>
  ({ name, rows: src.filter(s => s.CashPrice != null).map((s, i) => row(s, prefix, i + 1, opt)) });

const tuf = [
  ['FA506NCG-HN410', '15.6" FHD', 'Black', 'DOS', '', 3299, 'ASUS TUF FA506NCG-HN410 15.6 FHD BLACK DOS ENG KB,RYZEN 7 155,3299',
    'Chip in sheet reads "RYZEN 7 155" — Researcher to confirm'],
  ['FA608PM-RV041W', '16" WUXGA', '', 'Windows 11', 'AMD Ryzen 9 8940HX', 5799, 'ASUS TUF FA608PM-RV041W 16 WUXGA WIN11 ENG KB,RYZEN 9 8940HX,5799', ''],
  ['FA608UM-RV104', '16" WUXGA', 'Gray', 'DOS', 'AMD Ryzen 7 260', 4999, 'ASUS TUF FA608UM-RV104 16 WUXGA GRAY DOS ENG KB,RYZEN 7 260,4999', ''],
  ['FX607VU-RL233US', '16" FHD', '', 'DOS', 'Intel Core 7 240H', 4499, 'ASUS TUF FX607VU-RL233US 16 FHD | DOS ENGLISH KB ,CORE 7 240H,4499', ''],
  ['FX608JHR-RV005', '16" WUXGA', 'Gray', 'DOS', 'Intel Core i7-14650HX', 4999, 'ASUS TUF FX608JHR-RV005 16 WUXGA | GRAY | DOS ENG KB,CORE I7 14650HX,4999', ''],
].map(([code, screen, color, os, chip, p, raw, note]) => ({
  Brand: 'ASUS', Model: `ASUS TUF ${code}`, Color: color, Version: os, Chip: chip,
  'Other specs': `${screen}, English keyboard`, Condition: 'Brand New', CashPrice: p, RawText: raw, Notes: note,
}));

const plan = [
  build('Preloved Chromebook', 'UAE-PL-CHB', byTab['Preloved Chromebook'].rows, { inst: false }),
  build('Brand New Motorola', 'UAE-BN-MOTO', byTab['Brand New Motorola'].rows.filter(r => r.ID !== 'UAE-BN-MOTO-011'), { inst: true }),
  build('Brand New Itel & Nokia', 'UAE-BN-ITNK', byTab['Brand New Itel & Nokia'].rows, { inst: true }),
  build('Brand New Huawei', 'UAE-BN-HUA', byTab['Brand New Huawei'].rows, { inst: true }),
  build('Brand New Gaming Laptop', 'UAE-BN-GAME', tuf, { inst: true }),
];

const outDir = path.join(__dirname, 'bridge-2026-12-08');
const stamp = '20261208-' + (process.argv[2] || '0000');
const files = [];
for (const t of plan) {
  const cmd = { target: CC, agent: 'Fixer', action: 'Build tab ' + t.name,
    note: `${t.rows.length} products from "Dubai Master Price list 2026" (owner answers ${TODAY})`,
    ops: [{ op: 'create_sheet', name: t.name, headers: HEADERS }, { op: 'append', sheet: t.name, rows: t.rows }] };
  const slug = t.name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
  files.push([`UAE_${stamp}_tab-${slug}.txt`, cmd, t.rows.length]);
}
// Samsung watches are brand new (owner 2026-12-08)
const watchOps = [];
for (const id of ['UAE-GAD-030', 'UAE-GAD-031', 'UAE-GAD-032']) {
  watchOps.push({ op: 'update', sheet: 'Gadgets Accessories', id, values: { Condition: 'Brand New', 'Needs owner check': '' } });
  watchOps.push({ op: 'highlight', sheet: 'Gadgets Accessories', id, color: null });
}
files.push([`UAE_${stamp}_fix-gadgets-samsung-watches.txt`, { target: CC, agent: 'Fixer',
  action: 'Samsung watches are brand new', note: 'Owner 2026-12-08: GAD-030..032 brand new; owner check cleared', ops: watchOps }, 3]);

for (const [f, cmd, n] of files) { fs.writeFileSync(path.join(outDir, f), JSON.stringify(cmd)); console.log(f, n); }
for (const t of plan) for (const r of t.rows) console.log(' ', r.ID, '|', r.Brand, '|', r.Model, '|', r['Display Name'], '|', r['Cash Price (AED)'], '|', r.Notes || '');
