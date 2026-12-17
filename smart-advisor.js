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
