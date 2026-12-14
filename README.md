<div align="center">

<img src="assets/bob-hero.svg" width="100%" alt="BOB — WhatsApp AI Assistant" />

# BOB | WhatsApp AI Assistant

مساعدك الذكي على واتساب — بلهجتك، وبأسلوبك، وتحت تحكمك.

<img src="https://img.shields.io/badge/TITAN-V3.3-00C853?style=for-the-badge" alt="TITAN V3.3" />
<img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
<img src="https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" />
<img src="https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white" alt="Gemini AI" />
<img src="https://img.shields.io/badge/Kapso-172B4D?style=for-the-badge" alt="Kapso" />
<img src="https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white" alt="Cloudflare Workers" />
<img src="https://img.shields.io/badge/Telegram_Alerts-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram Alerts" />

**Designed & developed by Nader**

[استكشف المشروع](#فكرة-المشروع) · [المميزات](#المميزات) · [ابدأ التشغيل](#التثبيت-والتشغيل) · [الأمان والخصوصية](#الأمان-والخصوصية) · [English quick start](#english-quick-start)

</div>

---

## 💬 Meet Bob | تعرّف على بوب

<div align="center">
<img src="assets/bob-chat.svg" width="100%" alt="Illustrative WhatsApp conversation with BOB" />
</div>

<sub>محاكاة توضيحية وليست لقطة حقيقية أو واجهة تفاعلية.</sub>

## ✨ تجربة مصممة حول المستخدم

| 🧠 ذكاء سياقي | 💬 لهجة يمنية | 🔐 محرك تشفير وشبكات | 🛡️ تحكم بشري وتنبيهات |
| :---: | :---: | :---: | :---: |
| سياق معزول في KV | ردود عربية طبيعية | 100% JS Crypto & Subnet | توقف تلقائي + تنبيه تيليجرام |
| **Gemini AI** | **Arabic-first** | **Deterministic Engine** | **Human control** |

> **رسالة من المطور — Nader**
>
> بوب مشروع أعمل على تطويره وتحسينه باستمرار. يمكنك الاطلاع على الشفرة، وتخصيص تعليمات المساعد وشخصيته بما يناسب احتياجات عملك على واتساب، وفق حقوق الاستخدام التي يحددها صاحب المشروع. هدفي تقديم تجربة محادثة ذكية وقريبة من أسلوب التواصل الحقيقي، مع المحافظة على الخصوصية والتحكم البشري.

---

## فكرة المشروع

بوب (**BOB AI TITAN V3.3**) مساعد شخصي على واتساب مبني على **Kapso** و**Cloudflare Workers**، يجمع بين الردود السياقية الذكية عبر **Gemini API** ومحرك أدوات حتمي (Deterministic) يعمل بالكامل بـ JavaScript للتشفير وحساب الشبكات والاختبارات التفاعلية، مع دعم التناغم الكامل مع تطبيق WhatsApp Business والتدخل اليدوي وتنبيهات تيليجرام الفورية. هذه نسخة مستقلة للنشر العام لا تتضمن بيانات ربط واتساب الأصلية أو مفاتيح API حقيقية.

## المميزات

- **محادثات عربية باللهجة اليمنية** مع ذاكرة سياقية معزولة لكل محادثة في `KV` (تنتهي تلقائياً بعد 24 ساعة) وتجاهل تلقائي للمجموعات والحالات.
- **تحكم بشري فوري (Coexistence):** يتوقف بوب تلقائياً لمدة 180 ثانية (3 دقائق) عند اكتشاف رد صاحب الحساب يدوياً من تطبيق WhatsApp Business، مع أوامر تحكم مباشرة: `بوب توقف`، `بوب استمر`، و`بوب امسح`.
- **درع حماية وخصوصية (Privacy Shield):** يمنع تسريب كلمات المرور الحقيقية ورموز التحقق (OTP) ومفاتيح API وبطاقات الدفع، مع حماية ضد محاولات حقن الأوامر (Prompt Injection).
- **محرك تشفير وأمن سيبراني 100% JavaScript (Deterministic Crypto Engine):**
  - تشفير وفك تشفير: `Base64`، `Binary`، `Hex`، `Morse`، `URL`، `ROT13`، `Atbash`، `Caesar` (مع كسر جميع الـ 25 إزاحة)، `Vigenère`، `Monoalphabetic`، وتحليل التكرار (Frequency Analysis).
  - التجزئة (Hashing): `MD5`، `SHA-1`، `SHA-256`، `SHA-384`، `SHA-512`.
  - التشفير المتماثل عبر Web Crypto API: `AES-128 / 192 / 256` بوضعي `GCM` و`CBC` (مع PBKDF2 متوافق مع سقف Cloudflare Workers).
  - الإخفاء في النصوص (`Zero-Width Steganography`) وقائمة تفاعلية مرقمة لتنفيذ العمليات بسهولة.
- **حاسبة شبكات فورية (`IPv4 CIDR Subnet Calculator`):** حساب عنوان الشبكة، عنوان البث، قناع الشبكة، ونطاق الأجهزة المتاحة.
- **وضع الاختبارات التفاعلي (`اختبرني`):** بنك أسئلة تفاعلي لمراجعة مادة أمنية النظم والشبكات.
- **تنبيهات تيليجرام الفورية (اختياري):** إرسال إشعار فوري لصاحب الحساب عبر بوت تيليجرام عند طلب المرسِل التحدث معه شخصياً، مع إيقاف الرد الآلي مؤقتاً.
- **فصل كامل للأسرار:** جميع المفاتيح السرية تُدار عبر Kapso Secrets بدون أي بيانات حساسة داخل الشفرة.

---

## آلية العمل

```mermaid
flowchart TD
    A[WhatsApp inbound message] --> B[Personal reply function - TITAN V3.3]
    B <--> C[KV memory, pause & quiz state]
    B --> P{Local engine or AI?}
    P -->|Crypto / Subnet / Quiz / Commands| B
    P -->|Natural chat| D[Gemini API]
    D --> B
    B -.->|Optional Handoff Alert| T[Telegram Bot API]
    B --> E{Route decision}
    E -->|reply| F[Send text]
    E -->|silent| G[Silent end]
    E -->|handoff| H[Human handoff]
```

---

## متطلبات التشغيل

- حساب ومشروع في [Kapso](https://kapso.ai/).
- رقم واتساب مرتبط (WhatsApp Business Coexistence أو Sandbox للتجربة).
- مفتاح Gemini من [Google AI Studio](https://aistudio.google.com/apikey).
- *(اختياري)* بوت تيليجرام عبر `@BotFather` ومعرّف محادثتك (`TELEGRAM_CHAT_ID`) لتفعيل تنبيهات التحويل اليدوي.
- Node.js 20.19 أو أحدث و`npm`، و`Git` لتنزيل المستودع.
- مساحة `KV` مفعّلة في بيئة وظائف Kapso.

---

## التثبيت والتشغيل

### 1. تنزيل المشروع

نزّل ZIP من GitHub عبر `Code → Download ZIP` أو استنسخ المستودع عبر Git، ثم افتح الطرفية داخل المجلد الذي يحتوي على `functions` و`workflows`.

### 2. تجهيز أدوات Kapso

```bash
node --version
npm install -g @kapso/cli
kapso login
kapso link --project YOUR_TEST_PROJECT_ID
npm install --no-save @kapso/workflows
```

استبدل `YOUR_TEST_PROJECT_ID` بمعرف مشروعك الجديد. تأكد من الربط باستخدام `kapso status`، ولا ترفع مجلد `.kapso/` إلى GitHub.

### 3. تحديث معرّف رقم واتساب ونشر المشروع

استبدل `YOUR_WHATSAPP_PHONE_NUMBER_ID` في `workflows/workflow/workflow.js` و`workflows/workflow/workflow.yaml` بمعرّف رقمك في Kapso، ثم نفّذ:

```bash
kapso build
kapso push --dry-run
```

راجع خطة النشر؛ إن كانت صحيحة، نفّذ:

```bash
kapso push
```

> لا ينشّط `kapso push` المخطط تلقائياً، ولا تنفّذ `kapso pull --overwrite` فوق نسختك المحلية الوحيدة حتى لا تُستبدل تعديلاتك.

### 4. إعداد المفاتيح السرية (Secrets) وKV

من لوحة تحكم Kapso ← `Functions` ← `nader-personal-reply` ← `Secrets` أضف:

| المتغير | الحالة | الوصف |
|---|---|---|
| `GEMINI_API_KEY` | **مطلوب** | مفتاح Google AI Studio لتشغيل ردود الذكاء الاصطناعي |
| `TELEGRAM_BOT_TOKEN` | اختياري | توكن بوت تيليجرام لإرسال تنبيه عند طلب التواصل مع صاحب الحساب |
| `TELEGRAM_CHAT_ID` | اختياري | معرّف حسابك في تيليجرام لاستلام التنبيهات |

بعد إضافة الأسرار، اضغط **Deploy** للدالة وتأكد من ربط `env.KV`. ملف `.env.example` مرجع توضيحي فقط ولا يرفع الأسرار إلى الخادم.

### 5. ربط واتساب وتفعيل المخطط

1. اربط رقمك (أو Sandbox) في Kapso.
2. افتح المخطط `workflow`؛ حالته الابتدائية `Draft`.
3. تأكد من مشغّل `WhatsApp inbound message` وربطه برقمك الصحيح.
4. راجع عقدة `Send Text Message` وتأكد من إعدادات الاتصال.
5. غيّر حالة المخطط إلى **Active** لبدء العمل.

### 6. اختبار التشغيل

| الاختبار | المتوقع وفق منطق الكود |
|---|---|
| إرسال تحية | رد وتعريف بالمساعد باللهجة اليمنية |
| إرسال طلب تشفير (مثل `sha256 hello` أو `caesar Nader 3`) | نتيجة فورية وحتمية 100% من محرك JavaScript |
| إرسال `subnet 192.168.1.0/24` | تفاصيل الشبكة والبث والقناع وعدد الأجهزة |
| إرسال `اختبرني` | بدء جلسة اختبار تفاعلية لمادة أمنية النظم والشبكات |
| رد صاحب الحساب يدوياً من WhatsApp Business | صمت تلقائي لمدة 3 دقائق (180 ثانية) |
| إرسال `بوب توقف` / `بوب استمر` / `بوب امسح` | إيقاف البوت، إعادة تفعيله، أو مسح سجل المحادثة |
| طلب التواصل مع صاحب الحساب | رسالة تأكيد وتوقف مؤقت + تنبيه فوري على تيليجرام (إن فُعّل) |

---

## هيكل المشروع

```text
bob-kapso_whatsapp/
├── assets/                    # صور واجهة التوثيق (Hero & Chat SVG)
├── README.md
├── .gitignore
├── .env.example
├── kapso.yaml
├── functions/
│   ├── bob-silent-end/        # إنهاء صامت عند التوقف المؤقت
│   ├── nader-personal-reply/  # الذكاء الاصطناعي، الذاكرة، محرك التشفير، الشبكات، الاختبارات
│   └── nader-route/           # تحديد مسار التوجيه (reply / silent / handoff)
└── workflows/workflow/
    ├── definition.json
    ├── workflow.js
    └── workflow.yaml
```

---

## تخصيص المساعد

عدّل إعدادات الشخصية والتعليمات ونصوص الردود داخل `functions/nader-personal-reply/index.js` لتغيير اسم المساعد أو صاحب الحساب أو الأسلوب. يمكنك أيضاً تعديل `pauseSeconds` لتغيير مدة التوقف التلقائي (الافتراضي 180 ثانية)، ومدة حفظ السياق في `KV`. أسماء الوظائف ومعرّفات العقد الداخلية محفوظة لضمان اتساق المخطط.

---

## الأمان والخصوصية

- لا تنشر `.env` أو مفاتيح الوصول أو مجلد `.kapso/` أو سجلات المحادثات.
- يحتوي الكود على درع خصوصية يمنع معالجة أو حفظ كلمات المرور الحقيقية ورموز التحقق (OTP) ومفاتيح API وبيانات البطاقات.
- يرسل التطبيق نص المحادثة العادية إلى Gemini ويخزن السياق مؤقتاً في `KV` لمدة 24 ساعة فقط؛ راعِ الشفافية وسياسات واتساب مع المستخدمين.
- إذا نُشر مفتاح حقيقي بالخطأ في أي وقت، قم بإلغائه وتدويره فوراً من Google AI Studio أو `@BotFather`.

---

## English quick start

**BOB AI (TITAN V3.3)** is a Yemeni-Arabic personal WhatsApp assistant built on **Kapso**, **Cloudflare Workers**, **KV storage**, and **Gemini API**. It combines conversational AI with a 100% deterministic JavaScript engine for cryptography (`AES-GCM/CBC`, `SHA`, `MD5`, `Caesar`, `Vigenère`, `Base64`, `Zero-Width Steganography`), an `IPv4 CIDR` subnet calculator, an interactive network security quiz mode, WhatsApp Business coexistence auto-pause (3 minutes), a built-in privacy shield, and optional **Telegram** handoff alerts.

Clone the repository, install `@kapso/cli` and `@kapso/workflows`, link your Kapso project, set your `phoneNumberId` in `workflows/workflow/`, run `kapso push`, configure `GEMINI_API_KEY` (plus optional `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID`) in Kapso Function Secrets, deploy, and activate the workflow. Never commit `.kapso/` or real credentials.

---

## References

- [Kapso CLI & Local Workflows](https://docs.kapso.ai/docs/workflows/build-locally)
- [Kapso CLI package](https://www.npmjs.com/package/@kapso/cli)
- [Kapso Functions](https://docs.kapso.ai/docs/functions/overview)
- [Gemini API documentation](https://ai.google.dev/gemini-api/docs)

---

## License

لم يحدد صاحب المشروع رخصة بعد. إتاحة الشفرة للعرض العام لا تعني تلقائياً منح حقوق إعادة الاستخدام أو التوزيع.

---

<div align="center">

**B O B · Built with care by Nader**

من فكرة بسيطة إلى تجربة محادثة أذكى.

[GitHub Repository](https://github.com/rstfj/bob-kapso_whatsapp) · [Issues](https://github.com/rstfj/bob-kapso_whatsapp/issues)

</div>
