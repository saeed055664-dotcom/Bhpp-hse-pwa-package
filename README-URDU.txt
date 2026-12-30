BHPP-CGGC HSE Android APK Builder
=================================

یہ پیکیج موجودہ GitHub Pages ایپ کو Android کی باقاعدہ APK ونڈو میں کھولنے کے لیے ہے۔
ایپ کی اصل ویب سائٹ اور اس کا موجودہ ڈیٹا/Cloud نظام تبدیل نہیں کرتا۔

App name: BHPP-CGGC HSE
Android package ID: com.cggc.bhpphse
Web app URL: https://saeed055664-dotcom.github.io/Bhpp-hse-pwa-package/

APK خودکار طور پر GitHub Actions سے بنے گی۔

ضروری نوٹ:
- یہ ابتدائی internal/debug APK بنائے گا، Play Store release نہیں۔
- موجودہ HSE ویب ایپ میں مواد کی تبدیلیاں اسی URL پر deploy ہونے کے بعد اسی انسٹال شدہ Android wrapper میں ظاہر ہوں گی؛ عام مواد کی تبدیلی کے لیے دوبارہ APK انسٹال نہیں کرنی پڑے گی۔
- یہ آن لائن wrapper ہے، اس لیے پہلی بار کھولنے اور تازہ مواد لوڈ کرنے کے لیے انٹرنیٹ درکار ہے۔
- Cloud login صرف اسی وقت کام کرے گا جب ویب ایپ کا Supabase/Cloud backend درست configured ہو۔
- APK build ہونے کے بعد GitHub Actions > Build BHPP-CGGC HSE Android APK > Artifacts سے APK حاصل ہوگی۔
- ہر نئے debug build پر signing identity بدل سکتی ہے؛ اسی وجہ سے اس APK کو ابھی production distribution یا seamless APK replacement کے لیے استعمال نہ کریں۔ مستقل signed release کے لیے محفوظ Android signing key درکار ہے۔
