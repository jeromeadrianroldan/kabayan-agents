const rows = [
 ['Brand New POCO','POCO-002..007','DAHdNVWMaOE','Approved (owner 2026-12-24) · Checked 6/6'],
 ['Brand New Apple Watch','AW-001..007','DAHdNRuWy7g','Approved (owner 2026-12-24) · Checked 7/7 (warn: Ultra 3 colour not shown)'],
 ['Brand New Honor','HON-003..013','DAHdNfbAEEo','Approved (owner 2026-12-24) · Checked 10/10 · p10 HON-012 placeholder, do not post'],
 ['Brand New MacBook','MAC-001..007','DAHdNU_8rQA','Approved (owner 2026-12-24) · Checked 7/7 (warn: p6/p7 photo too wide)'],
 ['Brand New Oppo','OPPO-001..014','DAHdNQLYJV0','Approved (owner 2026-12-24) · Blocked: TDRA missing on p1-p8'],
 ['Brand New Vivo','VIVO-001..010','DAHdNZkYI3Q','Approved (owner 2026-12-24) · Checked 6/6 · p7/p8 placeholders, do not post'],
 ['Preloved iPhones','PL-IP-001..044','DAHdNXt7UQM','Approved (owner 2026-12-24) · Blocked: no With Warranty; p3/p6/p43 old prices; 045-047 no page'],
 ['Brand New Redmi','RDM-001..014','DAHdNb6V-ug','Approved (owner 2026-12-24) · Checked 14/14'],
 ['Brand New Speakers and Headphones','JBL-001..022','DAHdNYTcnWk','Approved (owner 2026-12-24) · Blocked: p7 Encore 2 shows 1,199 (sheet 1,200)'],
 ['Brand New Infinix','INF-001..006','DAHdNSoGqok','Approved (owner 2026-12-24) · Checked 5/5 (warn: p4 photo silver, sheet Black) · p6 INF-006 placeholder'],
 ['Brand New Realme','RLM-001..004','DAHdNdEaZao','Approved (owner 2026-12-24) · Checked 4/4 (warn: p4 screen shows specs not on list)'],
].map(([c,ids,f,st]) => ({ Category: c, 'Product IDs': 'UAE-BN-' + ids, Theme: 'Winter', 'Canva file': f, Version: 'Winter full build',
  'PNG links': '', Status: st, Caption: 'Approved caption (see Schedule tab)', Updated: '2026-12-24' }));
rows[6]['Product IDs'] = 'UAE-PL-IP-001..044';
const cmd = { target: '1_XBOMhta286uVw5vOsV-t-5Nu7gAR8lLdqIE4l1XR0A', agent: 'Checker', action: 'Designs rows: 11 winter builds approved + checked',
  note: 'Owner approved 11 winter builds 2026-12-24; Checker results (reports in drafts/checker-2026-12-24)', ops: [{ op: 'append', sheet: 'Designs', rows }] };
require('fs').writeFileSync(process.argv[2], JSON.stringify(cmd));
