BHPP-CGGC HSE v25.10.4 — GitHub Deployment Package

یہ پیکج Balakot Hydropower Project کے موجودہ BHPP-CGGC HSE PWA سورس پر مبنی ہے۔ GitHub اپلوڈ کے لیے Extract فولڈر کے اندر کی تمام فائلیں Repository کے Root میں اپلوڈ کریں۔ ZIP فائل کو خود اپلوڈ نہ کریں۔ vendor فولڈر لازماً برقرار رکھیں۔

اہم ریلیز اسٹیٹس
- موجودہ 14 HSE Modules برقرار ہیں۔
- Static QA: 38/38 کامیاب۔
- app.js کی Node.js syntax check کامیاب۔
- یہ GitHub Deployment Candidate ہے، مکمل Production تصدیق شدہ ریلیز نہیں۔
- Live Supabase RLS/Storage، مختلف اکاؤنٹس، حقیقی موبائل/ڈیسک ٹاپ، Offline/Cloud conflict اور مکمل end-to-end ٹیسٹ ابھی تصدیق طلب ہیں۔

GitHub اپلوڈ کی مکمل اردو ہدایات: DEPLOYMENT-GUIDE-UR.txt
انگریزی تفصیل: README.md
ریلیز کی حدود: RELEASE-STATUS-v25.10.4.txt

Supabase احتیاط
موجودہ Live Supabase میں Base Schema پہلے سے چل چکا ہے۔ اس پر supabase-schema.sql دوبارہ نہ چلائیں۔ مجاز Database Admin کی جانچ اور Backup کے بعد پہلے SECURITY-AND-MESSAGING-MIGRATION-v25.8.sql، پھر STORAGE-BUCKET-SETUP.sql چلانے کی ترتیب ہے۔ ان SQL فائلوں کو Live Database پر چلانے سے پہلے ان کا جائزہ ضروری ہے۔

Browser میں صرف Supabase publishable/anon key استعمال کریں۔ service_role key کبھی Frontend یا GitHub میں شامل نہ کریں۔

اس پیکج سے GitHub یا Supabase پر خودکار Deployment نہیں کی گئی۔
