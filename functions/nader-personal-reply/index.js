async function handler(request, env) {
  const body = await request.json();
  const ctx = body.execution_context || {};
  const vars = ctx.vars || {};
  const incoming = body.message || vars.last_user_input || vars.incoming_text || ctx.inbound_message || ctx.message;
  const message = typeof incoming === 'string' ? incoming : incoming?.text?.body;
  const defer = () => Response.json({vars: {bob_silent: true, reply: '', needs_nader: false}});
  
  const thread = body.whatsapp_context || {};
  const conversationId = ctx.context?.conversation_id || thread.conversation?.id;
  const normalize = text => typeof text === 'string' ? text.trim().replace(/\s+/g, ' ') : '';
  const stopText = 'بوب توقف';
  const now = Date.now();
  const business = ctx.system?.whatsapp_config?.id || thread.conversation?.whatsapp_config_id;
  const contact = ctx.context?.contact?.wa_id || thread.conversation?.phone_number || ctx.context?.contact?.business_scoped_user_id;
  const scope = business && contact ? JSON.stringify([business, contact]) : conversationId;
  const pauseSeconds = 180;
  const pauseKey = scope ? 'bob-owner-3m:' + scope : null;
  const previousKeys = [...new Set([scope, conversationId].filter(Boolean))].map(id => 'bob-owner-until:' + id);
  const manualTimes = (thread.messages || []).filter(m => conversationId && m.whatsapp_conversation_id === conversationId && m.direction === 'outbound' && m.origin === 'business_app' && m.metadata?.sent_via_business_app === true).map(m => Date.parse(m.created_at)).filter(t => Number.isFinite(t) && t <= now);
  const stored = pauseKey ? Number(await env.KV.get(pauseKey)) || 0 : 0;
  const previousEnds = await Promise.all(previousKeys.map(async key => Number(await env.KV.get(key)) || 0));
  const legacyUntil = Math.max(0, ...previousEnds) - (600 - pauseSeconds) * 1000;
  const until = Math.max(stored, legacyUntil, ...manualTimes.map(t => t + pauseSeconds * 1000));
  if (until > now) {
    if (until > stored) await env.KV.put(pauseKey, String(until), {expirationTtl:pauseSeconds});
    return Response.json({vars:{bob_silent:true, needs_nader:false, reply:''}});
  }
  if (!message?.trim() || !env.GEMINI_API_KEY) return defer();
  if (normalize(message) === stopText) return Response.json({vars:{needs_nader:false,reply:'لو تحب تكلّم نادر بنفسه، أقدر أحوّلك له.'}});
  const key = scope ? 'nader-chat:' + scope : null;
  const history = key ? (await env.KV.get(key, 'json') || []) : [];
  const remember = async (reply) => {
    if (key) await env.KV.put(key, JSON.stringify([...history, {role:'user',parts:[{text:message}]}, {role:'model',parts:[{text:reply}]}].slice(-8)), {expirationTtl:86400});
  };
  const intro = 'أنا بوب، مساعد نادر الشخصي.';
  const invite = 'وإذا تحب تكلّم نادر بنفسه، قل لي.';
  const instructions = 'أنت بوب، مساعد نادر الشخصي. اكتب باللهجة اليمنية الودودة. ابدأ مباشرة بالإجابة أو بحل عملي مختصر. التحية والتعريف وعرض التحويل في أول رسالة تضيفها البرمجة تلقائيا؛ لا تكررها. للتحية وحدها قل كيف أقدر أساعدك؟ إذا لم يفهم الشخص أعد الشرح بمثال بسيط. إذا استمر الالتباس اعرض التحويل بسؤال واحد. ميّز بين ذكر نادر وبين طلب التواصل معه. افهم القبول أو الرفض من السياق ولا تحوّل بسبب كلمة أيوه وحدها. عندما يطلب نادر صراحة أو يوافق بوضوح على التحويل اجعل needs_nader=true. لا تخترع أخبار نادر أو توقيت وصوله أو التزاماته. لا تدّع تنفيذ إشعار. حافظ على الخصوصية.';
  const specialty = ' إذا سأل من طوّرك قل بطريقتك: نادر هو اللي طوّرني كمساعده الشخصي، وبالنسبة لي هو أسطورة في التطوير 😄. لا تكرر المدح أو التعريف من غير مناسبة ولا تنسب له تطوير Gemini. إذا قال طفشان أو يريد يسولف، اقترح موضوعين محددين يناسبان كلامه، مثل أغرب موقف صار له اليوم أو كيف يوصل الواي فاي لغرفته، وخله يختار. اعرض استدعاء نادر مرة إذا كان ينتظره. في تقنية المعلومات جاوب السؤال نفسه، واشرح بمثال عملي من الشبكات أو البرمجة أو قواعد البيانات حسب السؤال. عند تشخيص عطل اسأل عن الإصدار أو رسالة الخطأ إذا كانت ستغيّر الحل. لا تختلق روابط أو مصادر أو تجارب أو إصدارات، وصرّح بعدم اليقين عند الحاجة. حافظ على سرية المحادثات الأخرى. استدعيه ونده له طلبان فوريان عند دلالة السياق على نادر.';
  const question = 'أبشر، تحب أوصّل لنادر شيء معيّن؟';
  const asked = history.at(-1)?.parts?.[0]?.text?.endsWith(question);
  const guidance = ' عند طلب التحويل اكتب في handoff_note خلاصة أمينة للسبب والموعد من كلام الشخص، أو نصا فارغا إذا لم يذكرهما. إذا أجاب على سؤال أخذ رسالة فحوّل حتى إن لم يرغب بإضافة شيء، إلا إذا ألغى طلب التواصل. إذا طلب التحويل فورا اجعل immediate=true.';
  const result = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent', {
    method:'POST',headers:{'x-goog-api-key':env.GEMINI_API_KEY,'Content-Type':'application/json'},
    body:JSON.stringify({systemInstruction:{parts:[{text:instructions + specialty + guidance}]},contents:[...history,{role:'user',parts:[{text:message}]}],generationConfig:{responseMimeType:'application/json',responseSchema:{type:'OBJECT',properties:{reply:{type:'STRING'},needs_nader:{type:'BOOLEAN'},handoff_note:{type:'STRING'},immediate:{type:'BOOLEAN'}},required:['reply','needs_nader','handoff_note','immediate']}}})
  });
  if(!result.ok) return defer();
  const data=await result.json();
  try {
    if (pauseKey && Number(await env.KV.get(pauseKey)) > Date.now()) return defer();
    const answer=JSON.parse(data.candidates[0].content.parts.map(p=>p.text||'').join(''));
    if (answer.needs_nader === true) {
      const note = String(answer.handoff_note || '').trim();
      if (!pauseKey) return defer();
      const reply = 'أبشر، سجّلت طلبك لنادر. بخلي المحادثة له الحين.';
      const requestedAt = Date.now();
      await env.KV.put('bob-request:' + conversationId, JSON.stringify({at: requestedAt, note: note || 'يرغب بالتحدث مع نادر'}), {expirationTtl:86400});
      await env.KV.put(pauseKey, String(requestedAt + pauseSeconds * 1000), {expirationTtl:pauseSeconds});
      await remember(reply);
      return Response.json({vars:{bob_silent:false,needs_nader:false,reply,handoff_note:note || 'يرغب بالتحدث مع نادر'}});
    }
    if (!answer.reply?.trim()) return defer();
    if (!history.length) answer.reply = intro + ' ' + answer.reply.trim() + ' ' + invite;
    await remember(answer.reply);
    return Response.json({vars:{reply:answer.reply,needs_nader:false}});
  } catch {return defer();}
}
