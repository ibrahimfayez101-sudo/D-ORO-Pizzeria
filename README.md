# D'ORO Pizzeria – موقع طلب أونلاين (مشروع ثابت)

مشروع HTML/CSS/JS ثابت جاهز للرفع على GitHub Pages، بدون أي أدوات بناء.

## التشغيل محليًا
شغّل أي خادم محلي من داخل المجلد، مثال: `python3 -m http.server 8000` ثم افتح http://localhost:8000

## النشر على GitHub Pages
1. ارفع محتويات المجلد (وليس المجلد نفسه) إلى مستودع جديد، بحيث يكون `index.html` في الجذر.
2. من Settings ← Pages اختر Source: Deploy from a branch، ثم Branch: main و Folder: / (root).
3. بعد دقائق يعمل الموقع على https://USERNAME.github.io/REPO/

## قبل التسليم للعميل
- ضع رقم واتساب المطعم في `js/config.js` (WA_NUMBER).
- عدّل العنوان وساعات العمل في `js/i18n.js` (locV و hrsV).
- لتعديل الأسعار أو الأوصاف: `js/menu-data.js`.
