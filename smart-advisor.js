(function () {
  if (document.getElementById('ts-smart-advisor-btn')) return;

  const WHATSAPP_NUMBER = '967735756228';

  const style = document.createElement('style');
  style.textContent = `
    #ts-smart-advisor-btn {
      position: fixed;
      bottom: 84px;
      left: 16px;
      z-index: 9990;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      border: 2px solid #c6a15b;
      background: linear-gradient(135deg, #1b1812, #2d2516);
      color: #f4d284;
      font-size: 24px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    #ts-smart-advisor-btn:hover {
      transform: scale(1.06);
      box-shadow: 0 10px 28px rgba(198, 161, 91, 0.35);
    }
    #ts-advisor-modal {
      position: fixed;
      bottom: 150px;
      left: 16px;
      right: 16px;
      max-width: 420px;
      height: 70vh;
      max-height: 560px;
      background: #14120e;
      border: 1.5px solid #c6a15b;
      border-radius: 18px;
      z-index: 9995;
      display: none;
      flex-direction: column;
      overflow: hidden;
      box-shadow: 0 16px 40px rgba(0, 0, 0, 0.65);
      direction: rtl;
      font-family: system-ui, -apple-system, sans-serif;
    }
    #ts-advisor-modal.open {
      display: flex;
    }
    .ts-adv-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 14px;
      background: linear-gradient(135deg, #211c13, #17140e);
      border-bottom: 1px solid rgba(198, 161, 91, 0.35);
    }
    .ts-adv-title {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #f4d284;
      font-weight: 700;
      font-size: 15px;
    }
    .ts-adv-dot {
      width: 9px;
      height: 9px;
      border-radius: 50%;
      background: #22c55e;
      box-shadow: 0 0 8px rgba(34, 197, 94, 0.8);
    }
    .ts-adv-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .ts-adv-wa-top {
      background: rgba(34, 197, 94, 0.16);
      color: #4ade80;
      border: 1px solid rgba(34, 197, 94, 0.4);
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 12px;
      font-weight: 600;
      text-decoration: none;
    }
    .ts-adv-close {
      background: transparent;
      border: none;
      color: #d6c59f;
      font-size: 20px;
      cursor: pointer;
      line-height: 1;
      padding: 2px 6px;
    }
    .ts-adv-body {
      flex: 1;
      overflow-y: auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .ts-msg {
      max-width: 86%;
      padding: 10px 13px;
      border-radius: 14px;
      font-size: 14px;
      line-height: 1.6;
      white-space: pre-wrap;
      word-wrap: break-word;
    }
    .ts-msg.bot {
      align-self: flex-start;
      background: #221e17;
      color: #f3ead3;
      border: 1px solid rgba(198, 161, 91, 0.25);
    }
    .ts-msg.user {
      align-self: flex-end;
      background: linear-gradient(135deg, #c6a15b, #9e7b38);
      color: #111;
      font-weight: 600;
    }
    .ts-quick-row {
      display: flex;
      gap: 6px;
      padding: 8px 12px;
      overflow-x: auto;
      border-top: 1px solid rgba(198, 161, 91, 0.15);
      background: #17140f;
    }
    .ts-quick-btn {
      white-space: nowrap;
      background: #241f16;
      color: #e6d19e;
      border: 1px solid rgba(198, 161, 91, 0.35);
      border-radius: 999px;
      padding: 5px 11px;
      font-size: 12px;
      cursor: pointer;
    }
    .ts-adv-footer {
      display: flex;
      gap: 8px;
      padding: 10px 12px;
      background: #14120e;
      border-top: 1px solid rgba(198, 161, 91, 0.25);
    }
    #ts-adv-input {
      flex: 1;
      background: #221e17;
      border: 1px solid rgba(198, 161, 91, 0.35);
      border-radius: 999px;
      padding: 9px 14px;
      color: #fff;
      font-size: 14px;
      outline: none;
    }
    #ts-adv-send {
      background: linear-gradient(135deg, #c6a15b, #9e7b38);
      color: #111;
      border: none;
      border-radius: 999px;
      padding: 0 16px;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
    }
    .ts-inline-wa {
      display: inline-block;
      margin-top: 8px;
      background: #16a34a;
      color: #fff;
      text-decoration: none;
      padding: 6px 12px;
      border-radius: 8px;
      font-size: 12px;
      font-weight: 600;
    }
  `;
  document.head.appendChild(style);

  const btn = document.createElement('button');
  btn.id = 'ts-smart-advisor-btn';
  btn.title = 'مستشار تركيا ستور الذكي';
  btn.textContent = '✨';

  const modal = document.createElement('div');
  modal.id = 'ts-advisor-modal';
  modal.innerHTML = `
    <div class="ts-adv-header">
      <div class="ts-adv-title">
        <span class="ts-adv-dot"></span>
        <span>مستشار تركيا ستور الذكي</span>
      </div>
      <div class="ts-adv-actions">
        <a class="ts-adv-wa-top" href="https://wa.me/${WHATSAPP_NUMBER}" target="_blank" rel="noopener">واتساب</a>
        <button class="ts-adv-close" aria-label="إغلاق">×</button>
      </div>
    </div>
    <div class="ts-adv-body" id="ts-adv-body">
      <div class="ts-msg bot">أهلاً بك في متجر تركيا ستور! اسألني عن الملابس، البالة الأوروبية، المقاسات، أو التوصيل، وسأساعدك فوراً.</div>
    </div>
    <div class="ts-quick-row">
      <button class="ts-quick-btn" data-q="ما هي عروض اليوم؟">🔥 عروض اليوم</button>
      <button class="ts-quick-btn" data-q="كيف يتم التوصيل؟">🚚 التوصيل</button>
      <button class="ts-quick-btn" data-q="حدثني عن البالة الأوروبية">🇪🇺 البالة الأوروبية</button>
      <button class="ts-quick-btn" data-q="ما هي العملات وطرق الدفع؟">💳 العملات</button>
    </div>
    <div class="ts-adv-footer">
      <input type="text" id="ts-adv-input" placeholder="اكتب سؤالك هنا..." />
      <button id="ts-adv-send">إرسال</button>
    </div>
  `;

  document.body.appendChild(btn);
  document.body.appendChild(modal);

  const bodyEl = modal.querySelector('#ts-adv-body');
  const inputEl = modal.querySelector('#ts-adv-input');
  const sendBtn = modal.querySelector('#ts-adv-send');
  const closeBtn = modal.querySelector('.ts-adv-close');

  btn.addEventListener('click', () => {
    modal.classList.toggle('open');
    if (modal.classList.contains('open')) inputEl.focus();
  });

  closeBtn.addEventListener('click', () => modal.classList.remove('open'));

  function addMessage(text, sender, showWaButton = false) {
    const div = document.createElement('div');
    div.className = `ts-msg ${sender}`;
    div.textContent = text;

    if (showWaButton && sender === 'bot') {
      const br = document.createElement('br');
      const waLink = document.createElement('a');
      waLink.className = 'ts-inline-wa';
      waLink.href = `https://wa.me/${WHATSAPP_NUMBER}`;
      waLink.target = '_blank';
      waLink.rel = 'noopener';
      waLink.textContent = 'تواصل عبر واتساب';
      div.appendChild(br);
      div.appendChild(waLink);
    }

    bodyEl.appendChild(div);
    bodyEl.scrollTop = bodyEl.scrollHeight;
    return div;
  }

  async function sendMessage(text) {
    const msg = (text || '').trim();
    if (!msg) return;

    addMessage(msg, 'user');
    inputEl.value = '';
    const loadingDiv = addMessage('جاري الكتابة...', 'bot');

    const wantsContact = /طلب|شراء|حجز|تواصل|واتس|رقم|أريد شراء/.test(msg);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: msg })
      });

      const data = await res.json();
      loadingDiv.remove();

      if (res.ok && data.reply) {
        addMessage(data.reply, 'bot', wantsContact);
      } else {
        addMessage('عذراً، حدث خطأ مؤقت في المساعد الذكي. يمكنك المحاولة مرة أخرى أو مراسلتنا عبر زر واتساب بالأعلى.', 'bot', false);
      }
    } catch (err) {
      loadingDiv.remove();
      addMessage('تعذر الاتصال بالمساعد حالياً. تأكد من الإنترنت أو راسلنا عبر زر واتساب بالأعلى.', 'bot', false);
    }
  }

  sendBtn.addEventListener('click', () => sendMessage(inputEl.value));
  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage(inputEl.value);
  });

  modal.querySelectorAll('.ts-quick-btn').forEach((qBtn) => {
    qBtn.addEventListener('click', () => sendMessage(qBtn.dataset.q));
  });
})();
