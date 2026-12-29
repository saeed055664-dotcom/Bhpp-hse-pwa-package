const fs = require('fs');
const path = require('path');
const root = __dirname;
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.json'), 'utf8'));
const moduleBlock = app.match(/const MODULES = \[(.*?)\n\];/s)?.[1] || '';
const moduleCount = (moduleBlock.match(/\{ name:/g) || []).length;
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
const duplicateIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
const checks = [
  ['19 active top-level modules (existing 14 plus 5 dedicated HSE modules)', moduleCount === 19],
  ['module names are unique', (moduleBlock.match(/\{ name:/g) || []).length === new Set([...moduleBlock.matchAll(/\{ name: \"([^\"]+)/g)].map(m => m[1])).size],
  ['Good Observation belongs to Observation Management', /name: \"HSE Observation Management\", categories: \[\"Good Observation\"/.test(moduleBlock)],
  ['legacy observation categories remain editable', /const LEGACY_CATEGORIES = \{[\s\S]*?\"Incident, Near Miss & Medical Management\": \[\"Good Observation\", \"Bad Observation\"/.test(app)],
  ['Unsafe Act and Unsafe Condition belong to Observation Management', /name: \"HSE Observation Management\", categories: \[.*?\"Unsafe Act\", \"Unsafe Condition\"/s.test(moduleBlock)],
  ['Daily HSE Logbook has a dedicated module', /name: \"Daily HSE Logbook\"/.test(moduleBlock)],
  ['Daily HSE Logbook removed from KPI report categories', !/name: \"HSE Reporting & KPI\", categories: \[\"Daily HSE Logbook/.test(moduleBlock)],
  ['PPE has a dedicated management module', /name: \"PPE Management\"/.test(moduleBlock)],
  ['Environment has a dedicated management module', /name: \"Environmental Management\"/.test(moduleBlock)],
  ['Corrective Action has a dedicated module', /name: \"Corrective Action Management\"/.test(moduleBlock)],
  ['activity/tool inspection templates exist', app.includes('const CHECKLIST_TEMPLATES = {') && app.includes('Electrical Tools Inspection') && app.includes('Scaffolding Inspection')],
  ['Green/Red Tag inspection checklist has eight controls', /\"Green Tag \/ Red Tag\": \[.*?Defects recorded and tag status applied/s.test(app)],
  ['PTW categories remain in PTW module', /name: \"PTW & Isolation Management\", categories: \[\"General Work Permit\".*?\"LOTO & Energy Isolation\"/s.test(moduleBlock)],
  ['Near Miss and injury categories remain in Incident module', /name: \"Incident, Near Miss & Medical Management\", categories: \[\"Near Miss\".*?\"Injury\".*?\"First Aid Case\"/s.test(moduleBlock)],
  ['module-specific shared fields are not injected into every module', app.includes('const MODULE_FIELD_GROUPS =') && app.includes('activityLinks: new Set') && !app.includes('const COMMON_CONTROL_FIELDS =')],
  ['observation quick action has Urdu and Chinese labels', /quickObservation:/.test(app) && /data-i18n=\"quickObservation\"/.test(html)],
  ['failed inspection follow-ups create Corrective Action records', /module: \"Corrective Action Management\",\s*category: \"Inspection Finding\",\s*activity: followUpTitle,\s*status: \"Open\"/s.test(app)],
  ['inspection labels are preserved in saved records', app.includes('checklistLabels')],
  ['no duplicate HTML IDs', duplicateIds.length === 0],
  ['module count is rendered dynamically', /\$\(\"#moduleCount\"\)\.textContent = String\(MODULES.length\)/.test(app) && /id=\"moduleCount\"/.test(html)],
  ['historical categories are offered only when editing old records', /legacySourceModule = record\.legacyModule \|\| record\.module/.test(app)],
  ['observation quick action opens its own module', /data-quick-module=\"HSE Observation Management\" data-quick-category=\"Good Observation\"/.test(html)],
  ['manifest has app name', !!manifest.name && !!manifest.short_name],
  ['manifest has 192/512 icons', manifest.icons?.some(x => x.sizes === '192x192') && manifest.icons?.some(x => x.sizes === '512x512')],
  ['PWA manifest linked', /rel=["']manifest["']/.test(html)],
  ['service worker cache is v25.11.0', /bhpp-hse-v25-11-0/.test(sw)],
  ['app.js cache ref is v25.11.0', /app\.js\?v=25-11-0/.test(html)],
  ['styles cache ref is v25.11.0', /styles\.css\?v=25-11-0/.test(html)],
  ['per-record conversation UI exists', /recordConversation/.test(html) && /saveRecordReply/.test(app)],
  ['conversation entries retain author and timestamp', /conversation: \[/.test(app) && /message\.author/.test(app) && /message\.at/.test(app)],
  ['official CGGC logo is prominent in the top header', /top-branding[\s\S]*?src=\"\.\/cggc-logo\.png\"[\s\S]*?BHPP-CGGC HSE/.test(html) && /top-branding \.top-cggc-logo/.test(fs.readFileSync(path.join(root, 'styles.css'), 'utf8'))],
  ['duplicate sidebar and hero CGGC logos removed', !/brand-logos/.test(html) && !/art-logo.*cggc-logo/.test(html) && !/energy-china-logo/.test(html)],
  ['CGGC icon files exist', ['cggc-logo.png','icon-192.png','icon-512.png','apple-touch-icon.png','icon.svg'].every(x => fs.existsSync(path.join(root,x)))],
  ['office announcement panel and publish control exist', /announcementAdminPanel/.test(html) && /sendAnnouncement/.test(html)],
  ['site announcements render on dashboard', /function renderAnnouncements/.test(app) && /hse_messages/.test(app)],
  ['admin user phone metadata supported', /phone: phone.value.trim\(\)/.test(app) && /phone,avatar_url/.test(app)],
  ['additive site-scoped security migration included', fs.existsSync(path.join(root, 'SECURITY-AND-MESSAGING-MIGRATION-v25.8.sql'))],
  ['office record updates cannot reassign owner or site outside root Admin', /guard_hse_record_identity/.test(fs.readFileSync(path.join(root, 'SECURITY-AND-MESSAGING-MIGRATION-v25.8.sql'), 'utf8')) && /HSE record ownership can only be changed by the root Admin/.test(fs.readFileSync(path.join(root, 'SECURITY-AND-MESSAGING-MIGRATION-v25.8.sql'), 'utf8')) && /HSE record site assignment can only be changed by the root Admin/.test(fs.readFileSync(path.join(root, 'SECURITY-AND-MESSAGING-MIGRATION-v25.8.sql'), 'utf8'))],
  ['WhatsApp direct contact links available', /https:\/\/wa\.me\//.test(app) && /appendContactActions/.test(app)],
  ['SMS and call links available', /sms:\+\$\{phone\}/.test(app) && /tel:\+\$\{phone\}/.test(app)],
  ['announcement sharing available', /navigator\.share/.test(app) && /data-share-announcement/.test(app)],
  ['contact directory has WhatsApp, SMS, and call actions', /appendContactActions/.test(app) && /https:\/\/wa\.me\//.test(app) && /sms:\+/.test(app) && /tel:\+/.test(app)],
  ['native share or clipboard fallback for contacts', /navigator\.share/.test(app) && /Share contact/.test(app) && /navigator\.clipboard/.test(app)],
  ['new reports capture signed-in submitter identity and contact', /submitterName: previous[\s\S]*cloudProfile\?\.full_name/.test(app) && /submitterPhone: previous/.test(app) && /submitterUserId: previous/.test(app)],
  ['record details show submitter contact actions', app.includes('record.submitterPhone') && app.includes('appendContactActions($("#detailContent")')],
  ['editing a record preserves original submitter identity', /submitterName: previous\s*\?[\s\S]*previous\.submitterName/.test(app) && /submitterPhone: previous \?/.test(app) && /submitterUserId: previous \?/.test(app)],
  ['private evidence bucket matches accepted video formats and 20 MB limit', /20971520/.test(fs.readFileSync(path.join(root, 'STORAGE-BUCKET-SETUP.sql'), 'utf8')) && /video\/mp4/.test(fs.readFileSync(path.join(root, 'STORAGE-BUCKET-SETUP.sql'), 'utf8')) && /video\/webm/.test(fs.readFileSync(path.join(root, 'STORAGE-BUCKET-SETUP.sql'), 'utf8'))],
  ['private evidence storage policies enforce owner and office access', /hse_evidence_select_authorized/.test(fs.readFileSync(path.join(root, 'STORAGE-BUCKET-SETUP.sql'), 'utf8')) && /hse_evidence_insert_authorized/.test(fs.readFileSync(path.join(root, 'STORAGE-BUCKET-SETUP.sql'), 'utf8')) && /storage\.foldername\(name\)/.test(fs.readFileSync(path.join(root, 'STORAGE-BUCKET-SETUP.sql'), 'utf8')) && /public\.is_hse_office\(\)/.test(fs.readFileSync(path.join(root, 'STORAGE-BUCKET-SETUP.sql'), 'utf8'))],
  ['evidence uploads remain under original report owner folder', /evidenceOwnerId = record\.createdBy \\|\| cloudUser\.id/.test(app)],
  ['announcement read receipts are loaded for signed-in user', /from\("hse_message_reads"\)[\s\S]*?eq\("user_id", cloudUser\.id\)/.test(app)],
  ['announcement reads are inserted without replacing original timestamps', /hse_message_reads\"\)\.upsert\([\s\S]*?ignoreDuplicates: true/.test(app)],
  ['office announcement cards show aggregate read counts', app.includes('Seen by ${item.readCount') && /readCounts\.get\(item\.id\)/.test(app)],
  ['read receipt counts are paginated with stable ordering', /order\("message_id", \{ ascending: true \}\)[\s\S]*?order\("user_id", \{ ascending: true \}\)[\s\S]*?range\(offset, offset \+ 999\)/.test(app) && /offset \+= 1000/.test(app)],
]
let failed = 0;
for (const [label, ok] of checks) { console.log(`${ok ? 'PASS' : 'FAIL'} ${label}`); if (!ok) failed++; }
if (duplicateIds.length) console.log('Duplicate IDs:', duplicateIds.join(', '));
console.log(`Modules: ${moduleCount}; Checks: ${checks.length}; Failures: ${failed}`);
process.exitCode = failed ? 1 : 0;
