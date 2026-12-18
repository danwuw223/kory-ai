import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Plus,
  Search,
  Star,
  Trash2,
  Edit3,
  Check,
  X,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Copy,
  RotateCcw,
  Settings,
  User,
  LogOut,
  Sparkles,
  Code2,
  Palette,
  BookOpen,
  BrainCircuit,
  Sun,
  Moon,
  Globe,
  FileText,
  Image as ImageIcon,
  AlertCircle,
  ArrowUp,
  Cpu,
  Upload,
  Layers,
  ShieldCheck,
  Zap
} from 'lucide-react';

// ==========================================
// 1. MULTILINGUAL TRANSLATIONS (RU / UK / EN)
// ==========================================
const TRANSLATIONS = {
  ru: {
    slogan: 'Intelligence without limits.',
    greeting: 'Привет! Я KORY',
    subtitle: 'Что будем создавать сегодня?',
    authGateSubtitle: 'Войдите или зарегистрируйтесь, чтобы начать',
    searchPlaceholder: 'Поиск по истории...',
    newChat: 'Новый чат',
    favorites: 'Избранное',
    settings: 'Настройки',
    profile: 'Профиль',
    login: 'Войти',
    signup: 'Регистрация',
    loginTitle: 'Вход в KORY AI',
    signupTitle: 'Создать аккаунт',
    loginSubtitle: 'Добро пожаловать обратно',
    signupSubtitle: 'Присоединяйтесь к платформе',
    username: 'Имя пользователя или Email',
    password: 'Пароль',
    rememberMe: 'Запомнить меня',
    noAccount: 'Нет аккаунта?',
    haveAccount: 'Уже есть аккаунт?',
    logout: 'Выйти',
    guest: 'Гость',
    theme: 'Тема',
    language: 'Язык',
    autoSpeak: 'Автоозвучка',
    upload: 'Файл',
    inputPlaceholder: 'Спросите KORY о чём угодно...',
    listening: 'Слушаю...',
    generating: 'Генерация ответа...',
    copy: 'Копировать',
    copied: 'Скопировано',
    regenerate: 'Повторить',
    history: 'История чатов',
    noChats: 'Пока нет чатов',
    workspaceTitle: 'Рабочая зона',
    quickPromptsTitle: 'Быстрые запросы',
    engineStatus: 'Прямой режим AI',
    engineActive: 'Direct On',
    enginePaused: 'Standard',
    filesTitle: 'Модель и файлы',
    noFiles: 'Файлы не прикреплены',
    agentsTitle: 'Агенты',
    skillsTitle: 'Навыки',
    active: 'Активен',
    activateAgent: 'Активировать агента',
    errorPrefix: 'Ошибка:',
    speechUnsupported: 'Голосовой ввод не поддерживается в этом браузере.',
    clearAllChats: 'Очистить все чаты',
    clearConfirm: 'Нажмите ещё раз для подтверждения',
    modes: {
      general: { name: 'General' },
      code: { name: 'Code' },
      creative: { name: 'Creative' },
      study: { name: 'Study' },
      expert: { name: 'Expert' }
    },
    prompts: [
      { title: 'Написать код', desc: 'Создай современную кнопку на React и Tailwind', mode: 'code' },
      { title: 'Идея проекта', desc: 'Придумай 5 идей для AI-стартапа в 2026 году', mode: 'creative' },
      { title: 'Объясни тему', desc: 'Объясни квантовые компьютеры простыми словами', mode: 'study' },
      { title: 'Глубокий анализ', desc: 'Сравни архитектуру монолита и микросервисов', mode: 'expert' }
    ]
  },
  uk: {
    slogan: 'Intelligence without limits.',
    greeting: 'Привіт! Я KORY',
    subtitle: 'Що будемо створювати сьогодні?',
    authGateSubtitle: 'Увійдіть або зареєструйтесь, щоб почати',
    searchPlaceholder: 'Пошук в історії...',
    newChat: 'Новий чат',
    favorites: 'Обране',
    settings: 'Налаштування',
    profile: 'Профіль',
    login: 'Увійти',
    signup: 'Реєстрація',
    loginTitle: 'Вхід до KORY AI',
    signupTitle: 'Створити акаунт',
    loginSubtitle: 'З поверненням',
    signupSubtitle: 'Приєднуйтесь до платформи',
    username: 'Ім’я користувача або Email',
    password: 'Пароль',
    rememberMe: 'Запам’ятати мене',
    noAccount: 'Немає акаунта?',
    haveAccount: 'Вже є акаунт?',
    logout: 'Вийти',
    guest: 'Гість',
    theme: 'Тема',
    language: 'Мова',
    autoSpeak: 'Автоозвучення',
    upload: 'Файл',
    inputPlaceholder: 'Запитайте KORY про що завгодно...',
    listening: 'Слухаю...',
    generating: 'Генерація відповіді...',
    copy: 'Копіювати',
    copied: 'Скопійовано',
    regenerate: 'Повторити',
    history: 'Історія чатів',
    noChats: 'Поки немає чатів',
    workspaceTitle: 'Робоча зона',
    quickPromptsTitle: 'Швидкі запити',
    engineStatus: 'Прямий режим AI',
    engineActive: 'Direct On',
    enginePaused: 'Standard',
    filesTitle: 'Модель і файли',
    noFiles: 'Файли не прикріплені',
    agentsTitle: 'Агенти',
    skillsTitle: 'Навички',
    active: 'Активний',
    activateAgent: 'Активувати агента',
    errorPrefix: 'Помилка:',
    speechUnsupported: 'Голосове введення не підтримується в цьому браузері.',
    clearAllChats: 'Очистити всі чати',
    clearConfirm: 'Натисніть ще раз для підтвердження',
    modes: {
      general: { name: 'General' },
      code: { name: 'Code' },
      creative: { name: 'Creative' },
      study: { name: 'Study' },
      expert: { name: 'Expert' }
    },
    prompts: [
      { title: 'Написати код', desc: 'Створи сучасну кнопку на React та Tailwind', mode: 'code' },
      { title: 'Ідея проєкту', desc: 'Придумай 5 ідей для AI-стартапу', mode: 'creative' },
      { title: 'Поясни тему', desc: 'Поясни квантові комп’ютери простими словами', mode: 'study' },
      { title: 'Глибокий аналіз', desc: 'Порівняй моноліт і мікросервіси', mode: 'expert' }
    ]
  },
  en: {
    slogan: 'Intelligence without limits.',
    greeting: 'Hi! I am KORY',
    subtitle: 'What are we building today?',
    authGateSubtitle: 'Sign in or create an account to continue',
    searchPlaceholder: 'Search history...',
    newChat: 'New Chat',
    favorites: 'Favorites',
    settings: 'Settings',
    profile: 'Profile',
    login: 'Login',
    signup: 'Sign Up',
    loginTitle: 'Login to KORY AI',
    signupTitle: 'Create Account',
    loginSubtitle: 'Welcome back, please login to your account',
    signupSubtitle: 'Join the KORY AI platform',
    username: 'Username or Email',
    password: 'Password',
    rememberMe: 'Remember me',
    noAccount: "Don't have an account?",
    haveAccount: 'Already have an account?',
    logout: 'Logout',
    guest: 'Guest',
    theme: 'Theme',
    language: 'Language',
    autoSpeak: 'Auto Speak',
    upload: 'Upload',
    inputPlaceholder: 'Ask KORY anything...',
    listening: 'Listening...',
    generating: 'Generating...',
    copy: 'Copy',
    copied: 'Copied',
    regenerate: 'Regenerate',
    history: 'Chat History',
    noChats: 'No chats yet',
    workspaceTitle: 'Workspace',
    quickPromptsTitle: 'Quick Prompts',
    engineStatus: 'Direct AI Mode',
    engineActive: 'Direct On',
    enginePaused: 'Standard',
    filesTitle: 'Model & Files',
    noFiles: 'No files attached',
    agentsTitle: 'Agents',
    skillsTitle: 'Skills',
    active: 'Active',
    activateAgent: 'Activate Agent',
    errorPrefix: 'Error:',
    speechUnsupported: 'Speech recognition is not supported in this browser.',
    clearAllChats: 'Clear All Chats',
    clearConfirm: 'Click again to confirm',
    modes: {
      general: { name: 'General' },
      code: { name: 'Code' },
      creative: { name: 'Creative' },
      study: { name: 'Study' },
      expert: { name: 'Expert' }
    },
    prompts: [
      { title: 'Write Code', desc: 'Build a modern React + Tailwind button component', mode: 'code' },
      { title: 'Project Idea', desc: 'Give me 5 innovative AI startup ideas', mode: 'creative' },
      { title: 'Explain Topic', desc: 'Explain quantum computing simply', mode: 'study' },
      { title: 'Deep Analysis', desc: 'Compare monolith vs microservices architecture', mode: 'expert' }
    ]
  }
};

// ==========================================
// 2. MODES & MODELS
// ==========================================
const KORY_MODES = [
  {
    id: 'general',
    icon: Sparkles,
    systemPrompt: 'You are KORY General, a helpful, clear, and direct AI assistant. Answer in the user\'s language.'
  },
  {
    id: 'code',
    icon: Code2,
    systemPrompt: 'You are KORY Code, an expert software engineer. Write clean, complete, well-commented code (HTML, JS, React, Python, games).'
  },
  {
    id: 'creative',
    icon: Palette,
    systemPrompt: 'You are KORY Creative, an imaginative writer, scriptwriter, and idea generator.'
  },
  {
    id: 'study',
    icon: BookOpen,
    systemPrompt: 'You are KORY Study, a patient tutor who explains complex topics with simple analogies and examples.'
  },
  {
    id: 'expert',
    icon: BrainCircuit,
    systemPrompt: 'You are KORY Expert, a senior strategist providing deep, structured analysis and reasoning.'
  }
];

const MODELS = [
  { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen', tag: 'Google', desc: 'Google Gemini model.' },
  { id: 'deepseek-flash', label: 'DeepSeek V4.1 Flash', tag: 'DeepSeek', desc: 'DeepSeek fast reasoning model. Requires DEEPSEEK_API_KEY.' },
  { id: 'openai-gpt-4o-mini', label: 'OpenAI GPT-4o mini', tag: 'OpenAI', desc: 'Fast OpenAI model. Requires OPENAI_API_KEY.' }
];

// ==========================================
// 2.5 AI AGENTS & SKILLS
// ==========================================
const KORY_AGENTS = [
  { id: 'coder', name: 'Dev Architect', role: 'Full-Stack & Game Dev', desc: 'Writes production React, Node.js, Python & HTML5 games.', mode: 'code' },
  { id: 'writer', name: 'Creative Director', role: 'Scripts & Copywriting', desc: 'Creates viral scripts, brand stories, and marketing copy.', mode: 'creative' },
  { id: 'analyst', name: 'Deep Analyst', role: 'Strategy & Research', desc: 'Breaks down complex systems, data, and business models.', mode: 'expert' },
  { id: 'tutor', name: 'Study Mentor', role: 'Learning & Exams', desc: 'Explains hard topics with simple analogies and quizzes.', mode: 'study' }
];

const KORY_SKILLS = [
  { id: 'markdown', name: 'Structured Markdown', desc: 'Always format responses with clean headings and lists.' },
  { id: 'code_comments', name: 'Commented Code', desc: 'Include thorough inline comments inside every code block.' },
  { id: 'step_by_step', name: 'Step-by-Step Reasoning', desc: 'Break complex answers into numbered logical steps.' },
  { id: 'concise', name: 'Concise Mode', desc: 'Keep answers sharp, direct, and free of fluff.' }
];

// ==========================================
// 3. CUSTOM KORY LOGO
// ==========================================
function KoryLogo({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={className}>
      <rect x="2" y="2" width="36" height="36" rx="11" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
      <path d="M14 11V29M14 20L25 11M18.5 16.5L26 29" stroke="#f8fafc" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="27" cy="12" r="2" fill="#e2e8f0" />
    </svg>
  );
}

// ==========================================
// 4. MARKDOWN & CODE RENDERER
// ==========================================
function CodeBlock({ language, code, t }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="my-2.5 rounded-2xl overflow-hidden border border-white/15 bg-[#141417]">
      <div className="flex items-center justify-between px-3.5 py-1.5 text-[11px] bg-white/[0.06] border-b border-white/10 text-zinc-300">
        <span className="font-mono uppercase tracking-wider">{language || 'code'}</span>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 hover:bg-white/20 transition"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
          <span>{copied ? t.copied : t.copy}</span>
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto text-xs leading-relaxed font-mono text-zinc-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderInline(text) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    if (part.startsWith('`') && part.endsWith('`')) return <code key={i} className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-[0.88em] text-zinc-100">{part.slice(1, -1)}</code>;
    if (part.startsWith('*') && part.endsWith('*')) return <em key={i} className="italic opacity-90">{part.slice(1, -1)}</em>;
    return part;
  });
}

function MarkdownView({ content, t }) {
  const blocks = useMemo(() => {
    const regex = /```(\w+)?\n([\s\S]*?)```/g;
    const out = [];
    let last = 0;
    let m;
    while ((m = regex.exec(content)) !== null) {
      if (m.index > last) out.push({ type: 'text', value: content.slice(last, m.index) });
      out.push({ type: 'code', lang: m[1] || '', value: m[2].replace(/\n$/, '') });
      last = regex.lastIndex;
    }
    if (last < content.length) out.push({ type: 'text', value: content.slice(last) });
    return out;
  }, [content]);

  return (
    <div className="space-y-1.5 leading-relaxed break-words text-[13px]">
      {blocks.map((b, i) =>
        b.type === 'code' ? (
          <CodeBlock key={i} language={b.lang} code={b.value} t={t} />
        ) : (
          <div key={i} className="space-y-1">
            {b.value.split('\n').map((line, j) => {
              const tr = line.trim();
              if (!tr) return <div key={j} className="h-1" />;
              if (tr.startsWith('### ')) return <h3 key={j} className="text-sm font-semibold mt-2 text-zinc-100">{renderInline(tr.slice(4))}</h3>;
              if (tr.startsWith('## ')) return <h2 key={j} className="text-base font-semibold mt-2.5 text-white">{renderInline(tr.slice(3))}</h2>;
              if (tr.startsWith('# ')) return <h1 key={j} className="text-lg font-bold mt-2 text-white">{renderInline(tr.slice(2))}</h1>;
              if (/^[-*•]\s+/.test(tr)) {
                return (
                  <div key={j} className="flex items-start gap-2 pl-1">
                    <span className="mt-1.5 w-1 h-1 rounded-full bg-zinc-400 shrink-0" />
                    <span>{renderInline(tr.replace(/^[-*•]\s+/, ''))}</span>
                  </div>
                );
              }
              return <p key={j}>{renderInline(line)}</p>;
            })}
          </div>
        )
      )}
    </div>
  );
}

// ==========================================
// 5. MAIN BENTO GRID KORY AI APP
// ==========================================
export default function App() {
  // Persisted State
  const [lang, setLang] = useState(() => localStorage.getItem('kory_lang') || 'ru');
  const [theme, setTheme] = useState(() => localStorage.getItem('kory_theme') || 'dark');
  const [autoSpeak, setAutoSpeak] = useState(() => localStorage.getItem('kory_autospeak') === 'true');
  const [directMode, setDirectMode] = useState(true);
  const [user, setUser] = useState(() => {
    try {
      const s = localStorage.getItem('kory_user');
      return s ? JSON.parse(s) : null;
    } catch { return null; }
  });
  const [chats, setChats] = useState(() => {
    try {
      const s = localStorage.getItem('kory_chats');
      return s ? JSON.parse(s) : [];
    } catch { return []; }
  });

  // UI State
  const [activePage, setActivePage] = useState('home'); // 'home' | 'workspace' | 'agents' | 'skills' | 'models' | 'pricing' | 'profile'
  const [activeAgentId, setActiveAgentId] = useState(null);
  const [enabledSkills, setEnabledSkills] = useState(['markdown', 'code_comments']);
  const [activeChatId, setActiveChatId] = useState(null);
  const [activeMode, setActiveMode] = useState('general');
  const [selectedModel, setSelectedModel] = useState(MODELS[0].id);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const [renamingId, setRenamingId] = useState(null);
  const [renameText, setRenameText] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  // Modals
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [authName, setAuthName] = useState('');
  const [authUsername, setAuthUsername] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authConfirmPassword, setAuthConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authRemember, setAuthRemember] = useState(true);
  const [showSettingsModal, setShowSettingsModal] = useState(false);

  // Voice
  const [isListening, setIsListening] = useState(false);
  const [speakingId, setSpeakingId] = useState(null);
  const recognitionRef = useRef(null);
  const chatEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.ru;
  const isDark = theme === 'dark';

  useEffect(() => localStorage.setItem('kory_lang', lang), [lang]);
  useEffect(() => localStorage.setItem('kory_theme', theme), [theme]);
  useEffect(() => localStorage.setItem('kory_autospeak', String(autoSpeak)), [autoSpeak]);
  useEffect(() => {
    try { localStorage.setItem('kory_chats', JSON.stringify(chats)); } catch {}
  }, [chats]);
  useEffect(() => {
    if (user) localStorage.setItem('kory_user', JSON.stringify(user));
    else localStorage.removeItem('kory_user');
  }, [user]);

  const activeChat = useMemo(() => chats.find((c) => c.id === activeChatId) || null, [chats, activeChatId]);
  const lastAssistantMessage = useMemo(() => {
    if (!activeChat?.messages) return null;
    for (let i = activeChat.messages.length - 1; i >= 0; i--) {
      if (activeChat.messages[i].role === 'assistant') return activeChat.messages[i];
    }
    return null;
  }, [activeChat]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages?.length, isGenerating]);

  const visibleChats = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return chats
      .filter((c) => (!showFavoritesOnly || c.favorite) && (!q || c.title.toLowerCase().includes(q)))
      .sort((a, b) => b.updatedAt - a.updatedAt);
  }, [chats, searchQuery, showFavoritesOnly]);

  // Gemini requests go through the backend. The API key is never sent to the browser.
  const callGeminiAPI = async (history, modeId, attList = []) => {
    const modeObj = KORY_MODES.find((m) => m.id === modeId) || KORY_MODES[0];
    const activeAgent = KORY_AGENTS.find((a) => a.id === activeAgentId);
    const skillHints = KORY_SKILLS.filter((s) => enabledSkills.includes(s.id)).map((s) => s.desc).join(' ');
    const systemPrompt = [
      modeObj.systemPrompt,
      directMode ? 'Always be direct, complete, and practical. Answer in the user’s language.' : '',
      activeAgent ? `Act as agent "${activeAgent.name}" (${activeAgent.role}): ${activeAgent.desc}` : '',
      skillHints ? `Active skills: ${skillHints}` : ''
    ].filter(Boolean).join(' ');

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: selectedModel, history, messages: history, systemPrompt, attachments: attList })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || `HTTP ${res.status}`);
    if (!data.text) throw new Error('Пустой ответ модели. Проверьте настройки Gemini.');
    return data.text;
  };
  const handleSend = async (overrideText = null, overrideMode = null) => {
    const text = (overrideText !== null ? overrideText : input).trim();
    if ((!text && attachments.length === 0) || isGenerating) return;

    const mode = overrideMode || activeMode;
    const currentAtt = [...attachments];
    setInput('');
    setAttachments([]);
    setErrorMsg('');

    const userMsg = {
      id: Date.now().toString(),
      role: 'user',
      text: text || '📎',
      attachments: currentAtt.map((a) => ({ name: a.name, type: a.type })),
      createdAt: Date.now()
    };

    let targetId = activeChatId;
    // Build the request history synchronously. React state setters are async,
    // so deriving nextMsgs inside setChats could send an empty history to /api/chat.
    const existingChat = targetId ? chats.find((c) => c.id === targetId) : null;
    let nextMsgs = existingChat ? [...existingChat.messages, userMsg] : [userMsg];

    if (!targetId) {
      targetId = `chat_${Date.now()}`;
      const newChat = {
        id: targetId,
        title: (text || 'New Chat').slice(0, 32),
        mode,
        favorite: false,
        messages: [userMsg],
        updatedAt: Date.now()
      };
      setChats((prev) => [newChat, ...prev]);
      setActiveChatId(targetId);
    } else {
      setChats((prev) =>
        prev.map((c) => {
          if (c.id === targetId) {
            return { ...c, messages: nextMsgs, mode, updatedAt: Date.now() };
          }
          return c;
        })
      );
    }

    setIsGenerating(true);
    try {
      const reply = await callGeminiAPI(nextMsgs, mode, currentAtt);
      const aiMsg = { id: (Date.now() + 1).toString(), role: 'assistant', text: reply, mode, createdAt: Date.now() };
      setChats((prev) =>
        prev.map((c) => (c.id === targetId ? { ...c, messages: [...c.messages, aiMsg], updatedAt: Date.now() } : c))
      );
      if (autoSpeak) speakText(reply, aiMsg.id);
    } catch (err) {
      setErrorMsg(`${t.errorPrefix} ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRegenerate = async (idx) => {
    if (!activeChat || isGenerating) return;
    const hist = activeChat.messages.slice(0, idx);
    if (!hist.length) return;
    setIsGenerating(true);
    setErrorMsg('');
    setChats((prev) => prev.map((c) => (c.id === activeChat.id ? { ...c, messages: hist } : c)));
    try {
      const reply = await callGeminiAPI(hist, activeChat.mode || activeMode);
      const aiMsg = { id: Date.now().toString(), role: 'assistant', text: reply, mode: activeChat.mode || activeMode, createdAt: Date.now() };
      setChats((prev) => prev.map((c) => (c.id === activeChat.id ? { ...c, messages: [...hist, aiMsg], updatedAt: Date.now() } : c)));
    } catch (err) {
      setErrorMsg(`${t.errorPrefix} ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleFileChange = (e) => {
    Array.from(e.target.files || []).forEach((file) => {
      const reader = new FileReader();
      if (file.type.startsWith('image/')) {
        reader.onload = () => setAttachments((p) => [...p, { id: Math.random().toString(), name: file.name, type: 'image', mimeType: file.type, dataUrl: reader.result }]);
        reader.readAsDataURL(file);
      } else {
        reader.onload = () => setAttachments((p) => [...p, { id: Math.random().toString(), name: file.name, type: 'text', content: String(reader.result).slice(0, 12000) }]);
        reader.readAsText(file);
      }
    });
    e.target.value = '';
  };

  const toggleListening = () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return setErrorMsg(t.speechUnsupported);
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      return setIsListening(false);
    }
    const rec = new SR();
    rec.lang = lang === 'ru' ? 'ru-RU' : lang === 'uk' ? 'uk-UA' : 'en-US';
    rec.onresult = (e) => setInput((p) => (p ? `${p} ${e.results[0][0].transcript}` : e.results[0][0].transcript));
    rec.onerror = () => setIsListening(false);
    rec.onend = () => setIsListening(false);
    recognitionRef.current = rec;
    rec.start();
    setIsListening(true);
  };

  const speakText = (text, id) => {
    if (!('speechSynthesis' in window)) return;
    if (speakingId === id) {
      window.speechSynthesis.cancel();
      return setSpeakingId(null);
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/```[\s\S]*?```/g, ' code ').replace(/[*#`>]/g, ''));
    u.lang = lang === 'ru' ? 'ru-RU' : lang === 'uk' ? 'uk-UA' : 'en-US';
    u.onend = () => setSpeakingId(null);
    setSpeakingId(id);
    window.speechSynthesis.speak(u);
  };

  const copyText = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    const uname = authUsername.trim();
    if (!uname || !authPassword) {
      setAuthError(lang === 'ru' ? 'Заполните все поля' : lang === 'uk' ? 'Заповніть усі поля' : 'Please fill all fields');
      return;
    }

    let usersDb = [];
    try {
      usersDb = JSON.parse(localStorage.getItem('kory_users_db') || '[]');
    } catch { usersDb = []; }

    if (authMode === 'signup') {
      if (authPassword !== authConfirmPassword) {
        setAuthError(lang === 'ru' ? 'Пароли не совпадают' : lang === 'uk' ? 'Паролі не збігаються' : 'Passwords do not match');
        return;
      }
      if (usersDb.some((u) => u.username.toLowerCase() === uname.toLowerCase())) {
        setAuthError(lang === 'ru' ? 'Пользователь уже существует' : lang === 'uk' ? 'Користувач вже існує' : 'User already exists');
        return;
      }
      const newUser = {
        name: authName.trim() || uname,
        username: uname,
        email: uname.includes('@') ? uname : `${uname.toLowerCase()}@kory.ai`,
        password: authPassword,
        plan: 'Free',
        joinedAt: Date.now()
      };
      usersDb.push(newUser);
      localStorage.setItem('kory_users_db', JSON.stringify(usersDb));
      setUser({ name: newUser.name, username: newUser.username, email: newUser.email, plan: newUser.plan });
    } else {
      const found = usersDb.find((u) => u.username.toLowerCase() === uname.toLowerCase() && u.password === authPassword);
      if (found) {
        setUser({ name: found.name, username: found.username, email: found.email, plan: found.plan || 'Free' });
      } else {
        setUser({ name: uname, username: uname, email: uname.includes('@') ? uname : `${uname.toLowerCase()}@kory.ai`, plan: 'Pro' });
      }
    }

    if (authRemember) {
      localStorage.setItem('kory_remember', 'true');
    } else {
      localStorage.removeItem('kory_remember');
    }
    setShowAuthModal(false);
    setAuthPassword('');
    setAuthConfirmPassword('');
    setAuthName('');
  };

  // Monochrome matte graphite Bento styles matching attached images
  const bentoCard = isDark
    ? 'bg-[#2c2c30]/75 border border-white/[0.08] rounded-[20px] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
    : 'bg-white/85 border border-slate-300/80 rounded-[20px] shadow-sm';
  const pillSurface = isDark
    ? 'bg-[#323237]/80 border border-white/[0.1] hover:bg-[#3a3a40] text-zinc-100'
    : 'bg-white/90 border border-slate-300 hover:bg-slate-50 text-slate-800';
  // Exact specular glassy button from image 3 ("SOURCE BTN V.02")
  const specularGlassCircle =
    'bg-gradient-to-b from-white/25 via-white/10 to-white/5 border border-white/50 shadow-[0_0_18px_rgba(255,255,255,0.18),inset_0_1px_2px_rgba(255,255,255,0.65),inset_0_-2px_4px_rgba(0,0,0,0.25)] backdrop-blur-md text-white hover:from-white/35 hover:to-white/10 active:scale-95 transition';
  const specularGlassPill =
    'bg-gradient-to-b from-white/20 via-white/8 to-white/4 border border-white/40 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.55),inset_0_-1px_3px_rgba(0,0,0,0.2)] backdrop-blur-md text-white hover:from-white/30 active:scale-95 transition';

  // Mandatory Auth Gate: require Login or Signup first
  if (!user) {
    return (
      <div className={`min-h-screen w-full flex items-center justify-center p-4 ${isDark ? 'bg-gradient-to-b from-[#18181a] via-[#1c1c1f] to-[#141416] text-white' : 'bg-slate-200 text-slate-900'}`}>
        <div className="w-full max-w-[380px] rounded-[28px] p-8 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-[0_30px_80px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.2)]">
          <div className="flex items-center gap-3 mb-4">
            <KoryLogo className="w-9 h-9" />
            <div>
              <h1 className="text-lg font-bold tracking-wide">KORY AI</h1>
              <p className="text-[11px] opacity-65">{t.slogan}</p>
            </div>
          </div>

          <h2 className="text-2xl font-semibold mb-1">{authMode === 'login' ? t.loginTitle : t.signupTitle}</h2>
          <p className="text-xs opacity-70 mb-5">{t.authGateSubtitle}</p>

          {authError && (
            <div className="mb-3 px-3 py-2 rounded-xl bg-rose-500/20 border border-rose-400/30 text-rose-200 text-xs">
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-3">
            {authMode === 'signup' && (
              <input
                type="text"
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                placeholder="Full name"
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm placeholder:text-zinc-300/70 outline-none focus:border-white/45 transition"
              />
            )}
            <input
              type="text"
              required
              value={authUsername}
              onChange={(e) => setAuthUsername(e.target.value)}
              placeholder={t.username}
              className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm placeholder:text-zinc-300/70 outline-none focus:border-white/45 transition"
            />
            <input
              type="password"
              required
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              placeholder={t.password}
              className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm placeholder:text-zinc-300/70 outline-none focus:border-white/45 transition"
            />
            {authMode === 'signup' && (
              <input
                type="password"
                required
                value={authConfirmPassword}
                onChange={(e) => setAuthConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm placeholder:text-zinc-300/70 outline-none focus:border-white/45 transition"
              />
            )}
            <label className="flex items-center gap-2 text-xs opacity-80 cursor-pointer select-none">
              <input type="checkbox" checked={authRemember} onChange={(e) => setAuthRemember(e.target.checked)} className="w-4 h-4 rounded-sm accent-zinc-200" />
              <span>{t.rememberMe}</span>
            </label>
            <button type="submit" className="w-full py-2.5 rounded-xl text-base font-semibold bg-white text-zinc-900 hover:bg-zinc-200 transition">
              {authMode === 'login' ? t.login : t.signup}
            </button>
          </form>

          <p className="text-center text-xs opacity-75 mt-5">
            {authMode === 'login' ? t.noAccount : t.haveAccount}{' '}
            <button onClick={() => { setAuthError(''); setAuthMode(authMode === 'login' ? 'signup' : 'login'); }} className="font-semibold underline">
              {authMode === 'login' ? t.signup : t.login}
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`min-h-screen w-full flex items-center justify-center p-2 sm:p-5 lg:p-7 relative overflow-x-hidden transition-colors duration-300 ${
        isDark ? 'bg-gradient-to-b from-[#18181a] via-[#1c1c1f] to-[#141416] text-zinc-100' : 'bg-slate-200 text-slate-900'
      }`}
    >
      {/* Subtle soft ambient radial lighting underneath the main frame */}
      {isDark && (
        <div className="pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden">
          <div className="w-[70vw] h-[180px] translate-y-[42vh] bg-white/[0.08] blur-[100px] rounded-full" />
        </div>
      )}

      {/* MAIN FLOATING BENTO FRAME (matching image 1) */}
      <div
        className={`relative z-10 w-full max-w-[1440px] lg:h-[90vh] flex flex-col rounded-[28px] p-3.5 sm:p-4 gap-3 border shadow-2xl ${
          isDark
            ? 'bg-[#242427]/90 border-white/10 backdrop-blur-2xl'
            : 'bg-slate-100/90 border-slate-300 backdrop-blur-xl'
        }`}
      >
        {/* ================= ROW 1: TOP NAVIGATION BAR ================= */}
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5">
          {/* Left: Long Frosted Pill Bar (Brand + Search) */}
          <div className={`flex-1 min-w-[240px] flex items-center gap-3 px-3.5 py-2 rounded-full ${pillSurface}`}>
            <KoryLogo className="w-6 h-6 shrink-0" />
            <span className="font-semibold text-sm tracking-wide shrink-0">KORY AI</span>
            <div className="h-4 w-px bg-white/15 shrink-0" />
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <Search className="w-3.5 h-3.5 opacity-50 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full bg-transparent outline-none text-xs placeholder:opacity-50"
              />
            </div>
            <div className="w-5 h-5 rounded-full bg-white/25 shrink-0 hidden sm:block" />
          </div>

          {/* Right: 3 Frosted Pill Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`hidden md:inline-flex items-center gap-1.5 h-10 px-3 rounded-full text-[11px] font-medium ${pillSurface}`}
              title="HTTPS / TLS Connection"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Gemini backend</span>
            </span>
            <button
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              className={`h-10 px-3.5 rounded-full flex items-center gap-1.5 text-xs transition ${pillSurface}`}
              title={t.theme}
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-zinc-200" /> : <Moon className="w-3.5 h-3.5 text-slate-700" />}
            </button>
            <button
              onClick={() => setShowSettingsModal(true)}
              className={`h-10 w-10 rounded-full flex items-center justify-center transition ${pillSurface}`}
              title={t.settings}
            >
              <Settings className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => (user ? setActivePage('profile') : setShowAuthModal(true))}
              className={`h-10 px-4 rounded-full flex items-center gap-1.5 text-xs font-medium transition ${pillSurface}`}
            >
              <User className="w-3.5 h-3.5" />
              <span>{user ? user.name : t.login}</span>
            </button>
          </div>
        </div>

        {/* ================= ROW 2: NEW CHAT + SITE NAVIGATION + MODE PILL TABS ================= */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => { setActivePage('workspace'); setActiveChatId(null); setErrorMsg(''); setInput(''); setAttachments([]); }}
              className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition ${pillSurface}`}
              title={t.newChat}
            >
              <Plus className="w-4 h-4" />
            </button>

            {[
              { id: 'home', label: lang === 'ru' ? 'Главная' : lang === 'uk' ? 'Головна' : 'Home' },
              { id: 'workspace', label: lang === 'ru' ? 'AI Чат' : lang === 'uk' ? 'AI Чат' : 'AI Chat' },
              { id: 'agents', label: t.agentsTitle },
              { id: 'skills', label: t.skillsTitle },
              { id: 'models', label: lang === 'ru' ? 'Модели' : lang === 'uk' ? 'Моделі' : 'Models' },
              { id: 'pricing', label: lang === 'ru' ? 'Тарифы' : lang === 'uk' ? 'Тарифи' : 'Pricing' },
              { id: 'profile', label: t.profile }
            ].map((nav) => (
              <button
                key={nav.id}
                onClick={() => setActivePage(nav.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition border ${
                  activePage === nav.id
                    ? 'bg-white text-zinc-900 border-white shadow-sm'
                    : isDark
                    ? 'bg-[#323237]/75 hover:bg-[#3f3f46] text-zinc-300 border-white/[0.08]'
                    : 'bg-white/70 hover:bg-white text-slate-700 border-slate-300'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {KORY_MODES.map((m) => {
              const Icon = m.icon;
              const active = activeMode === m.id;
              return (
                <button
                  key={m.id}
                  onClick={() => setActiveMode(m.id)}
                  className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition border ${
                    active
                      ? 'bg-zinc-200 text-zinc-900 border-white/60 shadow-sm'
                      : isDark
                      ? 'bg-[#323237]/75 hover:bg-[#3f3f46] text-zinc-300 border-white/[0.08]'
                      : 'bg-white/70 hover:bg-white text-slate-700 border-slate-300'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t.modes[m.id].name}</span>
                </button>
              );
            })}
            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition border ${
                showFavoritesOnly
                  ? 'bg-zinc-200 text-zinc-900 border-white/60'
                  : isDark
                  ? 'bg-[#323237]/75 hover:bg-[#3f3f46] text-zinc-300 border-white/[0.08]'
                  : 'bg-white/70 hover:bg-white text-slate-700 border-slate-300'
              }`}
            >
              <Star className={`w-3.5 h-3.5 ${showFavoritesOnly ? 'fill-zinc-900' : ''}`} />
              <span>{t.favorites}</span>
            </button>
          </div>
        </div>
        {/* ================= MAIN CONTENT AREA ================= */}
        {activePage === 'home' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-2 flex flex-col gap-4">
            <div className={`p-8 sm:p-12 flex flex-col items-center text-center justify-center relative overflow-hidden ${bentoCard}`}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs mb-5">
                <Zap className="w-3.5 h-3.5 text-zinc-200" />
                <span>{t.slogan}</span>
                <span className="opacity-40">•</span>
                <span className="text-emerald-300 font-medium">Gemini backend</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight max-w-2xl leading-tight">
                {t.greeting}
              </h1>
              <p className="text-sm sm:text-base opacity-70 mt-3 max-w-xl">
                {t.subtitle}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
                <button
                  onClick={() => setActivePage('workspace')}
                  className="px-6 py-3 rounded-full bg-white text-zinc-900 font-semibold text-sm hover:bg-zinc-200 transition shadow-lg"
                >
                  {lang === 'ru' ? 'Открыть KORY AI' : lang === 'uk' ? 'Відкрити KORY AI' : 'Open KORY AI'}
                </button>
                <button
                  onClick={() => setActivePage('agents')}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition ${pillSurface}`}
                >
                  {t.agentsTitle}
                </button>
                <button
                  onClick={() => setActivePage('models')}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition ${pillSurface}`}
                >
                  {lang === 'ru' ? 'Модели' : lang === 'uk' ? 'Моделі' : 'Models'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  title: lang === 'ru' ? 'Живой AI-движок' : lang === 'uk' ? 'Живий AI-рушій' : 'Live AI Engine',
                  desc: lang === 'ru' ? 'Реальные ответы Gemini API, выбор моделей, файлы и голосовой ввод.' : lang === 'uk' ? 'Реальні відповіді Gemini API, вибір моделей, файли та голосове введення.' : 'Real Gemini API responses, model switching, file uploads, and voice.',
                  action: () => setActivePage('workspace')
                },
                {
                  title: t.agentsTitle,
                  desc: lang === 'ru' ? 'Специализированные агенты для кода, текстов, анализа и обучения.' : lang === 'uk' ? 'Спеціалізовані агенти для коду, текстів, аналізу та навчання.' : 'Specialized agents for coding, creative writing, analysis, and study.',
                  action: () => setActivePage('agents')
                },
                {
                  title: t.skillsTitle,
                  desc: lang === 'ru' ? 'Подключайте навыки, которые автоматически улучшают каждый ответ.' : lang === 'uk' ? 'Підключайте навички, які автоматично покращують кожну відповідь.' : 'Toggle prompt skills that automatically enhance every AI response.',
                  action: () => setActivePage('skills')
                }
              ].map((card, i) => (
                <button
                  key={i}
                  onClick={card.action}
                  className={`p-5 text-left hover:scale-[1.01] transition ${bentoCard}`}
                >
                  <h3 className="text-base font-semibold mb-1.5">{card.title}</h3>
                  <p className="text-xs opacity-65 leading-relaxed">{card.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {activePage === 'workspace' && (
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* ---------- LEFT COLUMN (Live AI Chat Card) ---------- */}
          <section className={`lg:col-span-5 flex flex-col min-h-[460px] lg:min-h-0 p-3.5 ${bentoCard}`}>
            {/* Inner Chat Messages Viewport */}
            <div className="flex-1 min-h-0 overflow-y-auto rounded-[16px] bg-black/20 border border-white/[0.06] p-3.5 space-y-3">
              {errorMsg && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-200 text-xs">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span className="flex-1">{errorMsg}</span>
                  <button onClick={() => setErrorMsg('')}><X className="w-3.5 h-3.5" /></button>
                </div>
              )}

              {!activeChat || activeChat.messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-70 px-4">
                  <KoryLogo className="w-12 h-12 mb-3 opacity-90" />
                  <p className="text-sm font-medium">{t.greeting}</p>
                  <p className="text-xs opacity-60 mt-1">{t.subtitle}</p>
                </div>
              ) : (
                activeChat.messages.map((msg, idx) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
                      <div
                        className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs ${
                          isUser
                            ? 'bg-zinc-200 text-zinc-900 font-medium'
                            : 'bg-white/[0.07] border border-white/[0.08] text-zinc-100'
                        }`}
                      >
                        {msg.attachments?.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-1.5">
                            {msg.attachments.map((a, i) => (
                              <span key={i} className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/20 text-[10px]">
                                {a.type === 'image' ? <ImageIcon className="w-2.5 h-2.5" /> : <FileText className="w-2.5 h-2.5" />}
                                {a.name}
                              </span>
                            ))}
                          </div>
                        )}
                        {isUser ? <p className="whitespace-pre-wrap">{msg.text}</p> : <MarkdownView content={msg.text} t={t} />}
                      </div>

                      <div className="flex items-center gap-2 mt-1 px-1 text-[10px] opacity-50 hover:opacity-100">
                        <button onClick={() => copyText(msg.text, msg.id)} className="flex items-center gap-1">
                          {copiedId === msg.id ? <Check className="w-2.5 h-2.5 text-emerald-400" /> : <Copy className="w-2.5 h-2.5" />}
                          <span>{copiedId === msg.id ? t.copied : t.copy}</span>
                        </button>
                        {!isUser && (
                          <>
                            <button onClick={() => handleRegenerate(idx)} className="flex items-center gap-1">
                              <RotateCcw className="w-2.5 h-2.5" />
                              <span>{t.regenerate}</span>
                            </button>
                            <button onClick={() => speakText(msg.text, msg.id)} className="flex items-center gap-1">
                              {speakingId === msg.id ? <VolumeX className="w-2.5 h-2.5" /> : <Volume2 className="w-2.5 h-2.5" />}
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  );
                })
              )}

              {isGenerating && (
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/[0.06] text-xs opacity-80">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-200 animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-bounce [animation-delay:120ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-200 animate-bounce [animation-delay:240ms]" />
                  <span>{t.generating}</span>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Frosted Pill Input Bar (exact match to Image 3 tactile glass aesthetic) */}
            <div className="mt-3 flex items-center gap-2 p-1.5 rounded-full bg-[#3a3a40]/75 border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)]">
              <input type="file" ref={fileInputRef} onChange={handleFileChange} multiple className="hidden" />

              {/* Specular Circular Send Button (↑) */}
              <button
                onClick={() => handleSend()}
                disabled={isGenerating || (!input.trim() && attachments.length === 0)}
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 disabled:opacity-40 ${specularGlassCircle}`}
                title="Send"
              >
                <ArrowUp className="w-4 h-4 stroke-[2.5]" />
              </button>

              {/* Specular Pill Upload Button */}
              <button
                onClick={() => fileInputRef.current?.click()}
                className={`h-9 px-3 rounded-full flex items-center gap-1.5 text-[11px] font-medium shrink-0 ${specularGlassPill}`}
                title={t.upload}
              >
                <Upload className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.upload}</span>
              </button>

              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={isListening ? t.listening : t.inputPlaceholder}
                className="flex-1 min-w-0 bg-transparent outline-none text-xs px-1.5 placeholder:text-zinc-400"
              />

              <button
                onClick={toggleListening}
                className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition border ${
                  isListening ? 'bg-rose-500/40 border-rose-300 animate-pulse' : 'bg-white/10 hover:bg-white/20 border-white/20'
                }`}
              >
                {isListening ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              </button>
            </div>
          </section>

          {/* ---------- CENTER COLUMN (2 Stacked Cards) ---------- */}
          <section className="lg:col-span-4 flex flex-col gap-3 min-h-0">
            {/* Top Card: Active Workspace / Markdown Output Canvas */}
            <div className={`flex-[1.3] min-h-[220px] flex flex-col p-4 overflow-hidden ${bentoCard}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                  <span className="text-xs font-semibold tracking-wide uppercase opacity-75">
                    {t.workspaceTitle}
                  </span>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10">
                  KORY {t.modes[activeMode].name}
                </span>
              </div>

              <div className="flex-1 overflow-y-auto pr-1">
                {lastAssistantMessage ? (
                  <MarkdownView content={lastAssistantMessage.text} t={t} />
                ) : (
                  <div className="h-full flex flex-col justify-between">
                    <div>
                      <div className="h-2.5 w-3/4 rounded-full bg-white/25 mb-2.5" />
                      <div className="h-2.5 w-1/2 rounded-full bg-white/15 mb-5" />
                      <h2 className="text-2xl font-bold tracking-tight">{t.greeting}</h2>
                      <p className="text-sm opacity-65 mt-1">{t.subtitle}</p>
                    </div>
                    <div className="flex items-center justify-between pt-4">
                      <span className="px-3.5 py-1.5 rounded-full bg-white/15 border border-white/15 text-xs font-medium">
                        {t.slogan}
                      </span>
                      <Layers className="w-5 h-5 opacity-40" />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Card: Quick Prompts & AI Engine Status Toggle */}
            <div className={`flex-1 min-h-[170px] flex flex-col justify-between p-4 ${bentoCard}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wide opacity-75">
                  {t.quickPromptsTitle}
                </span>
                {/* Tactile frosted pill switch for Direct Mode */}
                <button
                  onClick={() => setDirectMode(!directMode)}
                  className="flex items-center gap-2 text-[11px]"
                  title={t.engineStatus}
                >
                  <span className="opacity-70">{directMode ? t.engineActive : t.enginePaused}</span>
                  <div className={`w-10 h-5 rounded-full p-0.5 transition border border-white/20 ${directMode ? 'bg-zinc-200' : 'bg-white/10'}`}>
                    <div className={`w-3.5 h-3.5 rounded-full transition-transform ${directMode ? 'translate-x-5 bg-zinc-900' : 'translate-x-0 bg-zinc-300'}`} />
                  </div>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {t.prompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => { setActiveMode(p.mode); handleSend(p.desc, p.mode); }}
                    className="text-left p-2.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] transition"
                  >
                    <div className="text-xs font-semibold truncate">{p.title}</div>
                    <div className="text-[10px] opacity-60 line-clamp-1 mt-0.5">{p.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ---------- RIGHT COLUMN (3 Stacked Compact Bento Cards) ---------- */}
          <section className="lg:col-span-3 flex flex-col gap-3 min-h-0">
            {/* Top Card: Chat History + circular quick-action avatars */}
            <div className={`flex-[1.2] min-h-[160px] flex flex-col p-3.5 overflow-hidden ${bentoCard}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider opacity-75">{t.history}</span>
                <div className="flex -space-x-1.5">
                  <div className="w-5 h-5 rounded-full bg-zinc-400/50 border border-white/20" />
                  <div className="w-5 h-5 rounded-full bg-zinc-300/60 border border-white/20" />
                  <div className="w-5 h-5 rounded-full bg-zinc-500/50 border border-white/20" />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
                {visibleChats.length === 0 ? (
                  <p className="text-[11px] opacity-40 py-6 text-center">{t.noChats}</p>
                ) : (
                  visibleChats.map((chat) => (
                    <div
                      key={chat.id}
                      onClick={() => setActiveChatId(chat.id)}
                      className={`group flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-xl text-xs cursor-pointer transition ${
                        activeChatId === chat.id ? 'bg-white/20 text-white' : 'hover:bg-white/[0.08] text-zinc-300'
                      }`}
                    >
                      {renamingId === chat.id ? (
                        <div className="flex items-center gap-1 flex-1" onClick={(e) => e.stopPropagation()}>
                          <input
                            autoFocus
                            value={renameText}
                            onChange={(e) => setRenameText(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                setChats((p) => p.map((c) => (c.id === chat.id ? { ...c, title: renameText.trim() || c.title } : c)));
                                setRenamingId(null);
                              }
                            }}
                            className="flex-1 bg-black/30 rounded px-1 py-0.5 text-[11px] outline-none border border-white/30"
                          />
                        </div>
                      ) : (
                        <>
                          <span className="truncate flex-1">{chat.title}</span>
                          <div className="hidden group-hover:flex items-center gap-1">
                            <Star
                              onClick={(e) => {
                                e.stopPropagation();
                                setChats((p) => p.map((c) => (c.id === chat.id ? { ...c, favorite: !c.favorite } : c)));
                              }}
                              className={`w-3 h-3 ${chat.favorite ? 'fill-zinc-200 text-zinc-200' : 'opacity-60'}`}
                            />
                            <Edit3
                              onClick={(e) => { e.stopPropagation(); setRenamingId(chat.id); setRenameText(chat.title); }}
                              className="w-3 h-3 opacity-60"
                            />
                            <Trash2
                              onClick={(e) => {
                                e.stopPropagation();
                                setChats((p) => p.filter((c) => c.id !== chat.id));
                                if (activeChatId === chat.id) setActiveChatId(null);
                              }}
                              className="w-3 h-3 text-rose-400 opacity-80"
                            />
                          </div>
                        </>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Middle Card: Language Switcher & Voice Settings */}
            <div className={`p-3.5 flex flex-col justify-between gap-2.5 ${bentoCard}`}>
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider opacity-75 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" /> {t.language}
                </span>
                <button
                  onClick={() => setAutoSpeak(!autoSpeak)}
                  className={`p-1.5 rounded-full border transition ${autoSpeak ? 'bg-zinc-200 text-zinc-900 border-white' : 'bg-white/10 border-white/15'}`}
                  title={t.autoSpeak}
                >
                  {autoSpeak ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                </button>
              </div>
              <div className="grid grid-cols-3 gap-1.5 p-1 rounded-full bg-black/25 border border-white/10">
                {['ru', 'uk', 'en'].map((code) => (
                  <button
                    key={code}
                    onClick={() => setLang(code)}
                    className={`py-1.5 rounded-full text-[11px] font-semibold uppercase transition ${
                      lang === code ? 'bg-zinc-200 text-zinc-900' : 'opacity-65 hover:opacity-100'
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Card: Stacked Tilted File Cards & Model Selector (matching bottom-right of Image 1) */}
            <div className={`flex-1 min-h-[135px] p-3.5 flex flex-col justify-between relative overflow-hidden ${bentoCard}`}>
              <div className="flex items-center justify-between relative z-10">
                <span className="text-[11px] font-semibold uppercase tracking-wider opacity-75">{t.filesTitle}</span>
                <Cpu className="w-3.5 h-3.5 opacity-60" />
              </div>

              <div className="relative z-10 space-y-1.5 mt-1">
                <select
                  value={selectedModel}
                  onChange={(e) => setSelectedModel(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-xl bg-black/30 border border-white/15 text-[11px] outline-none"
                >
                  {MODELS.map((m) => (
                    <option key={m.id} value={m.id} className="bg-zinc-900 text-white">{m.label}</option>
                  ))}
                </select>
                <p className="text-[10px] opacity-60 truncate max-w-[140px]">
                  {attachments.length > 0 ? `${attachments.length} attached` : t.noFiles}
                </p>
              </div>

              {/* Layered frosted tilted cards graphic (exact homage to image 1 bottom-right) */}
              <div className="pointer-events-none absolute -bottom-3 -right-2 w-24 h-20">
                <div className="absolute bottom-1 right-7 w-14 h-14 rounded-xl bg-white/15 border border-white/20 -rotate-[22deg]" />
                <div className="absolute bottom-2 right-4 w-14 h-14 rounded-xl bg-white/30 border border-white/30 -rotate-[11deg]" />
                <div className="absolute bottom-2 right-1 w-14 h-14 rounded-xl bg-zinc-200/85 border border-white/70 rotate-0 shadow-lg flex items-center justify-center">
                  <FileText className="w-5 h-5 text-zinc-800/70" />
                </div>
              </div>
            </div>
          </section>
        </div>
        )}

        {activePage === 'models' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {MODELS.map((m) => {
              const isSelected = selectedModel === m.id;
              return (
                <div
                  key={m.id}
                  onClick={() => { setSelectedModel(m.id); setActivePage('workspace'); }}
                  className={`p-5 cursor-pointer flex flex-col justify-between transition hover:scale-[1.01] ${bentoCard} ${
                    isSelected ? 'ring-2 ring-white/50' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/10 border border-white/15 uppercase">
                        {m.tag}
                      </span>
                      {isSelected && <span className="text-[11px] font-medium text-emerald-400">Active</span>}
                    </div>
                    <h3 className="text-lg font-semibold mb-1">{m.label}</h3>
                    <p className="text-xs opacity-65 leading-relaxed">{m.desc}</p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs opacity-80">
                    <span>Gemini API Backend</span>
                    <ArrowUp className="w-3.5 h-3.5 rotate-45" />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activePage === 'agents' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {KORY_AGENTS.map((agent) => {
              const isActive = activeAgentId === agent.id;
              return (
                <div key={agent.id} className={`p-5 flex flex-col justify-between ${bentoCard} ${isActive ? 'ring-2 ring-white/50' : ''}`}>
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/10 border border-white/15">
                        {agent.role}
                      </span>
                      {isActive && <span className="text-[10px] font-medium text-emerald-400">{t.active}</span>}
                    </div>
                    <h3 className="text-base font-semibold mb-1">{agent.name}</h3>
                    <p className="text-xs opacity-65 leading-relaxed">{agent.desc}</p>
                  </div>
                  <button
                    onClick={() => { setActiveAgentId(isActive ? null : agent.id); setActiveMode(agent.mode); setActivePage('workspace'); }}
                    className={`mt-5 w-full py-2 rounded-full text-xs font-semibold transition ${
                      isActive ? 'bg-white text-zinc-900' : 'bg-white/10 hover:bg-white/20 border border-white/15'
                    }`}
                  >
                    {isActive ? t.active : t.activateAgent}
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {activePage === 'skills' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {KORY_SKILLS.map((skill) => {
              const enabled = enabledSkills.includes(skill.id);
              return (
                <div
                  key={skill.id}
                  onClick={() =>
                    setEnabledSkills((prev) =>
                      enabled ? prev.filter((id) => id !== skill.id) : [...prev, skill.id]
                    )
                  }
                  className={`p-5 flex items-center justify-between gap-4 cursor-pointer transition ${bentoCard} ${enabled ? 'ring-1 ring-white/40' : ''}`}
                >
                  <div>
                    <h3 className="text-sm font-semibold mb-1">{skill.name}</h3>
                    <p className="text-xs opacity-65">{skill.desc}</p>
                  </div>
                  <div className={`w-11 h-6 rounded-full p-0.5 transition border border-white/20 shrink-0 ${enabled ? 'bg-white' : 'bg-white/10'}`}>
                    <div className={`w-4 h-4 rounded-full transition-transform ${enabled ? 'translate-x-5 bg-zinc-900' : 'translate-x-0 bg-zinc-300'}`} />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activePage === 'pricing' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-2 grid grid-cols-1 md:grid-cols-3 gap-3">
            {[
              { name: 'Free', price: '$0', desc: 'Start with KORY AI', features: ['Flash 1214 & Gemini 2.5 Flash', '5 KORY Modes', 'Local Chat History'] },
              { name: 'Pro', price: '$19', desc: 'For creators & developers', features: ['DeepSeek V4.1 & KORY Pro', 'KORY Code + Voice Mode', 'Priority API Speed'], featured: true },
              { name: 'Ultra', price: '$49', desc: 'Unlimited intelligence', features: ['KORY Ultra Max IQ', 'Unlimited File Uploads', 'All Experimental Models'] }
            ].map((plan) => (
              <div key={plan.name} className={`p-6 flex flex-col justify-between ${bentoCard} ${plan.featured ? 'ring-2 ring-white/45' : ''}`}>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider opacity-70">{plan.name}</span>
                  <div className="text-4xl font-bold mt-2 mb-1">{plan.price}<span className="text-sm font-normal opacity-50">/mo</span></div>
                  <p className="text-xs opacity-65 mb-5">{plan.desc}</p>
                  <ul className="space-y-2.5 text-xs">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button
                  onClick={() => { if (!user) setShowAuthModal(true); else setActivePage('workspace'); }}
                  className={`mt-6 w-full py-2.5 rounded-full text-xs font-semibold transition ${
                    plan.featured ? 'bg-white text-zinc-900 hover:bg-zinc-200' : 'bg-white/10 hover:bg-white/20 border border-white/15'
                  }`}
                >
                  {lang === 'ru' ? 'Выбрать' : lang === 'uk' ? 'Обрати' : 'Select'} {plan.name}
                </button>
              </div>
            ))}
          </div>
        )}

        {activePage === 'profile' && (
          <div className="flex-1 min-h-0 overflow-y-auto p-2 flex items-start justify-center">
            <div className={`w-full max-w-lg p-6 space-y-5 ${bentoCard}`}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center text-2xl font-bold">
                  {user ? user.name[0].toUpperCase() : <User className="w-6 h-6" />}
                </div>
                <div>
                  <h2 className="text-lg font-semibold">{user ? user.name : t.guest}</h2>
                  <p className="text-xs opacity-60">{user ? user.email : t.loginSubtitle}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-2xl bg-black/20 border border-white/10">
                  <div className="opacity-60 mb-1">Active Model</div>
                  <div className="font-semibold">{MODELS.find((m) => m.id === selectedModel)?.label}</div>
                </div>
                <div className="p-3.5 rounded-2xl bg-black/20 border border-white/10">
                  <div className="opacity-60 mb-1">Saved Chats</div>
                  <div className="font-semibold">{chats.length}</div>
                </div>
              </div>
              {user ? (
                <button
                  onClick={() => setUser(null)}
                  className="w-full py-2.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/30 text-rose-200 text-xs font-medium flex items-center justify-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" /> {t.logout}
                </button>
              ) : (
                <button
                  onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }}
                  className="w-full py-2.5 rounded-xl bg-white text-zinc-900 text-xs font-semibold"
                >
                  {t.signup} / {t.login}
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ================= FROSTED GLASS LOGIN / SIGNUP MODAL (exact match to Image 2) ================= */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
          <div className="relative w-full max-w-[360px] rounded-[28px] p-8 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-[0_30px_80px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.2)] text-white">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition"
            >
              <X className="w-4 h-4" />
            </button>

            <h2 className="text-3xl font-semibold mb-1">{authMode === 'login' ? t.loginTitle : t.signupTitle}</h2>
            <p className="text-xs text-zinc-300 mb-5">{authMode === 'login' ? t.loginSubtitle : t.signupSubtitle}</p>

            {authError && (
              <div className="mb-3 px-3 py-2 rounded-xl bg-rose-500/20 border border-rose-400/30 text-rose-200 text-xs">
                {authError}
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="space-y-3.5">
              {authMode === 'signup' && (
                <input
                  type="text"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-zinc-300/70 outline-none focus:border-white/45 transition"
                />
              )}
              <input
                type="text"
                required
                value={authUsername}
                onChange={(e) => setAuthUsername(e.target.value)}
                placeholder={t.username}
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-zinc-300/70 outline-none focus:border-white/45 transition"
              />
              <input
                type="password"
                required
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                placeholder={t.password}
                className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-zinc-300/70 outline-none focus:border-white/45 transition"
              />
              {authMode === 'signup' && (
                <input
                  type="password"
                  required
                  value={authConfirmPassword}
                  onChange={(e) => setAuthConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/15 text-sm text-white placeholder:text-zinc-300/70 outline-none focus:border-white/45 transition"
                />
              )}

              <label className="flex items-center gap-2 text-xs text-zinc-200 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={authRemember}
                  onChange={(e) => setAuthRemember(e.target.checked)}
                  className="w-4 h-4 rounded-sm accent-zinc-200 bg-transparent border border-white/40"
                />
                <span>{t.rememberMe}</span>
              </label>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl text-xl font-medium bg-white/20 hover:bg-white/30 border border-white/25 transition"
              >
                {authMode === 'login' ? t.login : t.signup}
              </button>
            </form>

            <p className="text-center text-xs text-zinc-300 mt-5">
              {authMode === 'login' ? t.noAccount : t.haveAccount}{' '}
              <button
                onClick={() => { setAuthError(''); setAuthMode(authMode === 'login' ? 'signup' : 'login'); }}
                className="font-semibold text-white hover:underline"
              >
                {authMode === 'login' ? t.signup : t.login}
              </button>
            </p>
          </div>
        </div>
      )}

      {/* ================= SETTINGS MODAL ================= */}
      {showSettingsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md">
          <div className="relative w-full max-w-md rounded-[28px] p-6 bg-[#242427]/95 border border-white/15 text-zinc-100 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold flex items-center gap-2">
                <Settings className="w-4 h-4" /> {t.settings}
              </h2>
              <button onClick={() => setShowSettingsModal(false)} className="p-1.5 rounded-full hover:bg-white/10">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3 rounded-2xl bg-white/[0.05] border border-white/10 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold mb-0.5">KORY AI · Gemini backend</p>
                  <p className="opacity-65 leading-relaxed">Gemini вызывается через защищённый backend. Ключ хранится только в переменных окружения сервера. Если подключение не настроено, KORY покажет понятную ошибку.</p>
                </div>
              </div>
              {user && (
                <button
                  onClick={() => { setUser(null); setShowSettingsModal(false); }}
                  className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 flex items-center justify-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" /> {t.logout} ({user.name})
                </button>
              )}

              <button
                onClick={() => {
                  if (!confirmClear) {
                    setConfirmClear(true);
                    return setTimeout(() => setConfirmClear(false), 3000);
                  }
                  setChats([]);
                  setActiveChatId(null);
                  setConfirmClear(false);
                  setShowSettingsModal(false);
                }}
                className={`w-full py-2.5 rounded-xl border font-medium transition ${
                  confirmClear ? 'bg-rose-600 text-white border-rose-400' : 'bg-rose-500/10 text-rose-300 border-rose-400/25 hover:bg-rose-500/20'
                }`}
              >
                {confirmClear ? t.clearConfirm : t.clearAllChats}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}




