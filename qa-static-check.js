const fs=require('fs'); const path=require('path'); const root=__dirname;
const app=fs.readFileSync(path.join(root,'app.js'),'utf8');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const sw=fs.readFileSync(path.join(root,'service-worker.js'),'utf8');
const manifest=JSON.parse(fs.readFileSync(path.join(root,'manifest.json'),'utf8'));
const group=app.match(/const MODULE_GROUPS = \[(.*?)\n\];/s)?.[1]||'';
const names=[...group.matchAll(/^  \["([^"]+)"/gm)].map(x=>x[1]);
const checks=[
 ['Exactly 14 parent modules',names.length===14],
 ['Legacy 19 modules preserved as source definitions', (app.match(/const SOURCE_MODULES = \[/)||[]).length===1 && (app.match(/\{ name: "/g)||[]).length===19],
 ['Observation workflows merged into incident and near-miss module',/"Incident, Near Miss & Medical Management", \["Incident, Near Miss & Medical Management", "HSE Observation Management"\]/.test(app)],
 ['Daily logbook merged into HSE Reporting & KPI',/"HSE Reporting & KPI", \["HSE Reporting & KPI", "Daily HSE Logbook"\]/.test(app)],
 ['Corrective actions merged into HSE Management System',/"HSE Management System", \["HSE Management System", "Corrective Action Management"\]/.test(app)],
 ['PPE and Environment merged into Occupational Health/Welfare/Environment',/"Occupational Health, Welfare & Environment", \["Occupational Health & Welfare", "PPE Management", "Environmental Management"\]/.test(app)],
 ['Legacy module alias map retains all previous module names',/\.\.\.MODULE_ALIASES/.test(app) && /function normalizeLegacyRecord/.test(app)],
 ['CGGC and Energy China logos visible in header',/top-cggc-logo[\s\S]*top-energy-logo/.test(html)],
 ['Four reference quick-access cards', (html.match(/class="quick-card /g)||[]).length===4],
 ['PWA icon uses CGGC logo files',manifest.icons.some(x=>x.src.includes('icon-192.png'))&&manifest.icons.some(x=>x.src.includes('icon-512.png'))],
 ['Service worker cache bumped',/bhpp-hse-v26-0-2/.test(sw)],
 ['Cloud/Admin/communication controls preserved',/cloudDialog/.test(html)&&/announcementAdminPanel/.test(html)&&/adminUsersPanel/.test(html)],
 ['No duplicate HTML IDs',(()=>{const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);return new Set(ids).size===ids.length})()]
];
let fail=0; for(const [n,ok] of checks){console.log(`${ok?'PASS':'FAIL'} ${n}`);if(!ok)fail++;}
console.log(`Checks: ${checks.length}; Failures: ${fail}`); process.exitCode=fail?1:0;
