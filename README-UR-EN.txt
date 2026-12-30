BHPP / CGGC HSE Department App v24

استعمال / Usage
1. index.html کو Chrome یا Edge میں کھولیں۔ Installable PWA اور offline cache کے لیے اسے HTTPS hosting یا localhost پر چلائیں۔
2. Header میں English، اردو یا 中文 منتخب کریں؛ انتخاب اسی browser میں یاد رکھا جائے گا۔
3. "نیا ریکارڈ" منتخب کریں، Module اور Category پُر کریں، پھر ریکارڈ محفوظ کریں۔
4. Dashboard پر Search، Module/Status filters اور Risk overview دستیاب ہیں۔
5. JSON Backup سے تمام ریکارڈز اور تصاویر محفوظ کریں؛ JSON فائل منتخب کر کے Backup واپس Import بھی کیا جا سکتا ہے۔ CSV Export Spreadsheet کے لیے ہے۔
6. Inspection & Audit module کے checklist میں Fail آئٹمز منتخب کرنے پر الگ Unsafe Condition follow-up records بنتے ہیں۔

Storage & limits
- ڈیٹا IndexedDB میں اسی browser/device پر محفوظ ہوتا ہے؛ IndexedDB دستیاب نہ ہو تو localStorage fallback استعمال ہوتا ہے۔
- اس build میں shared cloud database، login، roles، automatic cross-device sync یا server-side backup شامل نہیں ہیں۔ دوسرے device پر کام کرنے کے لیے JSON Backup/Import استعمال کریں۔
- Browser storage صاف کرنے سے پہلے JSON Backup ضرور لیں۔
- فراہم کردہ CGGC اور Energy China کے logos sidebar اور header میں شامل ہیں؛ PWA icon پر CGGC logo اور BHPP HSE project label ہے۔
- Navigation، بنیادی forms، Module names، risk levels اور common statuses English، Urdu اور Simplified Chinese میں دستیاب ہیں۔ HSE کے بعض technical terms/abbreviations اور user-entered record text اپنی اصل زبان میں رہتے ہیں۔

Development
- کوئی package dependency یا build step نہیں۔ `python3 -m http.server 8080` چلا کر پھر http://localhost:8080 کھولیں۔
- PWA cache changes کے لیے service-worker.js میں CACHE_NAME ورژن اپڈیٹ کریں۔

Cloud setup (Supabase)
1. Supabase میں نیا project بنائیں اور Supabase SQL Editor میں supabase-schema.sql چلائیں۔
2. Authentication → URL Configuration میں app کی local/hosted URL add کریں۔
3. App کھولیں، اوپر Cloud بندر پر click کریں اور Project URL + publishable/anon key داخل کریں۔
4. Email/password سے login یا signup کریں۔
5. SQL setup کے بعد نئے user کو default "reporter" role ملتا ہے۔ Admin/HSE Manager SQL میں اس profile کا role "admin"، "hse_manager" یا "office_user" کر سکتا ہے۔
   پہلے Admin بنانے کے لیے SQL Editor میں استعمال کریں:
   update public.profiles set role='admin' where id=(select id from auth.users where email='admin@example.com');
6. Browser میں "Sync now" دبائیں تاکہ local اور cloud records merge ہوں۔
7. Authenticated members کی ریکارڈ visibility Role/RLS policies کے مطابق ہے؛ service-role key browser میں کبھی استعمال نہ کریں۔
