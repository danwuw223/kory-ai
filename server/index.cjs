const express = require('express');
const path = require('node:path');
const app = express();
try { process.loadEnvFile(path.join(__dirname, '..', '.env')); } catch { /* Cloud Run injects secrets through the environment. */ }
const port = Number(process.env.PORT || 8080);
const host = process.env.HOST || '0.0.0.0';
const apiKey = process.env.GEMINI_API_KEY;
const model = process.env.GEMINI_MODEL || 'gemini-4-hydrogen';
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(express.json({ limit: '10mb' }));
const requestCounts = new Map();
app.use('/api/chat', (req, res, next) => {
  const now = Date.now();
  const key = req.ip;
  const entry = requestCounts.get(key);
  if (!entry || now - entry.start > 60000) requestCounts.set(key, { start: now, count: 1 });
  else if (++entry.count > 15) return res.status(429).json({ error: 'Слишком много запросов. Подождите минуту и попробуйте снова.' });
  if (requestCounts.size > 5000) requestCounts.clear();
  next();
});

app.get('/api/health', (_req, res) => res.json({ ok: true, configured: Boolean(apiKey), provider: 'google-gemini', model }));
app.post('/api/chat', async (req, res) => {
  if (!apiKey) return res.status(503).json({ error: 'Сервер не настроен: добавьте GEMINI_API_KEY в переменные окружения backend.' });
  const { history, systemPrompt, attachments = [], model: requestedModel } = req.body || {};
  if (!Array.isArray(history) || !history.length) return res.status(400).json({ error: 'История сообщений пуста или имеет неверный формат.' });
  const safeModel = requestedModel === model ? requestedModel : model;
  const contents = history.map((msg, index) => {
    const parts = [{ text: String(msg.text || '').slice(0, 100000) }];
    if (index === history.length - 1) {
      for (const file of attachments.slice(0, 5)) {
        if (file.type === 'image' && file.dataUrl) {
          const match = /^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/.exec(file.dataUrl);
          if (match) parts.push({ inlineData: { mimeType: match[1], data: match[2] } });
        } else if (file.type === 'text' && file.content) {
          parts.push({ text: `\n\n[File: ${String(file.name || 'file').slice(0, 200)}]\n${String(file.content).slice(0, 100000)}` });
        }
      }
    }
    return { role: msg.role === 'user' ? 'user' : 'model', parts };
  });
  try {
    const url = new URL(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(safeModel)}:generateContent`);
    
    const upstream = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({ contents, systemInstruction: { parts: [{ text: String(systemPrompt || 'You are KORY AI. Answer in the user’s language.') }] } }),
      signal: AbortSignal.timeout(60000)
    });
    const payload = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = payload?.error?.message || 'Google Gemini вернул ошибку.';
      const status = [400, 401, 403, 404, 429].includes(upstream.status) ? upstream.status : 502;
      const hints = {
        400: ' Проверьте модель и формат запроса.',
        401: ' Проверьте GEMINI_API_KEY.',
        403: ' Доступ запрещён: проверьте ключ, включение Gemini API и ограничения ключа в Google AI Studio/Cloud.',
        404: ' Модель не найдена или недоступна для этого ключа.',
        429: ' Превышена квота Gemini. Попробуйте позже или проверьте лимиты проекта.'
      };
      return res.status(status).json({ error: `${message}${hints[upstream.status] || ''}` });
    }
    const text = payload?.candidates?.[0]?.content?.parts?.map((part) => part.text || '').join('').trim();
    if (!text) return res.status(502).json({ error: payload?.promptFeedback?.blockReason ? `Запрос отклонён фильтром Google (${payload.promptFeedback.blockReason}).` : 'Gemini вернул пустой ответ.' });
    return res.json({ text, model: safeModel });
  } catch (error) {
    const timeout = error?.name === 'TimeoutError' || error?.name === 'AbortError';
    return res.status(timeout ? 504 : 502).json({ error: timeout ? 'Истекло время ожидания ответа Gemini.' : 'Не удалось подключиться к Google Gemini. Проверьте сеть и настройки сервера.' });
  }
});

const dist = path.join(__dirname, '..', 'dist');
app.use(express.static(dist));
app.get('*path', (_req, res) => res.sendFile(path.join(dist, 'index.html')));
const server = app.listen(port, host, () => console.log(`KORY server listening on ${host}:${server.address().port}`));
module.exports = server;




