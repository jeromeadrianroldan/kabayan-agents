// Fixer draft: new UAE Control Center category tabs from the owner's
// "Dubai Master Price list 2026" (sheet 10VB7gekXf8LIR0hNeqcRKgFG8yTYcWSbLIgMeHnZp4w), read 2026-12-08.
// Output: drafts/uae-new-tabs-2026-12-08.json (+ .md preview). Not sent to Control Center yet.
// Prices are copied from the sheet; only the owner's "...99" rule is applied (logged in `priceChange`).
const fs = require('fs');
const path = require('path');

function to99(p) {
  if (p == null) return { price: null };
  if (p >= 100 && p % 10 !== 9) {
    // 3200 -> 3199, 1200 -> 1199, 300 -> 299, 370 -> 369
    const fixed = p % 100 === 0 ? p - 1 : Math.floor(p / 10) * 10 - 1;
    return { price: fixed, priceChange: `${p} → ${fixed} (owner rule: prices end in 9)` };
  }
  return { price: p };
}

// r(rawText, cash, fields)
function r(raw, cash, f = {}) { return Object.assign({ raw, cashRaw: cash }, f); }

const tabs = [];
function tab(name, prefix, condition, rows, extra = {}) { tabs.push(Object.assign({ name, prefix, condition, rows }, extra)); }

// 1. Combo Deals (BLUEPRINT §7.1: no struck price, no installments, no specs lookup)
tab('Combo Deals', 'UAE-COMBO', 'Mixed', [
  r('SUMAX 18 PROMAX + IPAD 4 16GB', 399, { model: 'Sumax 18 Pro Max + iPad 4 16GB' }),
  r('SUMAX 18 PROMAX + IPAD 4 16GB + HP G6 NONTOUCH', 529, { model: 'Sumax 18 Pro Max + iPad 4 16GB + HP G6 Non-Touch' }),
  r('SUMAX 18 PROMAX + ACER R11 FLIP AND TOUCH', 499, { model: 'Sumax 18 Pro Max + Acer R11 Flip & Touch' }),
  r('SUMAX 18 PROMAX + IPAD 4 16GB + ACER R11 FLIP AND TOUCH', 599, { model: 'Sumax 18 Pro Max + iPad 4 16GB + Acer R11 Flip & Touch' }),
  r('2PCS SUMAX 18 PROMAX', 500, { model: 'Sumax 18 Pro Max', notes: 'Qty 2 PCS' }),
  r('AIRTAB 18 PROMAX + IPAD 4 16GB', 449, { model: 'Airtab 18 Pro Max + iPad 4 16GB' }),
  r('AIRTAB 18 PROMAX + IPAD 4 16GB + HP G6 NONTOUCH', 599, { model: 'Airtab 18 Pro Max + iPad 4 16GB + HP G6 Non-Touch' }),
  r('AIRTAB 18 PROMAX + ACER R11 FLIP AND TOUCH', 549, { model: 'Airtab 18 Pro Max + Acer R11 Flip & Touch' }),
  r('AIRTAB 18 PROMAX + IPAD 4 16GB + ACER R11 FLIP AND TOUCH', 649, { model: 'Airtab 18 Pro Max + iPad 4 16GB + Acer R11 Flip & Touch' }),
  r('HP G5 NON TOUCH + IPAD 4 16GB +AIRTAB 17 PRO MAX 1TB', 549, { model: 'HP G5 Non-Touch + iPad 4 16GB + Airtab 17 Pro Max 1TB' }),
  r('IPAD 2 16GB 3PCS', 299, { model: 'iPad 2 16GB', notes: 'Qty 3 PCS' }),
  r('IPAD 4 16GB 3PCS', 399, { model: 'iPad 4 16GB', notes: 'Qty 3 PCS' }),
  r('IPAD MINI 2 16GB 3PCS', 349, { model: 'iPad Mini 2 16GB', notes: 'Qty 3 PCS' }),
  r('IPAD AIR 2 16GB 3PCS', 549, { model: 'iPad Air 2 16GB', notes: 'Qty 3 PCS' }),
  r('HP G6 NON TOUCH + IPAD 4 16GB + AIRTAB 17 PRO MAX', 549, { model: 'HP G6 Non-Touch + iPad 4 16GB + Airtab 17 Pro Max' }),
  r('HP G6 NON TOUCH + IPAD 4 16GB + SUMAX 18 PRO MAX', 599, { model: 'HP G6 Non-Touch + iPad 4 16GB + Sumax 18 Pro Max' }),
  r('IPAD 4 16GB + AIRTAB 17 PRO MAX', 399, { model: 'iPad 4 16GB + Airtab 17 Pro Max' }),
  r('IPAD 4 16GB + SUMAX 18 PRO MAX', 449, { model: 'iPad 4 16GB + Sumax 18 Pro Max', flag: 'Same items as COMBO-001 (Sumax 18 Pro Max + iPad 4 16GB, 399) but price 449 — which price is right?' }),
  r('IPAD 4 16GB + AIRATB NOTE 60 ULTRA', 399, { model: 'iPad 4 16GB + Airtab Note 60 Ultra' }),
  r('HP G6 NON TOUCH + IPAD 4 16GB', 299, { model: 'HP G6 Non-Touch + iPad 4 16GB' }),
  r('MACBOOK MINI 128GB + IPAD 4 16GB/ IPAD MINI 2 16GB', 399, { model: 'MacBook Air 11" 128GB + iPad 4 16GB + iPad Mini 2 16GB' }),
  r('HP G5 NON TOUCH + IPAD 4 16GB +SUMAX 17 PRO MAX 1TB', 499, { model: 'HP G5 Non-Touch + iPad 4 16GB + Sumax 17 Pro Max 1TB' }),
], { installment: 'No', combo: true });

// 2. Preloved Windows Laptop (all: free mouse + laptop bag)
const plw = [
  ['DELL 7280 NON TOUCH', 'I5 6TH 8/256GB', 499, 'Dell', 'Dell Latitude 7280 Non-Touch'],
  ['DELL 5270 NON TOUCH', 'I5 6TH 8/256GB', 499, 'Dell', 'Dell Latitude 5270 Non-Touch'],
  ['DELL E5450 NON TOUCH', 'I5 5TH 8/256GB', 499, 'Dell', 'Dell Latitude E5450 Non-Touch'],
  ['DELL 3410 NON TOUCH', 'I3 10TH 4/128GB', 499, 'Dell', 'Dell Latitude 3410 Non-Touch'],
  ['LENOVO T470 NON TOUCH', 'I5 6TH 8/256GB', 599, 'Lenovo', 'Lenovo ThinkPad T470 Non-Touch'],
  ['HP ELITEBOOK 430 G3 NON TOUCH', 'I5 8/256', 599, 'HP', 'HP EliteBook 430 G3 Non-Touch'],
  ['DELL LATITUDE 5490 NON TOUCH', 'I5 8TH 8/256GB', 649, 'Dell', 'Dell Latitude 5490 Non-Touch'],
  ['DELL 5400 NON TOUCH', 'I5 8TH 8/256GB', 649, 'Dell', 'Dell Latitude 5400 Non-Touch'],
  ['HP 850 G3', 'i5 6TH 8/256GB', 649, 'HP', 'HP EliteBook 850 G3'],
  ['DELL LATITUDE 5480 NON TOUCH', 'I5 7TH 8/256GB', 699, 'Dell', 'Dell Latitude 5480 Non-Touch'],
  ['DELL 5400 TOUCH', 'I5 8TH 8/256GB', 749, 'Dell', 'Dell Latitude 5400 Touch'],
  ['DELL LATITUDE 5490 TOUCH', 'I5 8TH 8/256GB', 749, 'Dell', 'Dell Latitude 5490 Touch'],
  ['Dell latitude 7200 2in1 TOUCH', 'i5-8th Gen 8GB RAM 256GB SSD', 749, 'Dell', 'Dell Latitude 7200 2-in-1 Touch'],
  ['HP 840 G5 NON  TOUCH', 'I5 8TH 8/256GB', 799, 'HP', 'HP EliteBook 840 G5 Non-Touch'],
  ['ACER SPIN', 'I5 10TH 8/256GB', 799, 'Acer', 'Acer Spin (?)'],
  ['HP 840 G5 TOUCH', 'I5 8TH 8/256GB', 849, 'HP', 'HP EliteBook 840 G5 Touch'],
  ['ACER SPIN  2IN 1', 'I5 11TH 8/256GB', 849, 'Acer', 'Acer Spin 2-in-1 (?)'],
  ['HP 845 G7', 'RYZEN 3  8/256GB', 899, 'HP', 'HP EliteBook 845 G7'],
  ['LENOVO T14 NON TOUCH', 'RYZEN 5 16/256GB', 899, 'Lenovo', 'Lenovo ThinkPad T14 Non-Touch'],
  ['HP 845 G7', 'RYZEN 5 16/256GB', 999, 'HP', 'HP EliteBook 845 G7'],
  ['LENOVO THINKPAD T14 NON TOUCH', 'I5 10TH 16/256GB', 999, 'Lenovo', 'Lenovo ThinkPad T14 Non-Touch'],
  ['DELL 5310 TOUCH', 'I5 10TH 8/256GB', 999, 'Dell', 'Dell Latitude 5310 Touch'],
  ['DELL LATITUDE 5420 NON TOUCH', 'I7 11TH 8/256GB', 1099, 'Dell', 'Dell Latitude 5420 Non-Touch'],
  ['HP DRAGONFLY TOUCH', 'I5 8TH 16/512GB', 1399, 'HP', 'HP Elite Dragonfly Touch'],
  ['HP 1030 G3 Elitebook TOUCH', 'I5 8TH 16/256GB', 1399, 'HP', 'HP EliteBook x360 1030 G3 Touch'],
  ['hp zbook firefly 14 g7 TOUCH', 'I7 10TH 16/512GB', 1599, 'HP', 'HP ZBook Firefly 14 G7 Touch'],
  ['hp zbook firefly 14 g7 NON TOUCH', 'I7 10TH 16/1 TB GB', 1899, 'HP', 'HP ZBook Firefly 14 G7 Non-Touch'],
  ['HP PRO BOOK 640 G4 NON TOUCH', 'I5 8TH 8/256GB', 699, 'HP', 'HP ProBook 640 G4 Non-Touch'],
  ['HP ZBOOK 14U G5 NON TOUCH', 'I5 8TH 8/256GB', 799, 'HP', 'HP ZBook 14u G5 Non-Touch'],
  ['WINDOW SURFACE TOUCH', 'I5 10TH 8/256GB', 999, 'Microsoft', 'Microsoft Surface (?) Touch'],
  ['LENOVO THINKPAD T14 NON TOUCH', 'I5 10TH 16/512GB', 1099, 'Lenovo', 'Lenovo ThinkPad T14 Non-Touch'],
  ['DELL VOSTRO 5481 NON TOUCH', 'I5 8TH 8/256GB', 899, 'Dell', 'Dell Vostro 5481 Non-Touch'],
  ['DELL LATITUDE 7410', 'I7 11TH 32/1 TB', 1699, 'Dell', 'Dell Latitude 7410'],
  ['HP ELITEBOOK X360 1040 G4', 'I7 8TH 16/256GB', 1299, 'HP', 'HP EliteBook x360 1040 G4'],
  ['DELL 7430 X360*', 'I7 12TH 16/256GB', 1599, 'Dell', 'Dell Latitude 7430 2-in-1'],
  ['DELL 7300', 'I7 8TH 8/256GB', 799, 'Dell', 'Dell Latitude 7300'],
  ['DELL 7490', 'I7 8TH 8/256GB', 799, 'Dell', 'Dell Latitude 7490'],
  ['DELL 7470', 'I7 6TH 8/256GB', 549, 'Dell', 'Dell Latitude 7470'],
  ['DELL 7480', 'I7 7TH 8/256GB', 699, 'Dell', 'Dell Latitude 7480'],
  ['DELL 5401', 'I7 9TH 8/256GB', 899, 'Dell', 'Dell Latitude 5401'],
];
function cpu(spec) {
  const s = spec.toUpperCase();
  let m = s.match(/I([357])[\s-]*(\d+)(ST|ND|RD|TH)/);
  if (m) return `Intel Core i${m[1]} (${m[2]}${m[3].toLowerCase()} Gen)`;
  m = s.match(/RYZEN\s*(\d)/); if (m) return `AMD Ryzen ${m[1]}`;
  m = s.match(/I([357])/); if (m) return `Intel Core i${m[1]} (gen Needs check)`;
  return '';
}
function ramStor(spec) {
  const s = spec.toUpperCase().replace(/\s+/g, ' ');
  let m = s.match(/(\d+)\s*GB RAM\s*(\d+)\s*GB/); if (m) return [m[1] + 'GB', m[2] + 'GB SSD'];
  m = s.match(/(\d+)\s*\/\s*(\d+)\s*(TB)?/);
  if (m) { const tb = m[3] || /\/\s*1\s*TB/.test(s); return [m[1] + 'GB', m[2] + (tb ? 'TB SSD' : 'GB SSD')]; }
  return ['', ''];
}
tab('Preloved Windows Laptop', 'UAE-PL-WIN', 'Preloved', plw.map(([n, spec, p, brand, model]) => {
  const [ram, storage] = ramStor(spec);
  return r(`${n} | ${spec} | free mouse + laptop bag`, p, { brand, model, ram, storage, chip: cpu(spec),
    notes: 'Free mouse + laptop bag', flag: model.includes('(?)') ? 'Model name unclear — please confirm' : undefined });
}));

// 3. Preloved Chromebook
const chb = [
  ['DELL 3180 NON TOUCH', 149, 'Dell', 'Dell Chromebook 3180 Non-Touch'],
  ['LENOVO N23', 149, 'Lenovo', 'Lenovo N23 Chromebook'],
  ['LENOVO 300E TOUCH', 199, 'Lenovo', 'Lenovo 300e Chromebook Touch'],
  ['DELL 3189 TOUCH', 199, 'Dell', 'Dell Chromebook 3189 Touch'],
  ['ACER R11 16GB TOUCH', 199, 'Acer', 'Acer Chromebook R11 Touch', '16GB'],
  ['HP G6 NON TOUCH', 149, 'HP', 'HP Chromebook 11 G6 Non-Touch'],
  ['HP G6 TOUCH', 199, 'HP', 'HP Chromebook 11 G6 Touch'],
  ['ACER C731 TOUCH', 199, 'Acer', 'Acer Chromebook 11 C731 Touch'],
  ['HP G7 NON TOUCH', 149, 'HP', 'HP Chromebook 11 G7 Non-Touch'],
  ['HP 14INCH G5 NON TOUCH', 149, 'HP', 'HP Chromebook 14 G5 Non-Touch'],
  ['HP G8 TOUCH', 199, 'HP', 'HP Chromebook 11 G8 Touch'],
  ['HP 14INCH TOUCH', 249, 'HP', 'HP Chromebook 14 Touch (?)'],
  ['HP 360* TOUCH 128GB WHITE/ OPEN BOX', 499, 'HP', 'HP Chromebook x360 Touch', '128GB', 'White', 'Open Box'],
  ['HP 360* TOUCH 128GB BLUE /OPEN BOX', null, 'HP', 'HP Chromebook x360 Touch', '128GB', 'Blue', 'Open Box'],
  ['DELL 3100 TOUCH', 199, 'Dell', 'Dell Chromebook 3100 Touch'],
  ['EVOLE', 199, '?', 'Evole (?)'],
  ['DELL P22 NON TOUCH', 149, 'Dell', 'Dell Chromebook P22 (?) Non-Touch'],
  ['DELL P22 TOUCH', 119, 'Dell', 'Dell Chromebook P22 (?) Touch'],
  ['HP G8 NON TOUCH', 149, 'HP', 'HP Chromebook 11 G8 Non-Touch'],
  ['ACER C731 NON TOUCH', 149, 'Acer', 'Acer Chromebook 11 C731 Non-Touch'],
  ['HP G5 NON TOUCH', 149, 'HP', 'HP Chromebook 11 G5 Non-Touch'],
  ['HP G5 TOUCH', 199, 'HP', 'HP Chromebook 11 G5 Touch'],
  ['HP G1 360* TOUCH', 249, 'HP', 'HP Chromebook x360 11 G1 Touch'],
  ['HP G2 360* TOUCH', 249, 'HP', 'HP Chromebook x360 11 G2 Touch'],
  ['ASUS C204M TOUCH', 149, 'ASUS', 'ASUS Chromebook C204 Touch (?)'],
  ['ACER 15.6 TOUCH', 399, 'Acer', 'Acer Chromebook 15 Touch (?)'],
];
tab('Preloved Chromebook', 'UAE-PL-CHB', 'Preloved', chb.map(([n, p, brand, model, storage = '', color = '', cond]) =>
  r(n, p, { brand, model, storage, color, condition: cond,
    flag: p == null ? 'No price in the sheet' : model.includes('(?)') ? 'Model name unclear — please confirm' : undefined })));

// 4. Brand New Android Tablet
tab('Brand New Android Tablet', 'UAE-BN-ATAB', 'Brand New', [
  r('A11 X133 Wi-Fi (4/64) 8.7"', 599, { brand: 'Samsung', model: 'Samsung Galaxy Tab A11 8.7" Wi-Fi', ram: '4GB', storage: '64GB', notes: 'SM-X133' }),
  r('A11 X133 Wi-Fi (8/128) 8.7"', 799, { brand: 'Samsung', model: 'Samsung Galaxy Tab A11 8.7" Wi-Fi', ram: '8GB', storage: '128GB', notes: 'SM-X133' }),
  r('A11 X135 4G (4/64) 8.7"', 649, { brand: 'Samsung', model: 'Samsung Galaxy Tab A11 8.7" 4G', ram: '4GB', storage: '64GB', notes: 'SM-X135' }),
  r('A11 X135 4G (8/128) 8.7"', 799, { brand: 'Samsung', model: 'Samsung Galaxy Tab A11 8.7" 4G', ram: '8GB', storage: '128GB', notes: 'SM-X135' }),
  r('A11 + X230 Wifi (6/128)Tra', 899, { brand: 'Samsung', model: 'Samsung Galaxy Tab A11+ Wi-Fi', ram: '6GB', storage: '128GB', version: 'TDRA', notes: 'SM-X230' }),
  r('A11 + X236 5G (6/128)Tra', 1099, { brand: 'Samsung', model: 'Samsung Galaxy Tab A11+ 5G', ram: '6GB', storage: '128GB', version: 'TDRA', notes: 'SM-X236' }),
  r('A11 + X230 Wifi (8/256)', 1199, { brand: 'Samsung', model: 'Samsung Galaxy Tab A11+ Wi-Fi', ram: '8GB', storage: '256GB', notes: 'SM-X230' }),
  r('Pad X 7 4/128 WiFi 8.7"', 599, { brand: 'Honor', model: 'Honor Pad X7 8.7" Wi-Fi', ram: '4GB', storage: '128GB' }),
  r('Pad X 7 4/128 4G 8.7"', 649, { brand: 'Honor', model: 'Honor Pad X7 8.7" 4G', ram: '4GB', storage: '128GB' }),
  r('Pad X8B 4/64 WiFi 11"', 749, { brand: 'Honor', model: 'Honor Pad X8b 11" Wi-Fi', ram: '4GB', storage: '64GB' }),
  r('PAD X8B WIFI 4/128GB', 799, { brand: 'Honor', model: 'Honor Pad X8b 11" Wi-Fi', ram: '4GB', storage: '128GB' }),
  r('Pad X9B Max 4/128 WiFi', 1099, { brand: 'Honor', model: 'Honor Pad X9b Max (?) Wi-Fi', ram: '4GB', storage: '128GB', flag: 'Model name unclear — please confirm' }),
  r('Pad X9A 8/128 WiFi 11"', 1149, { brand: 'Honor', model: 'Honor Pad X9a 11" Wi-Fi', ram: '8GB', storage: '128GB' }),
  r('Pad 10 8/256 WiFi 12"', 1449, { brand: 'Honor', model: 'Honor Pad 10 12" Wi-Fi', ram: '8GB', storage: '256GB' }),
  r('Pad 10 Pr-mat 8/256 WiFi', 1499, { brand: 'Honor', model: 'Honor Pad 10 PaperMatte (?) Wi-Fi', ram: '8GB', storage: '256GB', flag: '"Pr-mat" read as PaperMatte edition — please confirm' }),
  r('MAGIC PAD 4 wifi 12/256', 3299, { brand: 'Honor', model: 'Honor MagicPad 4 Wi-Fi', ram: '12GB', storage: '256GB' }),
  r('INFINIX XPAD 30E TAB 4/128 4G', 799, { brand: 'Infinix', model: 'Infinix XPad 30E 4G', ram: '4GB', storage: '128GB' }),
]);

// 5. Preloved Android — one tab per brand (Samsung already has its own tab)
const chinaFlag = 'Listed under "CHINA PHONE" in the preloved tab — are these preloved or brand new?';
tab('Preloved Libero', 'UAE-PL-LIB', 'Preloved', [
  r('LIBERO FLIP 6/128GB GOLD/BLUE', 799, { brand: 'Libero (ZTE)', model: 'Libero Flip', ram: '6GB', storage: '128GB', color: 'Gold / Blue' }),
]);
tab('Preloved Airtab', 'UAE-PL-AIRTAB', 'Preloved', [
  r('AIRTAB S26 PRO PLUS', 349, { brand: 'Airtab', model: 'Airtab S26 Pro Plus', flag: chinaFlag }),
  r('AIRTAB AIR TABLET', 349, { brand: 'Airtab', model: 'Airtab Air Tablet', flag: chinaFlag }),
  r('AIRTAB 17 PRO MAX 1TB', 299, { brand: 'Airtab', model: 'Airtab 17 Pro Max', storage: '1TB', flag: chinaFlag }),
]);
tab('Preloved Sumax', 'UAE-PL-SUMAX', 'Preloved', [
  r('SUMAX 17 PRO MAX 1TB', 299, { brand: 'Sumax', model: 'Sumax 17 Pro Max', storage: '1TB', flag: chinaFlag }),
  r('SUMAX 18 PRO MAX 1TB', 299, { brand: 'Sumax', model: 'Sumax 18 Pro Max', storage: '1TB', flag: chinaFlag }),
]);
tab('Preloved Calus', 'UAE-PL-CALUS', 'Preloved', [
  r('CALUS 17 PRO MAX 128GB', 299, { brand: 'Calus', model: 'Calus 17 Pro Max', storage: '128GB', flag: chinaFlag }),
]);
tab('Preloved LG', 'UAE-PL-LG', 'Preloved', [
  r('LG VELVET 128GB', 599, { brand: 'LG', model: 'LG Velvet', storage: '128GB' }),
]);
tab('Preloved Motorola', 'UAE-PL-MOTO', 'Preloved', [
  r('MOTOROLA RYZR 50S 256GB GRAY COLOR', 1199, { brand: 'Motorola', model: 'Motorola Razr 50s (?)', storage: '256GB', color: 'Gray', flag: '"RYZR 50S" read as Razr 50s — please confirm' }),
  r('MOTOROLA RYZR 40S 256GB', 899, { brand: 'Motorola', model: 'Motorola Razr 40s (?)', storage: '256GB', flag: '"RYZR 40S" read as Razr 40s — please confirm' }),
  r('Motorola razr 50 ultra 256GB blue', 1399, { brand: 'Motorola', model: 'Motorola Razr 50 Ultra', storage: '256GB', color: 'Blue' }),
]);
tab('Preloved Google Pixel', 'UAE-PL-PIXEL', 'Preloved', [
  r('GOOGLE PIXAL 8 128GB', 899, { brand: 'Google', model: 'Google Pixel 8', storage: '128GB' }),
  r('GOOGLE PIXAL 9A 128GB', 1299, { brand: 'Google', model: 'Google Pixel 9a', storage: '128GB' }),
  r('GOOGLE PIXAL 10A 128GB', 1699, { brand: 'Google', model: 'Google Pixel 10a', storage: '128GB' }),
]);

// 6. Brand New Motorola
const dual = 'Dual SIM';
tab('Brand New Motorola', 'UAE-BN-MOTO', 'Brand New', [
  r('G 06 (4/64) 2-sim', 599, { brand: 'Motorola', model: 'Motorola Moto G06', ram: '4GB', storage: '64GB', notes: dual }),
  r('G 06 (4/128) 2-sim', 699, { brand: 'Motorola', model: 'Motorola Moto G06', ram: '4GB', storage: '128GB', notes: dual }),
  r('G 17 (4/256) 2-sim', 849, { brand: 'Motorola', model: 'Motorola Moto G17 (?)', ram: '4GB', storage: '256GB', notes: dual, flag: 'Moto G17 — please confirm model' }),
  r('G 35 (8/128) 5G', 799, { brand: 'Motorola', model: 'Motorola Moto G35 5G', ram: '8GB', storage: '128GB' }),
  r('G 37 5G (4/128) 2-sim', 849, { brand: 'Motorola', model: 'Motorola Moto G37 5G (?)', ram: '4GB', storage: '128GB', notes: dual, flag: 'Moto G37 — please confirm model' }),
  r('G 56 (12/256) 5G', 949, { brand: 'Motorola', model: 'Motorola Moto G56 5G', ram: '12GB', storage: '256GB' }),
  r('G 77 5G (8/256) 2-sim', 1099, { brand: 'Motorola', model: 'Motorola Moto G77 5G (?)', ram: '8GB', storage: '256GB', notes: dual, flag: 'Moto G77 — please confirm model' }),
  r('EDGE 50 (12/512) 5G', 1349, { brand: 'Motorola', model: 'Motorola Edge 50 5G', ram: '12GB', storage: '512GB' }),
  r('EDGE 60 (12/512) 5G', 1249, { brand: 'Motorola', model: 'Motorola Edge 60 5G', ram: '12GB', storage: '512GB' }),
  r('EDG 70 Fusion (12/256) 5G', 1349, { brand: 'Motorola', model: 'Motorola Edge 70 Fusion 5G', ram: '12GB', storage: '256GB' }),
  r('EDG 70 (12/512) 5G', 1749, { brand: 'Motorola', model: 'Motorola Edge 70 5G', ram: '12GB', storage: '512GB', flag: 'Listed twice: 1,749 and 1,799 — which price? (not designed until answered)' }),
  r('EDG 70 (12/512) 5G', 1799, { brand: 'Motorola', model: 'Motorola Edge 70 5G', ram: '12GB', storage: '512GB', flag: 'Listed twice: 1,749 and 1,799 — which price? (not designed until answered)' }),
  r('Razer 60 Ultra (16/ 512)', 3299, { brand: 'Motorola', model: 'Motorola Razr 60 Ultra', ram: '16GB', storage: '512GB' }),
  r('SIGNATUTRE (16/ 512)', 3799, { brand: 'Motorola', model: 'Motorola Signature (?)', ram: '16GB', storage: '512GB', flag: '"SIGNATUTRE" read as Motorola Signature — please confirm' }),
  r('RAZR FOLD (16/512)', 4400, { brand: 'Motorola', model: 'Motorola Razr Fold (?)', ram: '16GB', storage: '512GB', flag: 'Motorola Razr Fold — please confirm model' }),
]);

// 7. Brand New Itel & Nokia
tab('Brand New Itel & Nokia', 'UAE-BN-ITNK', 'Brand New', [
  r('TEL A100C 4G 3/128', 599, { brand: 'itel', model: 'itel A100C 4G', ram: '3GB', storage: '128GB' }),
  r('ITEL A200 5G 3/128', 649, { brand: 'itel', model: 'itel A200 5G', ram: '3GB', storage: '128GB' }),
  r('ITEL A200 5G 3/256', 699, { brand: 'itel', model: 'itel A200 5G', ram: '3GB', storage: '256GB' }),
  r('ITEL CITY 200 5G 4/128', 649, { brand: 'itel', model: 'itel City 200 5G', ram: '4GB', storage: '128GB' }),
  r('ITEL CITY 200 5G 4/256', 749, { brand: 'itel', model: 'itel City 200 5G', ram: '4GB', storage: '256GB' }),
  r('3210 4G TRA', 249, { brand: 'Nokia', model: 'Nokia 3210 4G', version: 'TDRA' }),
  r('130 2G ARBIC', 149, { brand: 'Nokia', model: 'Nokia 130 2G', notes: 'Arabic (?)', flag: '"ARBIC" read as Arabic keypad/version — please confirm' }),
]);

// 8. Brand New Huawei (no brand header in the sheet — Nova / Mate are Huawei models)
tab('Brand New Huawei', 'UAE-BN-HUA', 'Brand New', [
  r('NOVA 14 (12/256)', 1200, { brand: 'Huawei', model: 'Huawei nova 14', ram: '12GB', storage: '256GB' }),
  r('Mate X 7 (16/512)', 5399, { brand: 'Huawei', model: 'Huawei Mate X7', ram: '16GB', storage: '512GB' }),
]);

// 9. Apple Accessories (AirPods + Apple adapters/cables + Apple Pencil)
tab('Apple Accessories', 'UAE-BN-APACC', 'Brand New', [
  r('AIRPODS 4', 599, { brand: 'Apple', model: 'Apple AirPods 4' }),
  r('AIRPODS 4 ANC', 699, { brand: 'Apple', model: 'Apple AirPods 4 with Active Noise Cancellation' }),
  r('AIRPODS PRO 3', 999, { brand: 'Apple', model: 'Apple AirPods Pro 3' }),
  r('Apple AirPods Pro (2nd generation)', 779, { brand: 'Apple', model: 'Apple AirPods Pro (2nd generation)', notes: 'From the Accessories tab (APA-07)' }),
  r('Apple AirPods 3rd generation) with Lightning Charging Case', 649, { brand: 'Apple', model: 'Apple AirPods (3rd generation) with Lightning Charging Case', notes: 'From the Accessories tab (APA-08)' }),
  r('ADAPTER 35W-', null, { brand: 'Apple', model: 'Apple 35W Power Adapter', flag: 'No price in the sheet' }),
  r('ADAPTER 70W-', 300, { brand: 'Apple', model: 'Apple 70W USB-C Power Adapter' }),
  r('ADAPTER 140 W-', 370, { brand: 'Apple', model: 'Apple 140W USB-C Power Adapter' }),
  r('ADAPTER 20W-TRA', 99, { brand: 'Apple', model: 'Apple 20W USB-C Power Adapter', version: 'TDRA' }),
  r('C TO C CABLE-TRA', 99, { brand: 'Apple', model: 'Apple USB-C to USB-C Cable', version: 'TDRA' }),
  r('C TO LIGHTING CABLE-TRA', 99, { brand: 'Apple', model: 'Apple USB-C to Lightning Cable', version: 'TDRA' }),
  r('HF USB C-TRA', 99, { brand: 'Apple', model: 'Apple EarPods (USB-C)', version: 'TDRA' }),
  r('HF LIGHTING-TRA', 99, { brand: 'Apple', model: 'Apple EarPods (Lightning Connector)', version: 'TDRA' }),
  r('APPLE PENCIL usb-c', 349, { brand: 'Apple', model: 'Apple Pencil (USB-C)' }),
  r('APPLE PENCIL pro', 449, { brand: 'Apple', model: 'Apple Pencil Pro' }),
  r('APPLE PENCIL 2nd gen', 369, { brand: 'Apple', model: 'Apple Pencil (2nd generation)' }),
]);

// 10. Gadgets Accessories (non-Apple accessories from NEW APPLE PRODUCTS + the Accessories tab)
const small = 'Price under 100 not ending in 9 — keep as is?';
tab('Gadgets Accessories', 'UAE-GAD', 'Brand New', [
  r('ANKER MAGSAFE 5000MAH (listed twice, same price)', 129, { brand: 'Anker', model: 'Anker MagSafe Power Bank 5000mAh' }),
  r('Ankar Magsafe wireless powerbank', 149, { brand: 'Anker', model: 'Anker MagSafe Wireless Power Bank (?)', flag: 'Capacity not given — which Anker model?' }),
  r('BELKIN MAGSAFE 10000MAH', 229, { brand: 'Belkin', model: 'Belkin MagSafe Power Bank 10000mAh' }),
  r('LOGITECH WIRELESS KEYBOARD (listed twice, same price)', 99, { brand: 'Logitech', model: 'Logitech Wireless Keyboard' }),
  r('HP WIRELESS MOUSE (listed twice, same price)', 29, { brand: 'HP', model: 'HP Wireless Mouse' }),
  r('DJI OSMO MOBILE 7 (VLOG STAND)1 (listed twice, same price)', 499, { brand: 'DJI', model: 'DJI Osmo Mobile 7', notes: 'Vlog stand' }),
  r('SM-701 SMART WATCH | ANDROID FUNCTION', 40, { brand: '—', model: 'Smart Watch (Android)', flag: small }),
  r('SM-702 INPODS | BLUETOOTH FUNCTION', 15, { brand: '—', model: 'inPods Bluetooth Earbuds', flag: small }),
  r('SM-703 EXTRA BASS | WIRE FUNCTION', 15, { brand: '—', model: 'Extra Bass Wired Earphones', flag: small }),
  r('CV-001 IPAD COVER | SYNTHETIC', 15, { brand: '—', model: 'iPad Cover (synthetic)', flag: small }),
  r('BG-002 BAG | POLYSTER', 15, { brand: '—', model: 'Bag (polyester)', flag: small }),
  r('SM-708 HAND HELD KTV WS-858 | sing songs', 20, { brand: '—', model: 'Handheld KTV Karaoke Mic WS-858', flag: small }),
  r('acc-01 ANKER PD ADAPTER | 20W POWER PORT 3 BLK', 79, { brand: 'Anker', model: 'Anker PowerPort III 20W PD Adapter', color: 'Black' }),
  r('acc-02 ANKER DATA CALBE iphone | USB -A TO-C 322 3FIT BLK', 49, { brand: 'Anker', model: 'Anker 322 USB-A to USB-C Cable 3ft', color: 'Black' }),
  r('acc-03 ANKER DATACABLE TYPE C | POWERLINE 3 FLOW USB-C TO LIGHTING 3FIT WHI', 79, { brand: 'Anker', model: 'Anker PowerLine III Flow USB-C to Lightning Cable 3ft', color: 'White' }),
  r('acc-04 ANKER DUAL USB iphone all | CHARGER 24W BLK', 69, { brand: 'Anker', model: 'Anker 24W Dual USB Charger', color: 'Black' }),
  r('acc-05 ANKAR POWERCABLE | 10000 mHa powercore select blk', 79, { brand: 'Anker', model: 'Anker PowerCore Select 10000mAh Power Bank', color: 'Black' }),
  r('acc-06 hoguo powerbank | 20000mAh p02', 59, { brand: 'Hoguo (?)', model: 'Hoguo P02 20000mAh Power Bank (?)', flag: 'Brand name unclear — please confirm' }),
  r('acc-07 promate Magsafe wireless powerbank | 10000mAh powermag 10pro', 129, { brand: 'Promate', model: 'Promate PowerMag-10Pro 10000mAh MagSafe Power Bank' }),
  r('acc-08 5000mAh maggo 621 blue', null, { brand: 'Anker', model: 'Anker MagGo 621 5000mAh Power Bank', color: 'Blue', flag: 'No price in the sheet' }),
  r('acc-09 Silicon iphone cover | mix color', 15, { brand: '—', model: 'Silicone iPhone Cover', color: 'Mixed colours', flag: small }),
  r('SM-013 / acc-10 GS 9 ULTRA WATCH GOLD (listed twice, same price)', 99, { brand: '—', model: 'GS9 Ultra Smart Watch', color: 'Gold' }),
  r('acc-11 combo android cable + adapter | anker high quality 1 year warranty charging', 99, { brand: 'Anker', model: 'Anker Android Cable + Adapter Combo', notes: '1 year warranty (sheet)' }),
  r('acc-12 realme buds t100 | 28 hours playback 10 mm dynamic bass driver', 99, { brand: 'realme', model: 'realme Buds T100' }),
  r('acc-13 portale karaoke speaker kits 1st | wireless conncetion tf card stereo sound', 69, { brand: '—', model: 'Portable Karaoke Speaker Kit (1st)', flag: small }),
  r('acc-14 portale karaoke speaker kits 2nd | wireless conncetion tf card stereo sound', 89, { brand: '—', model: 'Portable Karaoke Speaker Kit (2nd)', flag: small }),
  r('acc-15 airpods max', 69, { brand: '—', model: 'AirPods Max–style Headphones (?)', flag: 'AED 69 cannot be genuine Apple AirPods Max — what is this item called?' }),
  r('acc-16 mouse | wire less', 15, { brand: '—', model: 'Wireless Mouse', flag: small }),
  r('acc-17 ys- 110 mike speaker', 79, { brand: '—', model: 'YS-110 Mic Speaker' }),
  r('acc-18 mk 44 mike speaker', 69, { brand: '—', model: 'MK44 Mic Speaker' }),
  r('acc-19 samsung galaxy watch sm-r500 price series 2', 199, { brand: 'Samsung', model: 'Samsung Galaxy Watch Active (SM-R500)', flag: 'Brand new or preloved?' }),
  r('acc-20 samsung galaxy watch sm-r860 price series 4', 249, { brand: 'Samsung', model: 'Samsung Galaxy Watch4 40mm (SM-R860)', flag: 'Brand new or preloved?' }),
  r('acc-21 samsung galaxy watch sm-r900  series 5', 299, { brand: 'Samsung', model: 'Samsung Galaxy Watch5 40mm (SM-R900)', flag: 'Brand new or preloved?' }),
  r('acc-22 Wifi Panorama Camera', 35, { brand: '—', model: 'Wi-Fi Panorama Camera', flag: small }),
  r('MAGSAFE HOLD', 89, { brand: '—', model: 'MagSafe Holder' }),
  r('COMBO WATCH WITH 7 STRAPES', 49, { brand: '—', model: 'Smart Watch Combo with 7 Straps' }),
]);

// ---- finalise: IDs, prices, defaults
const out = tabs.map(t => {
  const rows = t.rows.map((row, i) => {
    const id = `${t.prefix}-${String(i + 1).padStart(3, '0')}`;
    const pr = to99(row.cashRaw);
    return {
      ID: id,
      Brand: row.brand || '',
      Model: row.model,
      RAM: row.ram || '',
      Storage: row.storage || '',
      Color: row.color || '',
      Version: row.version || '',
      Condition: row.condition || t.condition,
      Chip: row.chip || '',
      CashPrice: pr.price,
      Notes: [row.notes, pr.priceChange].filter(Boolean).join('; '),
      RawText: row.raw,
      NeedsCheck: row.flag || (pr.price == null ? 'No price in the sheet' : ''),
    };
  });
  return { tab: t.name, condition: t.condition, installment: t.installment || 'TBC', combo: !!t.combo, rows };
});

const dir = __dirname;
fs.writeFileSync(path.join(dir, 'uae-new-tabs-2026-12-08.json'), JSON.stringify(out, null, 2));

let md = '# UAE — new Control Center tabs (draft, not sent)\n\nSource: Dubai Master Price list 2026, read 2026-12-08.\n\n';
for (const t of out) {
  md += `## ${t.tab} — ${t.rows.length} rows (Installment: ${t.installment})\n\n| ID | Model | RAM | Storage | Colour | Version | Cond. | Cash (AED) | Notes | Needs check |\n|---|---|---|---|---|---|---|---|---|---|\n`;
  for (const x of t.rows) md += `| ${x.ID} | ${x.Model} | ${x.RAM} | ${x.Storage} | ${x.Color} | ${x.Version} | ${x.Condition} | ${x.CashPrice ?? ''} | ${x.Notes} | ${x.NeedsCheck} |\n`;
  md += '\n';
}
fs.writeFileSync(path.join(dir, 'uae-new-tabs-2026-12-08.md'), md);
console.log(out.map(t => `${t.tab}: ${t.rows.length} rows, ${t.rows.filter(r => r.NeedsCheck).length} flagged`).join('\n'));
console.log('TOTAL', out.reduce((a, t) => a + t.rows.length, 0));
console.log(out.flatMap(t => t.rows.filter(r => /owner rule/.test(r.Notes)).map(r => `${r.ID}: ${r.Notes}`)).join('\n'));
