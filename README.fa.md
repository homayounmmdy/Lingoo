<div align="center">

🇮🇷 [فارسی](./README.fa.md) | 🇺🇸 [English](./README.md)

# ling00

**اصطلاحات انگلیسی و معادل فارسی‌شان، با جست‌وجوی دوطرفه.**

[![CI](https://github.com/homayounmmdy/Lingoo/actions/workflows/ci.yml/badge.svg)](https://github.com/homayounmmdy/Lingoo/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

[ling00.vercel.app](https://ling00.vercel.app) · [افزودن اصطلاح](./Contributing.fa.md)

</div>

![جست‌وجو در ling00: «دیگ به دیگ» اصطلاح the pot calling the kettle black را پیدا می‌کند و «peice of cake» با غلط تایپی هم piece of cake را](./docs/search.gif)

<div dir="rtl">

بنویس *piece of cake* و ببین **مثل آب خوردن**. بنویس **دیگ به دیگ می‌گه روت سیاه** و ببین *the pot calling the kettle black*. هر اصطلاح معنی فارسی، ترجمهٔ تحت‌اللفظی، مثال واقعی با ترجمه و تلفظ دارد.

همهٔ محصول همین است. نه گرامر، نه لغت عمومی، نه مسابقه، نه حساب کاربری.

## قابلیت‌ها

- **جست‌وجوی دوطرفه.** اصطلاح انگلیسی، ضرب‌المثل فارسی یا فقط منظورت به فارسی. متن فارسی با [rtl-text-tools](https://www.npmjs.com/package/rtl-text-tools) یکدست می‌شود (ي و ك عربی، اعراب، نیم‌فاصله) و غلط تایپی کوچک هم پیدا می‌شود.
- **یک صفحهٔ ثابت برای هر اصطلاح** با عنوان و توضیح خودش، تا جست‌وجوهایی مثل «معادل انگلیسی …» در گوگل به آن برسند.
- **تلفظ** با موتور گفتار مرورگر، معمولی یا آهسته.
- **کپی و اشتراک‌گذاری**: کارت مربعی برای اینستاگرام و تلگرام که در خود مرورگر ساخته می‌شود.
- **اصطلاح امروز** در صفحهٔ اصلی؛ در یک روز برای همه یکی است.
- **ذخیره و مرور.** اصطلاح‌ها را ذخیره کن و با روش لایتنر مرورشان کن (پنج خانه: ۱، ۲، ۴، ۸ و ۱۶ روز). همه‌چیز فقط در حافظهٔ مرورگر خودت می‌ماند؛ ثبت‌نامی در کار نیست و چیزی جایی فرستاده نمی‌شود.
- **دادهٔ صادق.** معادل فارسی فقط وقتی آمده که واقعاً وجود دارد. مواردی که هنوز فارسی‌زبانی بازبینی نکرده علامت دارند.

## داده

همهٔ اصطلاحات در [`data/idioms.json`](./data/idioms.json) هستند و ساختارشان در [`data/idioms.schema.json`](./data/idioms.schema.json). دستور `npm run validate` آن را روی سیستم خودت و در CI برای هر Pull Request بررسی می‌کند.

## اجرا

```bash
git clone https://github.com/homayounmmdy/Lingoo
cd Lingoo
npm install
npm run dev
```

| دستور | کار |
| --- | --- |
| `npm run dev` | سرور توسعه |
| `npm run validate` | بررسی `data/idioms.json` با schema |
| `npm run lint` | ESLint |
| `npm test` | تست‌ها (Vitest): جست‌وجو، مرور لایتنر، اصطلاح امروز، هایلایت مثال |
| `npm run build` | ساخت نسخهٔ نهایی استاتیک |

CI همهٔ این‌ها را برای هر Pull Request اجرا می‌کند. تغییرات نسخه‌ها در [CHANGELOG.md](./CHANGELOG.md) است.

</div>
