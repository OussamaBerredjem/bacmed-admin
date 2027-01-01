# BACMED React Dashboard

## تشغيل المشروع

```bash
npm install
npm run dev
```

لبناء نسخة الإنتاج:

```bash
npm run build
```

## ما يحتويه المشروع

- واجهة React موحدة للدخول والـ Drawer والـ App Bar.
- صفحة دخول واحدة تستخدم `POST http://127.0.0.1:3000/auth/login` بنفس بنية الطلب الموجودة في صفحات HTML الأصلية.
- شعار الأكاديمية نفسه المستخدم في `dashboard_layout.html`: `http://127.0.0.1:3000/uploads/logo.png`.
- صفحات HTML الأصلية محفوظة في `public/legacy` حتى تبقى دوال API والـ payloads ومنطق العمليات كما وردت في الملفات. تعرضها واجهة React داخل مساحة المحتوى، مع إخفاء أشرطة التنقل وإعدادات الاتصال وتوحيد بعض الأنماط.
- ملفات `+` مقسمة إلى مسارات منفصلة: الدورات/الباقات، والجلسات/الموجّهون. ملف الأستاذ التفصيلي يبقى مساراً فرعياً داخل صفحة الدورات لأنه يتطلب معرّف الأستاذ الذي يتم اختياره من بيانات الصفحة.
- الصفحات التي لم يوجد لها ملف مصدر بقيت فارغة.

## ملاحظة بنيوية مهمة

هذه نسخة دمج أولى تحافظ على JavaScript وطلبات API الأصلية داخل صفحات المصدر المعزولة في iframe، بدلاً من إعادة كتابة كل عملياتها يدوياً داخل React وخطر تغيير الـ endpoints أو payloads. الـ Layout والمصادقة والتنقل أصبحت React. أما تحويل كل شاشة داخلية إلى JSX ومكونات React أصلية فيمكن تنفيذه تدريجياً بعد تثبيت هذه النسخة ومراجعة كل تدفق CRUD.


## توحيد بطاقات الإحصائيات

تم تحديث بطاقات الإحصائيات في `student.html` و`jalsat+mowajihin.html` لتستخدم نفس بنية البطاقات المعتمدة في صفحات الأساتذة والإدارة: رأس البطاقة والأيقونة، شارة الحالة، الرقم الرئيسي، شريط المؤشر، والتفاصيل الملونة في الأسفل.

- الطلبة: إجمالي الطلبة وحالات الحسابات، تغطية المحافظ، الطلبة الذين لديهم إنفاق، والطلبة الذين قاموا بالإيداع، مع إجماليات الدينار والنجوم.
- الموجّهون: حالة الحسابات، إسنادات المواد وتغطيتها، الجلسات والبثوث والاشتراكات، والأرباح مع توزيعها بين أعلى موجّه وبقية الموجّهين.
- ألوان الحالات والمؤشرات متوافقة مع ألوان بطاقات الأستاذ/الإدارة، مع دعم الوضع الداكن والشاشات الصغيرة.

الملفات المعدلة في هذه المراجعة: `src/App.jsx` و`public/legacy/student.html` و`public/legacy/jalsat+mowajihin.html`.


## Split legacy pages
The dashboard now routes courses, packs, teacher profiles, jalsat, mowajihin, and mowajih profiles to separate HTML entry points under `public/legacy/`: `courses.html`, `packs.html`, `teacher-profile.html`, `jalsat.html`, `mowajihin.html`, and `mowajih-profile.html`.


## Separate legacy pages
The combined legacy entry files have been removed. Each dashboard page now has its own HTML entry point:
- `public/legacy/courses.html`
- `public/legacy/packs.html`
- `public/legacy/teacher-profile.html`
- `public/legacy/jalsat.html`
- `public/legacy/mowajihin.html`
- `public/legacy/mowajih-profile.html`

`src/pages/pages.js` routes the dashboard to the separate list pages. Teacher and mowajih cards open their dedicated profile files in new tabs.
