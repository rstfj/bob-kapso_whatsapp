<div align="center">

# 🤖 B O B

<<<<<<< HEAD
**Developed by Nader — تطوير نادر**
**رساله من المطور :سوف يكون هناك تطوير مستمر لي هذه النموذج ايظن بي امكانك تحميله ومن ثم تدريب النموذج على عملك الخاص في واتساب**

=======
### WhatsApp AI Assistant
>>>>>>> e9f49fe (Redesign BOB README and project presentation)

**Your conversations. Your voice. Your AI assistant.**

مساعدك الذكي على واتساب — بلهجتك، وبأسلوبك، وتحت تحكمك.

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![Kapso](https://img.shields.io/badge/Kapso-172B4D?style=for-the-badge)
![Cloudflare](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)

**Designed & developed by Nader**

[استكشف المشروع](#فكرة-المشروع) · [ابدأ التشغيل](#التثبيت-والتشغيل) · [الأمان والخصوصية](#الأمان-والخصوصية) · [English quick start](#english-quick-start)

</div>

---

## 💬 Meet Bob | تعرّف على بوب

<div align="center">

<table width="560">
<tr><td colspan="2" align="left"><strong>🟢　 BOB · AI Assistant</strong><br/><sub>　　　 WhatsApp · مساعد ذكي</sub></td></tr>
<tr><td colspan="2" align="center"><sub>اليوم · TODAY</sub></td></tr>
<tr><td width="42%"></td><td align="right"><strong>👤 أنت</strong><br/>السلام عليكم، من معي؟<br/><sub>11:30　✓✓</sub></td></tr>
<tr><td align="right"><strong>🤖 بوب</strong><br/>وعليكم السلام! أنا بوب، المساعد الذكي. كيف أقدر أساعدك؟<br/><sub>11:30</sub></td><td></td></tr>
<tr><td></td><td align="right"><strong>👤 أنت</strong><br/>أقدر أكلم صاحب الحساب؟<br/><sub>11:31　✓✓</sub></td></tr>
<tr><td align="right"><strong>🤖 بوب</strong><br/>أكيد، بخلي المجال لصاحب الحساب يرد عليك.<br/><sub>11:31</sub></td><td></td></tr>
<tr><td colspan="2" align="center"><sub>⏸ توقف الرد الآلي مؤقتاً · Human control</sub></td></tr>
<tr><td colspan="2" align="right">🎙️　 اكتب رسالة...　 💬</td></tr>
</table>

<sub>محاكاة توضيحية للمحادثة وليست لقطة حقيقية أو واجهة مراسلة قابلة للتفاعل.</sub>

</div>

## ✨ تجربة مصممة حول المستخدم

| 🧠 ذكاء سياقي | 💬 لهجة يمنية | 🛡️ تحكم بشري |
| :---: | :---: | :---: |
| سياق مؤقت للمحادثة | ردود عربية طبيعية | توقف مؤقت للرد الآلي |
| **Gemini AI** | **Arabic-first** | **Human control** |

> **رسالة من المطور — Nader**
>
> بوب مشروع أعمل على تطويره وتحسينه باستمرار. يمكنك الاطلاع على الشفرة، وتخصيص تعليمات المساعد وشخصيته بما يناسب احتياجات عملك على واتساب، وفق حقوق الاستخدام التي يحددها صاحب المشروع. هدفي تقديم تجربة محادثة ذكية وقريبة من أسلوب التواصل الحقيقي، مع المحافظة على الخصوصية والتحكم البشري.

---

## فكرة المشروع

بوب مساعد شخصي يستقبل رسائل واتساب، ويولّد ردوداً سياقية باستخدام Gemini، ويتيح لصاحب الحساب التدخل اليدوي. هذه نسخة مستقلة للنشر العام، لا تتضمن بيانات ربط واتساب الأصلية أو مفاتيح API حقيقية.

## المميزات

- محادثات عربية باللهجة اليمنية.
- ذاكرة قصيرة: آخر 8 عناصر (حتى أربع محادثات سؤال/جواب)، تنتهي بعد 24 ساعة من آخر تحديث.
- توقف مؤقت لمدة 180 ثانية عند اكتشاف الرد اليدوي وفق بيانات الرسائل الواردة من Kapso، أو عند قبول طلب التواصل مع صاحب الحساب.
- ثلاثة مسارات للمخطط: رد، إنهاء صامت، وتحويل يدوي.
- فصل مفاتيح API عن الشفرة.

---

## آلية العمل

```mermaid
flowchart TD
    A[WhatsApp inbound message] --> B[Personal reply function]
    B <--> C[KV memory and pause state]
    B <--> D[Gemini API]
    B --> E{Route decision}
    E -->|reply| F[Send text]
    E -->|silent| G[Silent end]
    E -->|handoff| H[Human handoff]
```

---

## متطلبات التشغيل

- حساب ومشروع اختبار في [Kapso](https://kapso.ai/).
- رقم واتساب مرتبط أو Sandbox للتجربة.
- مفتاح Gemini من [Google AI Studio](https://aistudio.google.com/apikey).
- Node.js 20.19 أو أحدث و npm، وGit اختياري لتنزيل المستودع.
- مساحة KV في بيئة وظائف Kapso، وإمكانية الوصول إلى نموذج Gemini المحدد في الكود.

---

## التثبيت والتشغيل

### 1. تنزيل المشروع

نزّل ZIP من GitHub عبر Code → Download ZIP، ثم فك الضغط وافتح الطرفية داخل المجلد الذي يحتوي على `functions` و`workflows`.

### 2. تجهيز أدوات Kapso

```bash
node --version
npm install -g @kapso/cli
kapso login
kapso link --project YOUR_TEST_PROJECT_ID
npm install --no-save @kapso/workflows
```

استبدل `YOUR_TEST_PROJECT_ID` بمعرف مشروع اختبار جديد، وليس مشروع شخص آخر أو المشروع الإنتاجي الأصلي. تأكد من الربط باستخدام `kapso status`. لا ترفع ملفات الربط المحلية.

### 3. نشر الوظائف والمخطط

```bash
kapso build
kapso push --dry-run
```

راجع خطة النشر؛ إن كانت صحيحة وموجهة إلى مشروع الاختبار فقط، نفّذ:

```bash
kapso push
```

إذا لم يدعم إصدار CLI إنشاء العناصر الجديدة مباشرة، أنشئ الوظائف والمخطط من واجهة Kapso بالأسماء الموجودة في ملفات YAML، ثم استخدم أدوات المزامنة حسب الوثائق الرسمية. لا تنفذ `kapso pull --overwrite` فوق النسخة المحلية الوحيدة؛ فقد يستبدل ملفاتك. لا ينشّط push المخطط تلقائياً.

### 4. إعداد Gemini وKV

في إعدادات بيئة تشغيل الوظائف في Kapso، أضف Secret باسم `GEMINI_API_KEY` وقيمته مفتاحك الخاص. تأكد من توفر `env.KV` للوظيفة `nader-personal-reply`. ملف `.env.example` مجرد مثال ولا ينشر الأسرار إلى الخادم.

النموذج الموجود حالياً هو `gemini-3.1-flash-lite` في `functions/nader-personal-reply/index.js`. إذا لم يكن متاحاً في حسابك، اختر نموذجاً متاحاً يدعم توليد JSON وفق المخطط المحدد في الكود. لا تضع المفتاح داخل JavaScript.

### 5. ربط واتساب وتفعيل المخطط

1. اربط رقم الاختبار في Kapso.
2. افتح المخطط `workflow`؛ حالته الابتدائية Draft.
3. أضف مشغل WhatsApp inbound message واختر رقمك.
4. راجع عقدة Send Text Message واختر اتصال واتساب الصحيح إن تطلبت الواجهة ذلك. معرفات الاتصال في النسخة العامة فارغة.
5. راجع المخطط ثم غيّر الحالة إلى Active لاختباره. استخدم Draft لإيقاف التشغيل التلقائي لهذا المخطط.

### 6. اختبار التشغيل

| الاختبار | المتوقع وفق منطق الكود |
|---|---|
| إرسال تحية | رد وتعريف بالمساعد عند بداية السياق |
| إرسال سؤال متابعة | الاستفادة من السياق المحفوظ |
| رد صاحب الحساب يدوياً | صمت لمدة ثلاث دقائق إذا وصلت بيانات الرد اليدوي المطلوبة |
| طلب التواصل مع صاحب الحساب | رسالة تأكيد وتوقف مؤقت؛ لا يوجد إشعار خارجي مضمون |
| مفتاح مفقود أو رفض API | إنهاء صامت إذا كانت KV متاحة |
| إيقاف المخطط (Draft) | عدم بدء تنفيذ تلقائي جديد من هذا المخطط |

افحص سجلات التنفيذ في Kapso إذا لم تصل الردود. تحقق من حالة المخطط والمشغل والرقم وKV وصلاحية مفتاح Gemini والنموذج. لم يُجر اختبار حي لهذه النسخة على حساب Kapso.

---

## هيكل المشروع

```text
bob-kapso-whatsapp/
├── README.md
├── .gitignore
├── .env.example
├── functions/
│   ├── bob-silent-end/        # إنهاء صامت
│   ├── nader-personal-reply/  # الذكاء الاصطناعي والذاكرة
│   └── nader-route/           # تحديد المسار
└── workflows/workflow/
    ├── definition.json
    ├── workflow.js
    └── workflow.yaml
```

---

## تخصيص المساعد

عدّل `intro` و`invite` و`instructions` و`specialty` ونصوص الردود داخل `nader-personal-reply/index.js` لتغيير الشخصية واسم صاحب الحساب. عدّل `pauseSeconds` لتغيير مدة التوقف، ومدة `expirationTtl` وسياسة الاحتفاظ حسب الحاجة. راجع القيم المرتبطة بالتوقف والذاكرة عند تغييرها. أسماء الوظائف ومعرفات العقد الداخلية محفوظة لضمان اتساق المخطط.

---

## الأمان والخصوصية

- لا تنشر `.env` أو مفاتيح الوصول أو ملفات `.kapso/` أو سجلات المحادثات.
- ملف `.gitignore` يمنع إضافة الملفات المحلية الشائعة، لكنه لا يزيل الملفات التي سبق تتبعها في Git. إذا نُشر مفتاح حقيقي سابقاً، ألغِه واستبدله.
- يرسل التطبيق نص الرسالة والسياق إلى Gemini ويخزن السياق مؤقتاً في KV. أخبر المستخدمين بذلك وراعِ الموافقات والخصوصية وسياسات واتساب.
- المخطط يحتوي عقدة handoff، لكن مسار الطلب المعتاد في الكود الحالي يرسل تأكيداً ويوقف الرد مؤقتاً، ولا يضمن تحويلاً دائماً أو إشعاراً خارجياً.
- قد تترتب رسوم أو حدود استخدام على الخدمات وفق خطة الحساب.

---

## English quick start

Bob is a Yemeni-Arabic WhatsApp assistant using Kapso, Gemini and KV-based conversation context. Download the repository, install Node.js and the Kapso CLI, log in, and link a **separate test project**. Install `@kapso/workflows`, run `kapso build` and `kapso push --dry-run`, review the changes, then push. Configure the `GEMINI_API_KEY` runtime secret and KV, connect your own WhatsApp number, add an inbound trigger and review the send-text node before activating the draft workflow. Live deployment has not been tested. Never commit credentials or private conversation data.

---

## References

- [Kapso CLI documentation](https://docs.kapso.ai/docs/whatsapp/cli)
- [Kapso CLI package](https://www.npmjs.com/package/@kapso/cli)
- [Kapso Functions](https://kapso.com/whatsapp-functions)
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
