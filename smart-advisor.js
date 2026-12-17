(function () {
  if (document.getElementById("ts-ai-fab")) return;

  const STORE_WHATSAPP = "967735756228";

  const style = document.createElement("style");
  style.textContent = `
    #ts-ai-fab {
      position: fixed;
      bottom: 78px;
      left: 16px;
      z-index: 9990;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: 2px solid #c6a15b;
      background: linear-gradient(135deg, #141414, #2a2418);
      color: #e8c982;
      font-size: 24px;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    #ts-ai-fab:hover { transform: scale(1.07); }
    #ts-ai-box {
      position: fixed;
      bottom: 144px;
      left: 16px;
      right: 16px;
      max-width: 380px;
      height: 460px;
      max-height: 70vh;
      z-index: 9991;
      background: #141414;
      border: 1.5px solid #c6a15b;
      border-radius: 18px;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.55);
      display: none;
      flex-direction: column;
      overflow: hidden;
      direction: rtl;
      font-family: inherit;
    }
    #ts-ai-box.open { display: flex; }
    .ts-ai-head {
      background: linear-gradient(135deg, #1d1a14, #0f0f0f);
      padding: 12px 14px;
      border-bottom: 1px solid rgba(198, 161, 91, 0.35);
      display: flex;
      align-items: center;
      justify-content: space-between;
      color: #f5e6c4;
    }
    .ts-ai-title { font-weight: 700; font-size: 14px; display: flex; align-items: center; gap: 8px; }
    .ts-ai-dot { width: 8px; height: 8px; border-radius: 50%; background: #2ecc71; display: inline-block; }
    .ts-ai-close {
      background: none; border: none; color: #c6a15b; font-size: 20px; cursor: pointer; padding: 0 4px;
    }
    .ts-ai-msgs {
      flex: 1;
      padding: 12px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 10px;
      background: #181818;
    }
    .ts-msg {
      max-width: 85%;
      padding: 9px 12px;
      border-radius: 14px;
      font-size: 13px;
      line-height: 1.55;
      white-space: pre-line;
    }
    .ts-msg.bot {
      align-self: flex-start;
      background: #242424;
      color: #f5f1e6;
      border: 1px solid rgba(198, 161, 91, 0.25);
      border-bottom-right-radius: 4px;
    }
    .ts-msg.user {
      align-self: flex-end;
      background: linear-gradient(135deg, #c6a15b, #a8843f);
      color: #141414;
      font-weight: 600;
      border-bottom-left-radius: 4px;
    }
    .ts-ai-quick {
      display: flex;
      gap: 6px;
      padding: 8px 10px;
      overflow-x: auto;
      background: #141414;
      border-top: 1px solid rgba(198, 161, 91, 0.2);
    }
    .ts-qbtn {
      white-space: nowrap;
      background: #232018;
      color: #e8c982;
      border: 1px solid rgba(198, 161, 91, 0.45);
      border-radius: 999px;
      padding: 5px 11px;
      font-size: 11.5px;
      cursor: pointer;
    }
    .ts-ai-form {
      display: flex;
      gap: 8px;
      padding: 10px;
      background: #101010;
      border-top: 1px solid rgba(198, 161, 91, 0.25);
    }
    #ts-ai-input {
      flex: 1;
      background: #222;
      border: 1px solid rgba(198, 161, 91, 0.35);
      border-radius: 999px;
      padding: 8px 14px;
      color: #fff;
      font-size: 13px;
      outline: none;
    }
    .ts-ai-send {
      background: #c6a15b;
      color: #141414;
      border: none;
      border-radius: 999px;
      padding: 0 16px;
      font-weight: 700;
      font-size: 13px;
      cursor: pointer;
    }
    .ts-wa-link {
      display: inline-block;
      margin-top: 6px;
      background: #25d366;
      color: #0b2e16;
      font-weight: 700;
      padding: 5px 10px;
      border-radius: 8px;
      text-decoration: none;
      font-size: 12px;
    }
  `;
  document.head.appendChild(style);

  const wrapper = document.createElement("div");
  wrapper.innerHTML = `
    <button id="ts-ai-fab" aria-label="المساعد الذكي" title="اسأل مستشار تركيا ستور">✨</button>
    <div id="ts-ai-box" role="dialog" aria-label="مساعد تركيا ستور الذكي">
      <div class="ts-ai-head">
        <div class="ts-ai-title"><span class="ts-ai-dot"></span> مستشار تركيا ستور الذكي</div>
        <button class="ts-ai-close" id="ts-ai-close" aria-label="إغلاق">×</button>
      </div>
      <div class="ts-ai-msgs" id="ts-ai-msgs">
        <div class="ts-msg bot">أهلاً بك في <b>تركيا ستور</b> 👑
أنا مستشار الأناقة الذكي، أرد عليك فوراً بأدق معلومات المتجر.
كيف أقدر أساعدك اليوم؟</div>
      </div>
      <div class="ts-ai-quick">
        <button class="ts-qbtn" data-q="عروض اليوم">🔥 عروض اليوم</button>
        <button class="ts-qbtn" data-q="التوصيل للمحافظات">🛵 التوصيل</button>
        <button class="ts-qbtn" data-q="البالة الأوروبية">🇪🇺 البالة الأوروبية</button>
        <button class="ts-qbtn" data-q="العملات والأسعار">💱 العملات</button>
        <button class="ts-qbtn" data-q="تواصل مع المندوب">💬 واتساب</button>
      </div>
      <form class="ts-ai-form" id="ts-ai-form">
        <input id="ts-ai-input" type="text" placeholder="اكتب سؤالك هنا..." autocomplete="off" />
        <button class="ts-ai-send" type="submit">إرسال</button>
      </form>
    </div>
  `;
  document.body.appendChild(wrapper);

  const fab = document.getElementById("ts-ai-fab");
  const box = document.getElementById("ts-ai-box");
  const closeBtn = document.getElementById("ts-ai-close");
  const msgs = document.getElementById("ts-ai-msgs");
  const form = document.getElementById("ts-ai-form");
  const input = document.getElementById("ts-ai-input");

  fab.addEventListener("click", () => box.classList.toggle("open"));
  closeBtn.addEventListener("click", () => box.classList.remove("open"));

  function addMsg(html, type) {
    const div = document.createElement("div");
    div.className = "ts-msg " + type;
    div.innerHTML = html;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function getCartSummary() {
    try {
      const raw = localStorage.getItem("turkiya_cart") || localStorage.getItem("cart");
      if (!raw) return "";
      const items = JSON.parse(raw);
      if (!Array.isArray(items) || !items.length) return "";
      const lines = items.map((it) => {
        const name = it.name || it.title || "منتج";
        const qty = it.qty || it.quantity || 1;
        return "• " + name + " (العدد: " + qty + ")";
      });
      return "\n\n🛒 المنتجات في الحقيبة:\n" + lines.join("\n");
    } catch (_) {
      return "";
    }
  }

  function waButton(text) {
    const fullText = text + getCartSummary();
    const url = "https://wa.me/" + STORE_WHATSAPP + "?text=" + encodeURIComponent(fullText);
    return '<br><a class="ts-wa-link" href="' + url + '" target="_blank" rel="noopener">💬 أرسل طلبك عبر واتساب</a>';
  }

  function replyFromGuide(q) {
    const t = q.toLowerCase();
    if (/(عرض|عروض|خصم|تخفيض|offer|sale)/.test(t)) {
      return "🔥 <b>عروض اليوم الحية:</b>\nتخفيضات حصرية ومحدودة على التشكيلة الجديدة والبالة الأوروبية المختارة.\nيمكنك الضغط على دائرة <b>عروض اليوم</b> في أعلى المتجر لتصفحها فوراً!" + waButton("مرحباً تركيا ستور، أريد الاستفسار عن عروض اليوم");
    }
    if (/(توصيل|شحن|مندوب|محافظ|delivery|ship)/.test(t)) {
      return "🛵 <b>التوصيل للمحافظات:</b>\nنوفر التوصيل إلى جميع محافظات اليمن عبر مناديبنا المعتمدين.\nاكتب اسم محافظتك أو اضغط بالأسفل للتنسيق المباشر مع المندوب:" + waButton("مرحباً تركيا ستور، أريد معرفة تفاصيل التوصيل إلى محافظتي");
    }
    if (/(بالة|أوروب|اوروب|مستعمل|europe)/.test(t)) {
      return "🇪🇺 <b>قسم البالة الأوروبية المختارة:</b>\nقطع أوروبية منتقاة بعناية وجودة عالية وبأسعار تنافسية (رجالي، نسائي، وأطفال).\nما هو مقاسك أو القسم الذي تبحث عنه؟" + waButton("مرحباً، أبحث عن قطع من البالة الأوروبية");
    }
    if (/(عملة|سعر|دولار|ريال|صرف|price|currency)/.test(t)) {
      return "💱 <b>العملات والأسعار:</b>\nيمكنك التبديل بين <b>الريال اليمني</b> و<b>الدولار الأمريكي</b> مباشرة من قائمة العملة في الشريط العلوي للمتجر.\nالأسعار المعروضة داخل كل بطاقة منتج محدّثة تلقائياً.";
    }
    if (/(مقاس|قياس|size|متوفر|مخزون|حجز|طلب|شراء)/.test(t)) {
      return "📏 <b>تأكيد المقاس أو الحجز:</b>\nلأضمن لك دقة توفر المقاس المطلوب فوراً، اضغط الزر بالأسفل وأرسل اسم القطعة ومقاسك لإدارة المتجر:" + waButton("مرحباً تركيا ستور، أريد التأكد من توفر مقاس: " + q);
    }
    if (/(واتس|تواصل|مالك|ادارة|إدارة|مباشر|whatsapp)/.test(t)) {
      return "👑 يسعدنا خدمتك مباشرة!\nاضغط الزر بالأسفل لفتح محادثة واتساب مع إدارة متجر <b>تركيا ستور</b>:" + waButton("مرحباً إدارة تركيا ستور، لدي استفسار");
    }
    if (/(هلا|مرحبا|السلام|اهلا|hello|hi)/.test(t)) {
      return "أهلاً وسهلاً بك في <b>تركيا ستور</b> 👑\nتفضّل بسؤالي عن: <b>عروض اليوم، البالة الأوروبية، التوصيل، العملات، أو تأكيد طلبك</b>.";
    }
    return "شكراً لتواصلك مع <b>تركيا ستور</b>! ✨\nلأضمن لك أدق إجابة بدون أي تخمين، يمكنك اختيار أحد الأزرار بالأسفل أو إرسال سؤالك مباشرة عبر واتساب للإدارة:" + waButton("مرحباً تركيا ستور، لدي هذا الاستفسار: " + q);
  }

  function handleQuery(text) {
    const clean = text.trim();
    if (!clean) return;
    addMsg(clean, "user");
    setTimeout(() => addMsg(replyFromGuide(clean), "bot"), 350);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    handleQuery(input.value);
    input.value = "";
  });

  document.querySelectorAll(".ts-qbtn").forEach((btn) => {
    btn.addEventListener("click", () => handleQuery(btn.dataset.q));
  });
})();
