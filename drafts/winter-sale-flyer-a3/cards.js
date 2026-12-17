// [badge BN|PL, line1, line2, colour line, cash, cashOnlyRows|null, photo hint]
const C=[
// PAGE 1
['BN','AirTab 18 Pro Max','','',299,[['Condition','Brand New'],['Payment','Cash deal']],'Airtab 18 Pro Max (Combo Deals / China Phones designs)'],
['PL','iPad Air','Buy 1 Get 1','',299,[['Deal','Buy 1 Get 1'],['Chip','Apple A7'],['Display','9.7-inch Retina'],['Payment','Cash deal']],'iPad Air (1st gen) — Preloved iPad design'],
['PL','iPhone 16 Pro 256GB','','',2999,null,'iPhone 16 Pro — Preloved iPhones design'],
['PL','iPhone 17 Pro 256GB','(Korea)','Silver / Orange / Blue',3999,null,'iPhone 17 Pro — iPhone 17 winter design'],
['BN','iPhone 17 Pro Max 256GB','(UAE)','Orange',4599,null,'iPhone 17 Pro Max Orange'],
['BN','iPhone 18 Pro Max 256GB','E-SIM (Japan)','4 colours',5499,null,'iPhone 18 Pro Max (any colour) — iPhone 18 design'],
['PL','iPhone 14 Pro Max 256GB','','',2499,null,'iPhone 14 Pro Max — Preloved iPhones / Open Box'],
['PL','iPhone 16 Pro Max 256GB','','',2999,null,'iPhone 16 Pro Max — Preloved iPhones'],
['PL','HP ZBook Firefly 14 G7','Touch','i7 10th • 16GB • 512GB',1599,null,'Preloved Windows Laptop design (ZBook Firefly page)'],
['PL','HP Elite Dragonfly','Touch','i5 8th • 16GB • 512GB',1399,null,'Preloved Windows Laptop design (Dragonfly page)'],
['NONE','Combo Deal','Sumax 18 Pro Max + iPad Mini 2','',399,[['Item 1','Sumax 18 Pro Max'],['Item 2','iPad Mini 2'],['Payment','Cash deal']],'Sumax 18 Pro Max + iPad mini 2 photos (Combo Deals design + Preloved iPad design)'],
['NONE','Combo Deal','HP G6 + iPad Mini 2 + AirTab','',599,[['Item 1','HP G6 Laptop'],['Item 2','iPad Mini 2'],['Item 3','AirTab 18 Pro Max'],['Payment','Cash deal']],'Combo Deals design (HP G6 + iPad + Airtab) — swap iPad for mini 2 if available'],
// PAGE 2 (owner 2026-12-17: Preloved 13 Pro Max + 15 Pro Max first, then iPhone 18, then iPhone 17)
['PL','iPhone 13 Pro Max 256GB','','',1999,null,'Preloved iPhone 13 Pro Max cut-out MAHca4GhVA4'],
['PL','iPhone 15 Pro Max 256GB','','',2899,null,'Preloved iPhone 15 Pro Max cut-out MAHchS71SWk'],
['BN','iPhone 18 Pro 256GB','E-SIM (Japan)','Burgundy',5199,null,'MAHca2R0NA0'],
['BN','iPhone 18 Pro 256GB','E-SIM (Japan)','Black',5199,null,'MAHchBejg4o'],
['BN','iPhone 18 Pro 256GB','E-SIM (UAE)','Glacier',5599,null,'MAHchHFstaM'],
['BN','iPhone 18 Pro Max 256GB','E-SIM (Japan)','Glacier',5499,null,'MAHchHFstaM'],
['BN','iPhone 17 256GB','(India)','Lavender',3499,null,'iPhone 17 Lavender'],
['BN','iPhone 17 Pro 256GB','(UAE)','Orange',4299,null,'iPhone 17 Pro Orange'],
['BN','iPhone 17 Pro 256GB','(UAE)','Blue',4599,null,'iPhone 17 Pro Max Blue (MAHdNr_TjXc)'],
['BN','iPhone 17 Pro Max 256GB','(UAE)','Blue',4699,null,'iPhone 17 Pro Max Blue'],
['BN','iPhone 17 Pro Max 256GB','(Japan)','Orange',4699,null,'iPhone 17 Pro Max Orange'],
['BN','iPhone 17 Pro Max 256GB','(UAE)','Silver',4899,null,'iPhone 17 Pro Silver (MAHdNhxUgV8)'],
// PAGE 3
['PL','iPad mini 2 16GB','','',129,[['Storage','16GB'],['Chip','Apple A7'],['Display','7.9-inch Retina'],['Payment','Cash deal']],'iPad mini 2 — Preloved iPad design'],
['PL','iPad Air 16GB','','',149,[['Storage','16GB'],['Chip','Apple A7'],['Display','9.7-inch Retina'],['Payment','Cash deal']],'iPad Air — Preloved iPad design'],
['PL','iPad Air 2 32GB','','',249,[['Storage','32GB'],['Chip','Apple A8X'],['Display','9.7-inch Retina'],['Payment','Cash deal']],'iPad Air 2 — Preloved iPad design'],
['PL','iPhone 7 Plus 128GB','','',399,null,'iPhone 7 Plus — Preloved iPhones'],
['PL','iPhone XR 128GB','','',750,null,'iPhone XR — Preloved iPhones / Open Box (MAHchcfdN0s)'],
['PL','iPhone 11 128GB','','',949,null,'iPhone 11 — Preloved iPhones'],
['BN','Galaxy A06 4/64GB','','',499,null,'Galaxy A06 — Samsung Pasko'],
['BN','Galaxy A17 8/256GB','(UAE)','',1099,null,'Galaxy A17 — Samsung Pasko'],
['BN','Galaxy S25 Ultra 12/256GB','','',3199,null,'Galaxy S25 Ultra (MAHbonHSjC4)'],
['PL','Galaxy Z Flip4 256GB','','',999,null,'Preloved Samsung p1 (MAHchaqowKE)'],
['PL','Galaxy Z Flip5 256GB','','',1299,null,'Preloved Samsung p2 (MAHchdhG8Ok)'],
['PL','Galaxy Z Fold3 256GB','','',1699,null,'Preloved Samsung p6 (MAHdimVFchI)'],
// PAGE 4
['PL','Dell Latitude 7280','Non-Touch','i5 6th • 8GB • 256GB',549,null,'Preloved Windows Laptop (Dell 7280 page)'],
['PL','Acer Spin','Touch','i5 10th • 8GB • 256GB',799,null,'Preloved Windows Laptop (Acer Spin page)'],
['PL','Lenovo ThinkPad T14','Non-Touch','i5 10th • 16GB • 256GB',999,null,'Preloved Windows Laptop (T14 page)'],
['BN','ASUS TUF Gaming','FA506NCG','15.6" FHD',3299,null,'Gaming Laptop design (ASUS TUF)'],
['BN','HP AI 15-FD2104TU','','Core Ultra 5 • 8GB • 512GB',2499,null,'Windows Laptop Pasko p2 (MAHb1iZrqpA)'],
['BN','HP OmniBook 3 16','','Ryzen 5 • 8GB • 256GB',2100,null,'Windows Laptop Pasko p5 (MAHdiB2pc6Q)'],
['NONE','Combo Deal','Sumax 18 Pro Max + Acer R11','',499,[['Item 1','Sumax 18 Pro Max'],['Item 2','Acer R11 Flip & Touch'],['Payment','Cash deal']],'Combo Deals design (Sumax + Acer R11)'],
['NONE','Combo Deal','Sumax + iPad 4 + Acer R11','',599,[['Item 1','Sumax 18 Pro Max'],['Item 2','iPad 4 16GB'],['Item 3','Acer R11 Flip & Touch'],['Payment','Cash deal']],'Combo Deals design (Sumax + iPad 4 + Acer R11)'],
['BN','Honor X9d 12/256GB','','',1399,null,'Honor design'],
['BN','Infinix Smart 20 4G','4/128GB','',699,null,'Infinix design'],
['BN','POCO C81 Pro 4G','4/128GB','',649,null,'POCO design'],
['BN','JBL PartyBox Encore 2','1 mic','',1200,[['Type','Party speaker'],['Extra','1 mic'],['Warranty','With Warranty'],['Payment','Cash deal']],'Speakers & Headphones design'],
];
const r=x=>Math.round(x),f=n=>n.toLocaleString('en-US');
const out=C.map((c,i)=>{const [b,l1,l2,col,cash,rows,ph]=c;const o={page:Math.floor(i/12)+1,slot:i%12+1,badge:b==='BN'?'Brand New':b==='PL'?'Preloved':'none (combo — owner to decide)',line1:l1,line2:l2,colour:col,cash:`Cash Price: ${f(cash)} AED`,photo:ph};
 if(rows)o.cashOnlyRows=rows;else o.months=[4,6,8,12].map(n=>`AED ${f(r(cash*1.1/n))}`);return o});
require('fs').writeFileSync('cards.json',JSON.stringify(out,null,1));
console.log(out.map(o=>`${o.page}.${o.slot} [${o.badge}] ${o.line1}${o.line2?' / '+o.line2:''}${o.colour?' / '+o.colour:''} — ${o.cash} — ${o.months?o.months.join(' '):'CASH-ONLY: '+o.cashOnlyRows.map(x=>x.join(':')).join('; ')}`).join('\n'));
