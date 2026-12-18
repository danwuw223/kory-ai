const MODEL = process.env.GEMINI_MODEL || 'gemini-4-hydrogen';
async function getBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body);
  const chunks = [];
  for await (const chunk of req) chunks.push(Buffer.from(chunk));
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Метод не поддерживается.' });
  let body;
  try { body = await getBody(req); } catch { return res.status(400).json({ error: 'Тело запроса имеет неверный JSON-формат.' }); }
  const { history: rawHistory, messages, systemPrompt, attachments = [], model: requestedModel } = body;
  const history = Array.isArray(rawHistory) ? rawHistory : messages;
  if (!Array.isArray(history) || !history.length) return res.status(400).json({ error: 'История сообщений пуста или имеет неверный формат.' });
  const isDeepSeek = requestedModel === 'deepseek-flash';
  const isOpenAI = requestedModel === 'openai-gpt-4o-mini';
  const apiKey = isDeepSeek ? process.env.DEEPSEEK_API_KEY : isOpenAI ? process.env.OPENAI_API_KEY : process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(503).json({ error: isDeepSeek ? 'На Vercel не задан DEEPSEEK_API_KEY.' : isOpenAI ? 'На Vercel не задан OPENAI_API_KEY.' : 'На Vercel не задан GEMINI_API_KEY.' });
  const model = isDeepSeek ? 'deepseek-flash' : (requestedModel === MODEL ? requestedModel : MODEL);
  if (isDeepSeek) {
    try {
      const upstream = await fetch('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model, messages: [{ role: 'system', content: String(systemPrompt || 'You are KORY AI.') }, ...history.map((msg) => ({ role: msg.role === 'assistant' ? 'assistant' : 'user', content: String(msg.text || '').slice(0, 100000) }))] })
      });
      const payload = await upstream.json().catch(() => ({}));
      if (!upstream.ok) return res.status([400, 401, 403, 429].includes(upstream.status) ? upstream.status : 502).json({ error: payload?.error?.message || 'Ошибка DeepSeek API.' });
      const text = payload?.choices?.[0]?.message?.content?.trim();
      if (!text) return res.status(502).json({ error: 'DeepSeek вернул пустой ответ.' });
      return res.status(200).json({ text, model });
    } catch { return res.status(502).json({ error: 'Не удалось подключиться к DeepSeek API.' }); }
  }
  if (isOpenAI) {
    try {
      const upstream = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model: 'gpt-4o-mini', messages: [{ role: 'system', content: String(systemPrompt || 'You are KORY AI.') }, ...history.map((msg) => ({ role: msg.role === 'assistant' ? 'assistant' : 'user', content: String(msg.text || '').slice(0, 100000) }))] })
      });
      const payload = await upstream.json().catch(() => ({}));
      if (!upstream.ok) return res.status([400, 401, 403, 429].includes(upstream.status) ? upstream.status : 502).json({ error: payload?.error?.message || 'Ошибка OpenAI API.' });
      const text = payload?.choices?.[0]?.message?.content?.trim();
      if (!text) return res.status(502).json({ error: 'OpenAI вернул пустой ответ.' });
      return res.status(200).json({ text, model: 'gpt-4o-mini' });
    } catch { return res.status(502).json({ error: 'Не удалось подключиться к OpenAI API.' }); }
  }
  const contents = history.map((msg, index) => {
    const parts = [{ text: String(msg.text || '').slice(0, 100000) }];
    if (index === history.length - 1) for (const file of Array.isArray(attachments) ? attachments.slice(0, 5) : []) {
      if (file.type === 'image' && file.dataUrl) { const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/.exec(file.dataUrl); if (match) parts.push({ inlineData: { mimeType: match[1], data: match[2] } }); }
      else if (file.type === 'text' && file.content) parts.push({ text: `\n\n[File: ${String(file.name || 'file').slice(0, 200)}]\n${String(file.content).slice(0, 100000)}` });
    }
    return { role: msg.role === 'user' ? 'user' : 'model', parts };
  });
  try {
    const upstream = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey }, body: JSON.stringify({ contents, systemInstruction: { parts: [{ text: String(systemPrompt || 'You are KORY AI. Answer in the user language.') }] } }) });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) { const hints = { 400: ' Проверьте модель и формат запроса.', 401: ' Проверьте GEMINI_API_KEY.', 403: ' Проверьте доступ ключа к Gemini API.', 404: ' Модель недоступна для этого ключа.', 429: ' Превышена квота Gemini.' }; return res.status([400, 401, 403, 404, 429].includes(upstream.status) ? upstream.status : 502).json({ error: `${payload?.error?.message || 'Ошибка Google Gemini.'}${hints[upstream.status] || ''}` }); }
    const text = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('').trim();
    if (!text) return res.status(502).json({ error: 'Gemini вернул пустой ответ.' });
    return res.status(200).json({ text, model });
  } catch { return res.status(502).json({ error: 'Не удалось подключиться к Google Gemini.' }); }
}
