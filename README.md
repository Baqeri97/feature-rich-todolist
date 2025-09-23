# پروژه ToDo List

یک پروژه مدیریت کارها (ToDo List) با قابلیت‌های زیر:

## امکانات
- افزودن، حذف و علامت‌گذاری تسک‌ها به عنوان انجام‌شده
- ذخیره‌سازی تسک‌ها در "localStorage" (ماندگاری بعد از رفرش)
- فیلتر تسک‌ها (همه، فعال، انجام‌شده، بر اساس تاریخ)
- قابلیت "Drag & Drop" برای جابجایی تسک‌ها
- انتخاب تاریخ و ساعت با "flatpickr"
- افکت پس‌زمینه با "particles.js"
- طراحی ریسپانسیو (مناسب دسکتاپ و موبایل)
- استفاده از "FontAwesome" برای آیکون‌ها

## تکنولوژی‌ها
- "HTML5"، "CSS3" (ریسپانسیو)
- "JavaScript" (Vanilla)
- ["flatpickr"](https://flatpickr.js.org/) برای انتخاب تاریخ/ساعت
- ["particles.js"](https://vincentgarreau.com/particles.js/) برای افکت پس‌زمینه
- ["FontAwesome"](https://fontawesome.com/) برای آیکون‌ها

## ساختار پروژه
```
index.html
asset/
  main.css
  fontawesome-free-7.0.1-web/
  ...
javaScript/
  app.js
  flatpickr.min.js
  particles.min.js
particlesjs-config.json
```

## نحوه اجرا
۱. پروژه را با یک سرور محلی (مثل "Live Server" در "VS Code") اجرا کنید تا همه امکانات به درستی کار کند.  
۲. فایل "index.html" را باز کنید.

## نکات
- برای اجرای صحیح افکت "particles.js" باید پروژه را از طریق سرور اجرا کنید (نه با دابل‌کلیک روی "index.html").
- تنظیمات مربوط به پلاگین‌ها در فایل‌های جداگانه قرار دارد.

---

> این پروژه نمونه‌ای مناسب برای رزومه و نمایش مهارت‌های شما در توسعه فرانت‌اند است.
