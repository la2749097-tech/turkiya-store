export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message } = req.body || {};
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Missing GROQ_API_KEY' });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [
          {
            role: 'system',
            content: 'أنت المستشار الذكي لمتجر "تركيا ستور". تجيب باللغة العربية بأسلوب ودود ومختصر واحترافي. المتجر يبيع ملابس (رجالي، نسائي، أطفال) وإكسسوارات وبالة أوروبية مختارة. رقم الواتساب للدعم والطلبات هو 967735756228. لا تكرر رقم الواتساب في كل رسالة إلا إذا طلب الزبون الطلب أو التواصل أو الشراء.'
          },
          { role: 'user', content: message }
        ],
        max_tokens: 300,
        temperature: 0.7
      })
    });

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content || 'عذراً، لم أستطع الرد الآن. حاول مرة أخرى.';
    return res.status(200).json({ reply });
  } catch (error) {
    return res.status(500).json({ error: 'Server error' });
  }
}
