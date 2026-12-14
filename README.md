# 🤖 BOB AI — Personal WhatsApp AI Assistant (TITAN V3.3)

مساعد واتساب شخصي ذكي مبني على منصة **Kapso** (Cloudflare Workers + Workflows + KV Storage) ومدعوم بـ **Google Gemini API**، مصمم ليعمل بتناغم تام مع تطبيق WhatsApp Business (Coexistence) دون الحاجة لخوادم خارجية.

## ✨ أبرز المميزات (V3.3)

- **تناغم كامل مع WhatsApp Business (Coexistence):** يتوقف بوب تلقائياً لمدة 3 دقائق فور ردّك اليدوي من تطبيق واتساب حتى لا يقاطع محادثتك، مع تجاهل المجموعات والحالات تلقائياً.
- **تحكم فوري بالأوامر:** يدعم أوامر `بوب توقف`، `بوب استمر`، و`بوب امسح` لمسح سجل المحادثة المعزول في KV (صلاحية 24 ساعة).
- **درع حماية وخصوصية (Privacy Shield):** يمنع تسريب كلمات المرور الحقيقية ورموز التحقق (OTP) ومفاتيح API وبطاقات الدفع، مع حماية ضد محاولات اختراق الأوامر (Prompt Injection).
- **محرك تشفير وأمن سيبراني 100% JavaScript (Deterministic Crypto Engine):**
  - تشفير وفك تشفير: `Base64`, `Binary`, `Hex`, `Morse`, `URL`, `ROT13`, `Atbash`, `Caesar` (مع كسر جميع الـ 25 إزاحة), `Vigenère`, `Monoalphabetic`, وتحليل التكرار (Frequency Analysis).
  - التجزئة (Hashing): `MD5`, `SHA-1`, `SHA-256`, `SHA-384`, `SHA-512`.
  - التشفير المتماثل: `AES-128/192/256` (GCM و CBC) عبر Web Crypto API.
  - الإخفاء (Zero-Width Steganography) وقائمة تفاعلية مرقمة.
- **حاسبة شبكات (IPv4 CIDR Subnet Calculator):** حساب فوري لعنوان الشبكة والبث وقناع الشبكة وعدد الأجهزة.
- **وضع الاختبارات التفاعلي (`اختبرني`):** بنك أسئلة تفاعلي لمادة أمنية النظم والشبكات.
- **تنبيهات تيليجرام الفورية (Telegram Handoff Alerts):** إرسال إشعار فوري لصاحب الحساب عبر بوت تيليجرام عندما يطلب المرسِل التحدث معه شخصياً.

## 📁 هيكل المشروع

```text
.
├── functions/
│   ├── nader-personal-reply/   # المنطق الرئيسي (BOB AI TITAN V3.3 + Gemini + Crypto Engine)
│   ├── nader-route/            # دالة التوجيه (reply / handoff / silent)
│   └── bob-silent-end/         # إنهاء صامت عند التوقف المؤقت
├── workflows/
│   └── workflow/               # تعريف سير العمل (Kapso Workflow)
├── kapso.yaml
├── .env.example
└── .gitignore
```

## 🚀 طريقة التشغيل والنشر عبر Kapso CLI

1. **تثبيت أدوات Kapso:**
   ```bash
   npm install -g @kapso/cli
   npm install --save-dev @kapso/workflows
   ```

2. **تسجيل الدخول وربط مشروعك:**
   ```bash
   kapso login
   kapso link --project YOUR_PROJECT_ID
   ```

3. **تحديث معرّف رقم الواتساب:**
   استبدل `YOUR_WHATSAPP_PHONE_NUMBER_ID` في الملفين:
   - `workflows/workflow/workflow.js`
   - `workflows/workflow/workflow.yaml`

4. **رفع المشروع إلى Kapso:**
   ```bash
   kapso push
   ```

5. **إضافة المفاتيح السرية (Secrets):**
   من لوحة تحكم Kapso ← `Functions` ← `nader-personal-reply` ← `Secrets` أضف:
   - `GEMINI_API_KEY` (مطلوب)
   - `TELEGRAM_BOT_TOKEN` (اختياري — لتنبيهات تيليجرام)
   - `TELEGRAM_CHAT_ID` (اختياري — معرّف حسابك في تيليجرام)

   ثم اضغط **Deploy** للدالة وفعّل الـ Workflow.
