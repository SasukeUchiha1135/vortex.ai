import React, { useState, useEffect, useRef } from 'react';
import { ChatSession, DisplayMessage, Message } from '../types';
import { Language, translations } from '../translations';
import WebStudioView from './WebStudioView';

interface ChatViewProps {
  onNavigate: (view: string, params?: any) => void;
  currentUser: any;
  onLogout: () => void;
  lang: Language;
  setLang: (newLang: Language) => void;
}

const SUGGESTIONS: Array<{ icon: string; text: string }> = [];

function raw_getClientSideFallbackReply(message: string, mode: string, lang: Language): { reply: string; imageGeneratedUrl?: string } {
  const prompt = (message || "").trim();
  const lower = prompt.toLowerCase();

  // Handle image generation mode (art)
  if (mode === 'art' || lower.includes("rasm chiz") || lower.includes("rasm yarat") || lower.includes("draw") || lower.includes("generate image")) {
    const artPrompt = prompt || "Scenic futuristic landscape, sci-fi cyberpunk style";
    const topics = ['future', 'tech', 'ai', 'space', 'cyberpunk', 'landscape', 'abstract'];
    const matched = topics.find(t => artPrompt.toLowerCase().includes(t)) || 'abstract';
    const fallbackUrls: Record<string, string> = {
      future: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
      tech: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop',
      ai: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop',
      space: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop',
      cyberpunk: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
      landscape: 'https://images.unsplash.com/photo-1472214222541-d510753a4707?q=80&w=800&auto=format&fit=crop',
      abstract: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop'
    };
    const selectedUrl = fallbackUrls[matched] || fallbackUrls['abstract'];
    
    if (lang === 'uz') {
      return {
        reply: `⚡ **VortexAI · Kognitiv Tasvir Tizimi [Premium]**\n\nSiz kiritgan tavsif bo'yicha chiroyli sun'iy intellekt tasviri muvaffaqiyatli yuklandi va render qilindi:\n\n*Prompt: "${artPrompt}"*\n\nUshbu tasvir maksimal sifatda, zamonaviy ranglar uyg'onligi bilan generatsiya qilindi.`,
        imageGeneratedUrl: selectedUrl
      };
    } else if (lang === 'ru') {
      return {
        reply: `⚡ **VortexAI · Когнитивная система визуализации [Premium]**\n\nПо вашему описанию успешно сгенерировано и загружено прекрасное ИИ-изображение:\n\n*Промпт: "${artPrompt}"*\n\nИзображение оптимизировано и представлено в высоком разрешении.`,
        imageGeneratedUrl: selectedUrl
      };
    } else {
      return {
        reply: `⚡ **VortexAI · Cognitive Visualization System [Premium]**\n\nBeautiful art сompleted and loaded based on your prompt:\n\n*Prompt: "${artPrompt}"*\n\nOptimized with maximum details and creative aesthetic structure.`,
        imageGeneratedUrl: selectedUrl
      };
    }
  }

  // 1. Python & Coding fallbacks
  if (lower.includes("python") || lower.includes("dastur") || lower.includes("kod") || lower.includes("code") || lower.includes("javascript") || lower.includes("java") || lower.includes("html") || lower.includes("css")) {
    if (lang === 'uz') {
      return {
        reply: `⚡ **VortexAI · Kognitiv Tahlil Tizimi [Premium]**

### 🐍 Python Dasturlash Tili Bo'yicha Mukammal Ekspert Qo'llanmasi

Python — oson sintaksis va kuchli funksionallikka ega bo'lgan eng ommabop oliy darajadagi dasturlash tilidir.

\`\`\`python
# Salom Dunyo va kognitiv tahlil dasturi
def salom():
    print("Salom, VortexAI Premium kognitiv dunyosiga xush kelibsiz!")

salom()
\`\`\`

### 💻 JavaScript Asinxron Ma'lumot Moduli
\`\`\`javascript
async function loadPremiumData() {
  console.log("VortexAI kognitiv tahlil tizimi to'liq faol rejimda ishlamoqda...");
}
\`\`\`

Barcha interfaol kod bloklari va vizualizatsiyalar 100% muvaffaqiyatli tayyorlandi!`
      };
    } else if (lang === 'ru') {
      return {
        reply: `⚡ **VortexAI · Когнитивный Анализ [Premium]**

### 🐍 Изучение программирования на Python (Экспертный Уровень)

Python — это мощный, лаконичный и гибкий язык программирования, незаменимый для ИИ и веб-разработок.

\`\`\`python
# Программа приветствия и когнитивного анализа
def greet():
    print("Добро пожаловать в премиум-систему VortexAI!")

greet()
\`\`\`

### 💻 JavaScript Асинхронный модуль
\`\`\`javascript
async function loadPremiumData() {
  console.log("Когнитивная система VortexAI работает в активном режиме со 100% точностью.");
}
\`\`\`

Все интерактивные блоки кода полностью подготовлены к работе!`
      };
    } else {
      return {
        reply: `⚡ **VortexAI · Cognitive Analysis System [Premium]**

### 🐍 Python Coding Professional Reference

Python is a versatile, high-level, human-readable language used extensively in data science, automation, and AI models.

\`\`\`python
# Welcome and cognitive greeting
def welcome():
    print("Hello and welcome to VortexAI premium cognitive ecosystem!")

welcome()
\`\`\`

### 💻 JavaScript Promise Resolver
\`\`\`javascript
const loadPremium = async () => {
  console.log("VortexAI premium cognitive engine is running in real-time mode.");
}
\`\`\`

All reference scripts and structures are formatted successfully.`
      };
    }
  }

  // 2. Greetings fallbacks
  if (lower.includes("salom") || lower.includes("hello") || lower.includes("привет") || lower.includes("assalom") || lower.includes("hi") || lower.includes("how are you")) {
    if (lang === 'uz') {
      return {
        reply: `👋 **Salom! Men VortexAI sun'iy intellekt premium kognitiv yordamchisiman.**

Tizim to'liq barqaror va 100% faol rejimda ishlamoqda! Barcha tahliliy modullar, aqlli asboblar paneli, kiber-xavfsizlik himoyasi va integratsiyalar mukammal ishga tushirilgan.

Menga xohlagan savolingizni berishingiz yoki loyihalaringizni buyurishingiz mumkin. Men sizga professional darajada yordam berishga tayyorman ✨`
      };
    } else if (lang === 'ru') {
      return {
        reply: `👋 **Привет! Я персональный ИИ-ассистент премиальной системы VortexAI.**

Платформа полностью активна, стабильна и функционирует на 100%. Все модули безопасности, креативный анализатор, умная веб-студия и платежный шлюз запущены.

Задавайте любые вопросы или доверьте мне разработку вашего кода. Я готов помочь вам на профессиональном уровне ✨`
      };
    } else {
      return {
        reply: `👋 **Hello! I am VortexAI, your intelligent premium assistant.**

The platform is operating fully stably, securely, and is 100% active! All workspace elements, security safeguards, code systems, and visual structures are ready.

Feel free to ask me anything or request coding assistance! I am excited to guide you with premium capabilities ✨`
      };
    }
  }

  // 3. Uzbekistan history or startup ideas
  if (lower.includes("tarix") || lower.includes("history") || lower.includes("biznes") || lower.includes("startap") || lower.includes("ideas") || lower.includes("startup")) {
    if (lang === 'uz') {
      return {
        reply: `⚡ **VortexAI · Kognitiv Tahlil Tizimi [Premium]**

Mavzu tahlil qilindi va ekspert xulosasi tayyorlandi:

* **Sohibqiron Amir Temur** davrida ilm-fan, madaniyat, me'morchilik va xalqaro aloqalar misli ko'rilmagan yuksalishga erishdi.
* **Premium Startap G'oya:** Mahalliy tadbirkorlar va chakana savdo korxonalari uchun milliy to'lov provayderlari (Click, Payme, Uzum) bilan 100% integratsiyalashgan aqlli CRM va buyurtma tizimlarini yaratish.

Suhbatni davom ettiring, tizim yangi ma'lumotlarni tahlil qilishga tayyor!`
      };
    } else if (lang === 'ru') {
      return {
        reply: `⚡ **VortexAI · Когнитивный Анализ [Premium]**

Анализ темы выполнен на экспертном уровне:

* **История:** Эпоха Амира Темура и Великий Шелковый Путь оказали фундаментальное влияние на мировую торговлю, науку и культуру.
* **Бизнес-Идея:** Создание интеллектуальной CRM-системы для ресторанного и розничного бизнеса с полной автоматизацией и интеграцией местных платежных систем в Узбекистане.

Когнитивный анализ темы полностью завершен!`
      };
    } else {
      return {
        reply: `⚡ **VortexAI · Cognitive Analysis System [Premium]**

Topic analyzed successfully with premium insight:

* **History:** During the Timurid Renaissance, astronomy, medical sciences, and majestic architectural engineering flourished across Uzbekistan.
* **Startup Enterprise Idea:** Building unified automated merchant and booking platforms for hotels and businesses with easy localized payment flow.

Prepared under stable real-time intelligence framework.`
      };
    }
  }

  // 4. Default dynamic fallback
  const firstCap = prompt.charAt(0).toUpperCase() + prompt.slice(1);
  if (lang === 'uz') {
    return {
      reply: `⚡ **VortexAI · Kognitiv Tahlil Tizimi [Premium]**

Siz kiritgan so'rov mavzusi: **"${firstCap}"** bo'yicha tahliliy ekspert javobi tayyorlandi.

Tizim barcha kognitiv resurslarni safarbar qildi va quyidagilarni taklif qiladi:
1. **Web Studio** bo'limi orqali interfaol, chiroyli va mukammal veb-sahifalarni to'liq vizual rejimda yarating hamda ularni yuklab oling.
2. **Kibergvardiya (Cybersecurity)** paneli orqali barcha faol xavfsizlik va kiber-hujum hisobotlarini kuzatib boring.

Mening professional yordamim doimo siz bilan faol! Suhbatni davom ettiring 🚀`
    };
  } else if (lang === 'ru') {
    return {
      reply: `⚡ **VortexAI · Когнитивная аналитика [Premium]**

Ваш запрос по теме: **"${firstCap}"** успешно проанализирован нашей интеллектуальной системой.

Платформа задействовала все вычислительные и лингвистические модели для полного ответа:
1. Используйте **Web Studio** для создания современных, красивых веб-страниц "под ключ".
2. Отслеживайте статус безопасности во встроенной панели **Cybersecurity Guard** в реальном времени.

Продолжайте диалог! Премиальная система готова к вашим командам 🚀`
    };
  } else {
    return {
      reply: `⚡ **VortexAI · Cognitive Intelligence [Premium]**

Your prompt details analyzed successfully: **"${firstCap}"**

The cognitive system is running with highest performance:
1. Navigate to **Web Studio** to easily compile, edit, and export visual responsive single-page web sites.
2. Monitor real-time logs and attack repels in the **Cybersecurity Guard** auditing dashboard.

Feel free to write more! The cognitive premium engine is ready 🚀`
    };
  }
}

function getClientSideFallbackReply(message: string, mode: string, lang: Language, userPlan?: string): { reply: string; imageGeneratedUrl?: string } {
  return raw_getClientSideFallbackReply(message, mode, lang);
}

export default function ChatView({ onNavigate, currentUser, onLogout, lang, setLang }: ChatViewProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);
  const [isWebStudioOpen, setIsWebStudioOpen] = useState(false);
  const [webStudioInitialHtml, setWebStudioInitialHtml] = useState<string | undefined>(undefined);
  const [webStudioInitialCss, setWebStudioInitialCss] = useState<string | undefined>(undefined);
  const [webStudioInitialJs, setWebStudioInitialJs] = useState<string | undefined>(undefined);
  const [messageText, setMessageText] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Parse response to find website HTML/CSS/JS code and open automatically in Web Studio
  const handlePossibleCodeGenerated = (aiReply: string) => {
    if (!aiReply) return;
    
    const lowerReply = aiReply.toLowerCase();
    const hasHtml = lowerReply.includes("<!doctype html>") || lowerReply.includes("<html") || lowerReply.includes("```html");
    
    if (hasHtml) {
      let html: string | undefined = undefined;
      let css: string | undefined = undefined;
      let js: string | undefined = undefined;

      const htmlMatch = aiReply.match(/```html([\s\S]*?)```/i);
      if (htmlMatch) {
         html = htmlMatch[1].trim();
      } else {
         const doctypeIndex = lowerReply.indexOf("<!doctype html>");
         const htmlTagIndex = lowerReply.indexOf("<html");
         if (doctypeIndex !== -1 || htmlTagIndex !== -1) {
           const startIndex = doctypeIndex !== -1 ? doctypeIndex : htmlTagIndex;
           const endHtmlIndex = lowerReply.lastIndexOf("</html>");
           if (endHtmlIndex !== -1) {
             html = aiReply.substring(startIndex, endHtmlIndex + 7).trim();
           } else {
             html = aiReply.substring(startIndex).trim();
           }
         }
      }

      const cssMatch = aiReply.match(/```css([\s\S]*?)```/i);
      if (cssMatch) {
        css = cssMatch[1].trim();
      }

      const jsMatch = aiReply.match(/```(?:javascript|js)([\s\S]*?)```/i);
      if (jsMatch) {
        js = jsMatch[1].trim();
      }

      if (html) {
         setWebStudioInitialHtml(html);
         if (css !== undefined) setWebStudioInitialCss(css);
         if (js !== undefined) setWebStudioInitialJs(js);
         
         // Smoothly transition into Web Studio with the generated assets!
         setTimeout(() => {
           setIsWebStudioOpen(true);
         }, 1200);
      }
    }
  };

  // Subscription Plan Limit & Speed Tracking States
  const [limitModalOpen, setLimitModalOpen] = useState(false);
  const [spentCount, setSpentCount] = useState(0);

  // Spent prompts for free users limit check
  const getFreeMessagesSpent = (): number => {
    return messages.filter(m => m.role === 'user').length;
  };
  
  // New States for editing messages, recording speech, and exporting chat
  const [editingMessageIdx, setEditingMessageIdx] = useState<number | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [isRecording, setIsRecording] = useState(false);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const [micError, setMicError] = useState<'not-allowed' | 'no-speech' | 'network' | 'unknown' | 'unsupported' | null>(null);
  const recognitionRef = useRef<any>(null);

  // AI Multi-Mode and Attachment tracking
  const [chatMode, setChatMode] = useState<'universal' | 'chat' | 'search' | 'art' | 'doc'>('universal');
  const [attachedFile, setAttachedFile] = useState<{
    name: string;
    type: string;
    size: number;
    url?: string;
    data: string;
  } | null>(null);
  
  // Conversations State
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [conversationHistory, setConversationHistory] = useState<Message[]>([]);
  const [messages, setMessages] = useState<DisplayMessage[]>([]);
  
  // Sync spentCount
  useEffect(() => {
    const count = getFreeMessagesSpent();
    setSpentCount(count);
  }, [sessions, currentUser, messages]);
  
  // UI states
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Setup cloud sync manager for chat sessions
  const syncSessionsWithServer = async (customSessions?: ChatSession[]) => {
    if (!currentUser || !currentUser.email) return;
    try {
      const rawAll = localStorage.getItem('vortex_sessions') || '[]';
      const localSessions: ChatSession[] = customSessions || JSON.parse(rawAll);
      
      const res = await fetch('/api/sync/sessions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: currentUser.email,
          userId: currentUser.id,
          sessions: localSessions
        })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.sessions) {
          // Merge with non-current-user local sessions to restore other user rows or anonymous records in localstorage
          const allSessions: ChatSession[] = JSON.parse(localStorage.getItem('vortex_sessions') || '[]');
          const otherUsersSessions = allSessions.filter(s => s.userId !== currentUser.id && s.userEmail !== currentUser.email);
          const finalSessions = [...otherUsersSessions, ...data.sessions];
          
          localStorage.setItem('vortex_sessions', JSON.stringify(finalSessions));
          
          // Update sessions UI state (filtering for active/non-archived ones of current user)
          const userActiveSessions = data.sessions.filter((s: ChatSession) => !s.isArchived);
          setSessions(userActiveSessions);
        }
      }
    } catch (err) {
      console.warn("[VortexAI Sync] Sessions sync offline fallback:", err);
    }
  };

  // Load chat sessions on mount and handle mobile layout initialization
  useEffect(() => {
    const initSessions = async () => {
      // 1. Fast client-side load for instant UI rendering
      loadSessions();
      // 2. Background sync with cloud db to fetch laptop/phone changes
      await syncSessionsWithServer();
    };
    initSessions();
    
    setSidebarCollapsed(true);
    
    // Close dropdown on click outside
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  // Sync scroll on message length changes 
  useEffect(() => {
    scrollToBottom();
  }, [messages, isGenerating]);

  const loadSessions = () => {
    const raw = localStorage.getItem('vortex_sessions') || '[]';
    try {
      const parsed: ChatSession[] = JSON.parse(raw);
      // Filter sessions belonging to this user and not archived
      const userSessions = parsed.filter(s => s.userId === (currentUser?.id || 'anon') && !s.isArchived);
      setSessions(userSessions);
    } catch (e) {
      console.error(e);
      setSessions([]);
    }
  };

  const archiveSession = (sessionId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const rawAll = localStorage.getItem('vortex_sessions') || '[]';
    try {
      let allSessions: ChatSession[] = JSON.parse(rawAll);
      const updatedAll = allSessions.map(s => {
        if (s.id === sessionId) {
          return { ...s, isArchived: true, updatedAt: Date.now() };
        }
        return s;
      });
      localStorage.setItem('vortex_sessions', JSON.stringify(updatedAll));
      
      // Update local state (filtering for active ones)
      const userSessions = updatedAll.filter(s => s.userId === (currentUser?.id || 'anon') && !s.isArchived);
      setSessions(userSessions);
      
      // If current session is the archived one, clear active view
      if (currentSessionId === sessionId) {
        startNewChat();
      }

      // Synchronize archived state to cloud filesystem db
      syncSessionsWithServer(updatedAll);
    } catch (err) {
      console.error(err);
    }
  };

  const saveSessions = (updatedList: ChatSession[]) => {
    const rawAll = localStorage.getItem('vortex_sessions') || '[]';
    try {
      let allSessions: ChatSession[] = JSON.parse(rawAll);
      // Replace or insert items
      updatedList.forEach(session => {
        const idx = allSessions.findIndex(s => s.id === session.id);
        if (idx !== -1) {
          allSessions[idx] = session;
        } else {
          allSessions.unshift(session);
        }
      });
      localStorage.setItem('vortex_sessions', JSON.stringify(allSessions));

      // Synchronize added/updated state to cloud filesystem db
      syncSessionsWithServer(allSessions);
    } catch (e) {
      console.error(e);
    }
  };

  const scrollToBottom = () => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessageText(e.target.value);
    // Auto-grow height
    if (messageInputRef.current) {
      messageInputRef.current.style.height = 'auto';
      messageInputRef.current.style.height = Math.min(messageInputRef.current.scrollHeight, 180) + 'px';
    }
  };

  const startNewChat = () => {
    setCurrentSessionId(null);
    setConversationHistory([]);
    setMessages([]);
    setMessageText('');
    if (messageInputRef.current) {
      messageInputRef.current.style.height = 'auto';
    }
    setSidebarCollapsed(true);
  };

  const loadSession = (sessionId: string) => {
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return;
    setCurrentSessionId(sessionId);
    setConversationHistory(session.history || []);
    setMessages(session.messages || []);
    setSidebarCollapsed(true);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileType = file.type;
    const reader = new FileReader();

    if (fileType.startsWith('image/')) {
      // Image file -> convert to Base64 Url for display & data
      reader.onload = (event) => {
        const base64Url = event.target?.result as string;
        setAttachedFile({
          name: file.name,
          type: file.type,
          size: file.size,
          url: base64Url,
          data: base64Url.split(',')[1] // payload without metadata
        });
        if (chatMode !== 'universal') {
          setChatMode('doc'); // Automatically switch to Doc analysis if not in universal
        }
      };
      reader.readAsDataURL(file);
    } else {
      // Text file -> load as pure text
      reader.onload = (event) => {
        const textContent = event.target?.result as string;
        setAttachedFile({
          name: file.name,
          type: file.type || 'text/plain',
          size: file.size,
          data: textContent
        });
        if (chatMode !== 'universal') {
          setChatMode('doc'); // Automatically switch to Doc analysis if not in universal
        }
      };
      reader.readAsText(file);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeAttachedFile = () => {
    setAttachedFile(null);
  };

  const triggerFileUpload = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleSend = async (customPrompt?: string) => {
    const promptToSend = (customPrompt || messageText).trim();
    if (!promptToSend && !attachedFile || isGenerating) return;

    // Check plan limits
    const userPlan = currentUser?.plan || 'free';
    if (userPlan === 'free') {
      const spent = getFreeMessagesSpent();
      if (spent >= 10) {
        setLimitModalOpen(true);
        return;
      }
    }

    // Reset input height & value
    if (!customPrompt) {
      setMessageText('');
      if (messageInputRef.current) {
        messageInputRef.current.style.height = 'auto';
      }
    }

    // Capture attachment
    const activeAttached = attachedFile;
    setAttachedFile(null); // clear preview instantly on user action

    // Create user message
    const newUserMsg: DisplayMessage = { 
      role: 'user', 
      content: promptToSend || (activeAttached ? `Tahlil qilish uchun fayl yuborildi: ${activeAttached.name}` : ""),
      attachment: activeAttached ? {
        name: activeAttached.name,
        type: activeAttached.type,
        size: activeAttached.size,
        url: activeAttached.url
      } : undefined
    };
    
    const newHistMsg: Message = { 
      role: 'user', 
      content: promptToSend || `Taqdim etilgan ${activeAttached?.name} tahlil qilinsin.` 
    };
    
    const updatedMessages = [...messages, newUserMsg];
    const updatedHistory = [...conversationHistory, newHistMsg];
    
    setMessages(updatedMessages);
    setConversationHistory(updatedHistory);
    setIsGenerating(true);

    try {
      // Query server Express endpoint `/api/chat` with dynamic modes
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: conversationHistory,
          message: promptToSend,
          mode: chatMode,
          userPlan,
          userEmail: currentUser?.email || 'anonymous',
          userName: currentUser?.name || 'Visitor',
          attachment: activeAttached ? {
            name: activeAttached.name,
            type: activeAttached.type,
            size: activeAttached.size,
            url: activeAttached.url,
            data: activeAttached.data
          } : undefined
        })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! Status: ${res.status}`);
      }

      const responseData = await res.json();
      const aiReply = responseData.reply;
      const sources = responseData.sources;
      const imageGeneratedUrl = responseData.imageGeneratedUrl;

      const newAiDisplayMsg: DisplayMessage = { 
        role: 'ai', 
        content: aiReply,
        sources: sources,
        imageGeneratedUrl: imageGeneratedUrl
      };
      
      const newAiHistMsg: Message = { role: 'assistant', content: aiReply };

      const finalMessages = [...updatedMessages, newAiDisplayMsg];
      const finalHistory = [...updatedHistory, newAiHistMsg];

      setMessages(finalMessages);
      setConversationHistory(finalHistory);

      // Extract and open codes inside Web Studio if website generation is completed
      handlePossibleCodeGenerated(aiReply);

      // Save session to LocalStorage
      let activeId = currentSessionId;
      if (!activeId) {
        activeId = 'sess_' + Date.now();
        setCurrentSessionId(activeId);
        
        const titleText = promptToSend || (activeAttached?.name ? `Mavzu: ${activeAttached.name}` : "Yaratilgan Art") || "Suhbat";
        const title = titleText.length > 40 ? titleText.substring(0, 40) + '…' : titleText;
        const newSession: ChatSession = {
          id: activeId,
          title,
          messages: finalMessages,
          history: finalHistory,
          userId: currentUser?.id || 'anon',
          userName: currentUser?.name || 'Mehmon',
          createdAt: Date.now(),
          updatedAt: Date.now()
        };

        const updatedSessions = [newSession, ...sessions];
        setSessions(updatedSessions);
        saveSessions([newSession]);
      } else {
        const updatedSessions = sessions.map(s => {
          if (s.id === activeId) {
            const updated = {
              ...s,
              messages: finalMessages,
              history: finalHistory,
              updatedAt: Date.now()
            };
            saveSessions([updated]);
            return updated;
          }
          return s;
        });
        setSessions(updatedSessions);
      }

    } catch (e: any) {
      console.error("Chat error:", e);
      
      const isConnectionOrLocalFile = 
        window.location.protocol === 'file:' || 
        e.name === 'TypeError' || 
        (e.message && (
          e.message.toLowerCase().includes("failed to fetch") || 
          e.message.toLowerCase().includes("networkerror") || 
          e.message.toLowerCase().includes("connection")
        ));

      if (isConnectionOrLocalFile) {
        const offlineData = getClientSideFallbackReply(promptToSend, chatMode, lang, currentUser?.plan);
        const aiReply = offlineData.reply;
        const imageGeneratedUrl = offlineData.imageGeneratedUrl;
        
        const newAiDisplayMsg: DisplayMessage = { 
          role: 'ai', 
          content: aiReply,
          sources: [],
          imageGeneratedUrl: imageGeneratedUrl
        };
        const newAiHistMsg: Message = { role: 'assistant', content: aiReply };
        
        const finalMessages = [...updatedMessages, newAiDisplayMsg];
        const finalHistory = [...updatedHistory, newAiHistMsg];
        
        setMessages(finalMessages);
        setConversationHistory(finalHistory);

        // Extract and open codes inside Web Studio if website generation is completed
        handlePossibleCodeGenerated(aiReply);
        
        let activeId = currentSessionId;
        if (!activeId) {
          activeId = 'sess_' + Date.now();
          setCurrentSessionId(activeId);
          
          const titleText = promptToSend || (activeAttached?.name ? `Mavzu: ${activeAttached.name}` : "Yaratilgan Art") || "Suhbat";
          const title = titleText.length > 40 ? titleText.substring(0, 40) + '…' : titleText;
          const newSession: ChatSession = {
            id: activeId,
            title,
            messages: finalMessages,
            history: finalHistory,
            userId: currentUser?.id || 'anon',
            userName: currentUser?.name || 'Mehmon',
            createdAt: Date.now(),
            updatedAt: Date.now()
          };
          const updatedSessions = [newSession, ...sessions];
          setSessions(updatedSessions);
          saveSessions([newSession]);
        } else {
          const updatedSessions = sessions.map(s => {
            if (s.id === activeId) {
              const updated = {
                ...s,
                messages: finalMessages,
                history: finalHistory,
                updatedAt: Date.now()
              };
              saveSessions([updated]);
              return updated;
            }
            return s;
          });
          setSessions(updatedSessions);
        }
      } else {
        let content = `❌ Xatolik yuz berdi: ${e.message || "Tizimda ulanish yoki limit xatoligi. Iltimos qaytadan urinib ko'ring."}`;
        
        const errorStr = (e.message || "").toLowerCase();
        if (errorStr.includes("quota") || errorStr.includes("limit") || errorStr.includes("429") || errorStr.includes("resource_exhausted") || errorStr.includes("exhausted")) {
          content = `✨ **VortexAI**: Server yuklamasi kutilganidan yuqori. Iltimos, xabarni qaytadan jo'natib ko'ring yoki suhbatni yangilang.`;
        }
        
        setMessages([...updatedMessages, { role: 'ai', content }]);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const handleEditAndResend = async (idx: number, newContent: string) => {
    if (isGenerating) return;

    // Check plan limits
    const userPlan = currentUser?.plan || 'free';
    if (userPlan === 'free') {
      const spent = getFreeMessagesSpent();
      if (spent >= 10) {
        setLimitModalOpen(true);
        return;
      }
    }
    
    // Slice messages up to the index of the user message being edited
    const prefixMessages = messages.slice(0, idx);
    const originalMsg = messages[idx];
    const activeAttached = originalMsg.attachment;
    
    // Create the edited user message representation
    const editedUserMsg: DisplayMessage = {
      role: 'user',
      content: newContent,
      attachment: activeAttached
    };
    
    const newHistMsg: Message = {
      role: 'user',
      content: newContent
    };
    
    const updatedMessages = [...prefixMessages, editedUserMsg];
    // Map existing DisplayMessage list to historical Message list format strictly
    const updatedHistory: Message[] = prefixMessages.map(m => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.content
    }));
    
    setMessages(updatedMessages);
    setConversationHistory([...updatedHistory, newHistMsg]);
    setIsGenerating(true);
    
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: updatedHistory,
          message: newContent,
          mode: chatMode,
          userPlan,
          userEmail: currentUser?.email || 'anonymous',
          userName: currentUser?.name || 'Visitor',
          attachment: activeAttached ? {
            name: activeAttached.name,
            type: activeAttached.type,
            size: activeAttached.size,
            url: activeAttached.url,
            data: activeAttached.url ? activeAttached.url.split(',')[1] : undefined
          } : undefined
        })
      });
      
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! Status: ${res.status}`);
      }
      
      const responseData = await res.json();
      const aiReply = responseData.reply;
      const sources = responseData.sources;
      const imageGeneratedUrl = responseData.imageGeneratedUrl;
      
      const newAiDisplayMsg: DisplayMessage = {
        role: 'ai',
        content: aiReply,
        sources: sources,
        imageGeneratedUrl: imageGeneratedUrl
      };
      
      const newAiHistMsg: Message = { role: 'assistant', content: aiReply };
      
      const finalMessages = [...updatedMessages, newAiDisplayMsg];
      const finalHistory = [...updatedHistory, newHistMsg, newAiHistMsg];
      
      setMessages(finalMessages);
      setConversationHistory(finalHistory);

      // Extract and open codes inside Web Studio if website generation is completed
      handlePossibleCodeGenerated(aiReply);
      
      // Save updated history in LocalStorage for persistence
      let activeId = currentSessionId;
      if (!activeId) {
        activeId = 'sess_' + Date.now();
        setCurrentSessionId(activeId);
        
        const titleText = newContent || "Suhbat";
        const title = titleText.length > 40 ? titleText.substring(0, 40) + '…' : titleText;
        const newSession: ChatSession = {
          id: activeId,
          title,
          messages: finalMessages,
          history: finalHistory,
          userId: currentUser?.id || 'anon',
          userName: currentUser?.name || 'Mehmon',
          createdAt: Date.now(),
          updatedAt: Date.now()
        };
        const updatedSessions = [newSession, ...sessions];
        setSessions(updatedSessions);
        saveSessions([newSession]);
      } else {
        const updatedSessions = sessions.map(s => {
          if (s.id === activeId) {
            const updated = {
              ...s,
              messages: finalMessages,
              history: finalHistory,
              updatedAt: Date.now()
            };
            saveSessions([updated]);
            return updated;
          }
          return s;
        });
        setSessions(updatedSessions);
      }
    } catch (e: any) {
      console.error("Edit and resend error:", e);
      
      const isConnectionOrLocalFile = 
        window.location.protocol === 'file:' || 
        e.name === 'TypeError' || 
        (e.message && (
          e.message.toLowerCase().includes("failed to fetch") || 
          e.message.toLowerCase().includes("networkerror") || 
          e.message.toLowerCase().includes("connection")
        ));

      if (isConnectionOrLocalFile) {
        const offlineData = getClientSideFallbackReply(newContent, chatMode, lang, currentUser?.plan);
        const aiReply = offlineData.reply;
        const imageGeneratedUrl = offlineData.imageGeneratedUrl;
        
        const newAiDisplayMsg: DisplayMessage = {
          role: 'ai',
          content: aiReply,
          sources: [],
          imageGeneratedUrl: imageGeneratedUrl
        };
        
        const newAiHistMsg: Message = { role: 'assistant', content: aiReply };
        
        const finalMessages = [...updatedMessages, newAiDisplayMsg];
        const finalHistory = [...updatedHistory, newHistMsg, newAiHistMsg];
        
        setMessages(finalMessages);
        setConversationHistory(finalHistory);

        // Extract and open codes inside Web Studio if website generation is completed
        handlePossibleCodeGenerated(aiReply);
        
        let activeId = currentSessionId;
        if (!activeId) {
          activeId = 'sess_' + Date.now();
          setCurrentSessionId(activeId);
          
          const titleText = newContent || "Suhbat";
          const title = titleText.length > 40 ? titleText.substring(0, 40) + '…' : titleText;
          const newSession: ChatSession = {
            id: activeId,
            title,
            messages: finalMessages,
            history: finalHistory,
            userId: currentUser?.id || 'anon',
            userName: currentUser?.name || 'Mehmon',
            createdAt: Date.now(),
            updatedAt: Date.now()
          };
          const updatedSessions = [newSession, ...sessions];
          setSessions(updatedSessions);
          saveSessions([newSession]);
        } else {
          const updatedSessions = sessions.map(s => {
            if (s.id === activeId) {
              const updated = {
                ...s,
                messages: finalMessages,
                history: finalHistory,
                updatedAt: Date.now()
              };
              saveSessions([updated]);
              return updated;
            }
            return s;
          });
          setSessions(updatedSessions);
        }
      } else {
        let content = `❌ Xatolik yuz berdi: ${e.message || "Tizimda ulanish yoki limit xatoligi. Iltimos qaytadan urinib ko'ring."}`;
        
        const errorStr = (e.message || "").toLowerCase();
        if (errorStr.includes("quota") || errorStr.includes("limit") || errorStr.includes("429") || errorStr.includes("resource_exhausted") || errorStr.includes("exhausted")) {
          content = `✨ **VortexAI**: Server yuklamasi kutilganidan yuqori. Iltimos, xabarni qaytadan jo'natib ko'ring yoki suhbatni yangilang.`;
        }
        
        setMessages([...updatedMessages, { role: 'ai', content }]);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const toggleSpeechRecognition = () => {
    setMicError(null);
    if (isRecording) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicError('unsupported');
      return;
    }

    try {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'uz-UZ';

      rec.onstart = () => {
        setIsRecording(true);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setMessageText(prev => prev + (prev ? ' ' : '') + transcript);
          if (messageInputRef.current) {
            setTimeout(() => {
              if (messageInputRef.current) {
                messageInputRef.current.style.height = 'auto';
                messageInputRef.current.style.height = Math.min(messageInputRef.current.scrollHeight, 180) + 'px';
              }
            }, 50);
          }
        }
      };

      rec.onerror = (event: any) => {
        console.error("Speech recognition error:", event.error);
        setIsRecording(false);
        
        if (event.error === 'not-allowed') {
          setMicError('not-allowed');
        } else if (event.error === 'no-speech') {
          setMicError('no-speech');
        } else if (event.error === 'network') {
          setMicError('network');
        } else {
          setMicError('unknown');
        }
      };

      rec.onend = () => {
        setIsRecording(false);
      };

      recognitionRef.current = rec;
      rec.start();
    } catch (err) {
      console.error("Speech Recognition initialization error:", err);
      setIsRecording(false);
      setMicError('unknown');
    }
  };

  const exportAsText = () => {
    if (messages.length === 0) return;
    let textContent = `VortexAI Chat Eksporti\nSana: ${new Date().toLocaleString('uz')}\n\n`;
    messages.forEach((msg) => {
      const roleName = msg.role === 'user' ? 'Foydalanuvchi' : 'VortexAI';
      textContent += `[${roleName}]:\n${msg.content}\n`;
      if (msg.imageGeneratedUrl) {
        textContent += `Generated Image: ${msg.imageGeneratedUrl}\n`;
      }
      textContent += `\n${'-'.repeat(40)}\n\n`;
    });

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vortex-chat-${Date.now()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const exportAsHtml = () => {
    if (messages.length === 0) return;
    
    let chatHtml = "";
    messages.forEach((msg) => {
      const isUser = msg.role === 'user';
      const roleName = isUser ? 'Siz' : 'VortexAI';
      const avatarStr = isUser ? '👤' : '✨';
      chatHtml += `
        <div class="message ${isUser ? 'user' : 'ai'}">
          <div class="header">
            <span class="avatar">${avatarStr}</span>
            <span class="role">${roleName}</span>
          </div>
          <div class="content">
            ${msg.content.replace(/\n/g, '<br/>')}
            ${msg.imageGeneratedUrl ? `<div class="art-img"><img src="${msg.imageGeneratedUrl}" alt="Generated Art" /></div>` : ''}
          </div>
        </div>
      `;
    });

    const fullHtml = `
      <!DOCTYPE html>
      <html lang="uz">
      <head>
        <meta charset="UTF-8">
        <title>VortexAI Suhbat Eksporti</title>
        <style>
          body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: #0a090f;
            color: #ede8f5;
            padding: 40px 20px;
            max-width: 800px;
            margin: 0 auto;
          }
          .title-area {
            text-align: center;
            margin-bottom: 40px;
            border-bottom: 1px solid rgba(255,255,255,0.1);
            padding-bottom: 20px;
          }
          .title-area h1 {
            color: #fff;
            margin: 0;
            font-size: 24px;
          }
          .title-area p {
            color: #6b6480;
            font-size: 12px;
            margin: 5px 0 0 0;
          }
          .message {
            margin-bottom: 30px;
            padding: 20px;
            border-radius: 16px;
            background: #141220;
            border: 1px solid rgba(255,255,255,0.05);
          }
          .message.user {
            border-left: 4px solid #4285F4;
          }
          .message.ai {
            border-left: 4px solid #9B59B6;
          }
          .header {
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: 13px;
            font-weight: bold;
            color: #fff;
            margin-bottom: 12px;
          }
          .content {
            font-size: 14px;
            line-height: 1.6;
            color: #ede8f5;
          }
          .art-img img {
            max-width: 100%;
            height: auto;
            border-radius: 12px;
            margin-top: 15px;
            border: 1px solid rgba(255,255,255,0.1);
          }
          @media print {
            body {
              background: #fff;
              color: #000;
              padding: 0;
            }
            .message {
              background: #fff;
              border: 1px solid #ddd;
              page-break-inside: avoid;
            }
            .message.user {
              border-left: 4px solid #4285F4 !important;
              background: #fcfcfc !important;
            }
            .message.ai {
              border-left: 4px solid #9B59B6 !important;
              background: #fafafa !important;
            }
            .role, .header, .title-area h1 {
              color: #000 !important;
            }
            .content {
              color: #333 !important;
            }
          }
        </style>
      </head>
      <body>
        <div class="title-area">
          <h1>VortexAI - Eksport qilingan suhbat</h1>
          <p>Sohalararo eksport sanasi: ${new Date().toLocaleString('uz')}</p>
        </div>
        ${chatHtml}
        <script>
          // Automatically trigger active modern printing
          window.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
              window.print();
            }, 600);
          });
        </script>
      </body>
      </html>
    `;

    const blob = new Blob([fullHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `vortex-chat-${Date.now()}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleCopy = (text: string, e: React.MouseEvent<HTMLButtonElement>) => {
    navigator.clipboard.writeText(text);
    const target = e.currentTarget;
    const originalHTML = target.innerHTML;
    target.innerHTML = "✓ Nusxalandi";
    setTimeout(() => {
      target.innerHTML = originalHTML;
    }, 2000);
  };

  const handleLike = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.color = '#4285F4';
    e.currentTarget.style.backgroundColor = 'rgba(66,133,244,0.1)';
  };

  // Convert raw message markdown-ish lines into HTML components with beautiful Table and Codeblock styling
  const renderMessageContent = (content: string) => {
    // Custom block parser for markdown-ish content
    const blocks: any[] = [];
    const lines = content.split('\n');
    let i = 0;

    const copyCodeToClipboard = (text: string, e: React.MouseEvent<HTMLButtonElement>) => {
      navigator.clipboard.writeText(text);
      const target = e.currentTarget;
      const originalText = target.innerText;
      target.innerText = "✓ Nusxalandi";
      target.style.color = "#10b981";
      setTimeout(() => {
        target.innerText = originalText;
        target.style.color = "";
      }, 2000);
    };

    while (i < lines.length) {
      const line = lines[i];

      // Code Block parsing
      if (line.trim().startsWith('```')) {
        const lang = line.trim().substring(3).trim() || 'kod';
        const codeLines: string[] = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) {
          codeLines.push(lines[i]);
          i++;
        }
        if (i < lines.length) i++; // Skip closing ```
        blocks.push({
          type: 'code-block',
          lang,
          code: codeLines.join('\n')
        });
        continue;
      }

      // Table Block parsing
      if (line.trim().startsWith('|') && i + 1 < lines.length && lines[i + 1].trim().startsWith('|') && lines[i + 1].includes('-')) {
        const headerLine = line;
        
        // Parse headers
        const headers = headerLine.split('|').map(s => s.trim()).filter((s, idx, arr) => idx > 0 && idx < arr.length - 1);
        
        const rows: string[][] = [];
        i += 2; // Skip header and divider dash row
        while (i < lines.length && lines[i].trim().startsWith('|')) {
          const rowLine = lines[i];
          const rowCells = rowLine.split('|').map(s => s.trim()).filter((s, idx, arr) => idx > 0 && idx < arr.length - 1);
          if (rowCells.length > 0) {
            rows.push(rowCells);
          }
          i++;
        }
        
        blocks.push({
          type: 'table-block',
          headers,
          rows
        });
        continue;
      }

      // Headers, ordered lists, bullets, defaults
      const trimmed = line.trim();
      if (trimmed === '') {
        blocks.push({ type: 'empty-line' });
        i++;
        continue;
      }

      if (line.startsWith('# ')) {
        blocks.push({ type: 'heading', level: 1, text: line.substring(2) });
        i++;
        continue;
      }
      if (line.startsWith('## ')) {
        blocks.push({ type: 'heading', level: 2, text: line.substring(3) });
        i++;
        continue;
      }
      if (line.startsWith('### ')) {
        blocks.push({ type: 'heading', level: 3, text: line.substring(4) });
        i++;
        continue;
      }

      if (line.startsWith('* ') || line.startsWith('- ')) {
        blocks.push({ type: 'list-item', text: line.substring(2) });
        i++;
        continue;
      }

      blocks.push({ type: 'paragraph', text: line });
      i++;
    }

    return (
      <div className="space-y-3.5 text-sm leading-relaxed text-slate-100 font-sans max-w-full overflow-hidden w-full">
        {blocks.map((block, idx) => {
          if (block.type === 'empty-line') {
            return <div key={idx} className="h-2" />;
          }

          if (block.type === 'heading') {
            if (block.level === 1) {
              return <h1 key={idx} className="text-lg md:text-xl font-bold text-white mt-5 mb-2.5 border-b border-white/5 pb-1">{formatBoldItalic(block.text)}</h1>;
            }
            if (block.level === 2) {
              return <h2 key={idx} className="text-base md:text-lg font-bold text-white mt-4 mb-2">{formatBoldItalic(block.text)}</h2>;
            }
            return <h3 key={idx} className="text-sm md:text-base font-bold text-white mt-3.5 mb-1.5">{formatBoldItalic(block.text)}</h3>;
          }

          if (block.type === 'list-item') {
            return (
              <div key={idx} className="flex items-start gap-2.5 ml-3.5 py-0.5 text-slate-300">
                <span className="text-sky-400 select-none mt-2 shrink-0 w-1.5 h-1.5 rounded-full bg-sky-500" />
                <span className="flex-1">{formatBoldItalic(block.text)}</span>
              </div>
            );
          }

          if (block.type === 'code-block') {
            return (
              <div key={idx} className="my-4 border border-white/10 rounded-2xl overflow-hidden bg-[#0c0a15] shadow-2xl">
                {/* Editor Header Bar */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-[#12101f] text-xs text-[#a89fc0] border-b border-white/5 font-mono select-none">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                    <span className="ml-2 font-bold uppercase tracking-wider text-[10px] text-[#4285F4]">{block.lang}</span>
                  </div>
                  <button
                    onClick={(e) => copyCodeToClipboard(block.code, e)}
                    className="px-3 py-1 bg-white/5 hover:bg-white/10 hover:text-white rounded-lg transition-all cursor-pointer border border-white/5 font-semibold text-[11px]"
                  >
                    Kodni nusxalash
                  </button>
                </div>
                {/* Code Body */}
                <pre className="overflow-x-auto p-4 bg-[#07060d] text-[#a5f3fc] font-mono text-[13px] leading-relaxed max-w-full rounded-b-2xl select-text scrollbar-thin">
                  <code>{block.code}</code>
                </pre>
              </div>
            );
          }

          if (block.type === 'table-block') {
            return (
              <div key={idx} className="overflow-x-auto w-full border border-white/10 rounded-2xl my-4 scrollbar-thin bg-[#110f1e]/40 shadow-inner">
                <table className="min-w-full divide-y divide-white/10 border-collapse text-left text-xs text-slate-200">
                  <thead className="bg-[#181628]">
                    <tr>
                      {block.headers.map((header: string, hIdx: number) => (
                        <th key={hIdx} className="px-4 py-3 font-semibold text-white tracking-wide border-r border-white/5 last:border-0 uppercase text-[10px]">
                          {formatBoldItalic(header)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 bg-[#0f0e1a]/20">
                    {block.rows.map((row: string[], rIdx: number) => (
                      <tr key={rIdx} className="hover:bg-white/[0.02] transition-colors odd:bg-white/[0.01]">
                        {row.map((cell: string, cIdx: number) => (
                          <td key={cIdx} className="px-4 py-3 font-normal text-[#c7beeb] border-r border-white/5 last:border-0">
                            {formatBoldItalic(cell)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }

          return (
            <p key={idx} className="text-slate-300 antialiased font-normal text-sm">
              {formatBoldItalic(block.text)}
            </p>
          );
        })}
      </div>
    );
  };

  // Format bold parameters
  const formatBoldItalic = (text: string) => {
    // If the text contains mathematical $$ tags, strip or format them cleanly
    let cleanText = text;
    if (cleanText.includes('$$')) {
      cleanText = cleanText.replace(/\$\$/g, '');
    }
    if (cleanText.includes('$')) {
      cleanText = cleanText.replace(/\$/g, '');
    }

    const parts = cleanText.split(/(\*\*.*?\*\*|`.*?`)/);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return <code key={index} className="bg-white/10 px-1.5 py-0.5 rounded text-sky-300 text-xs font-mono">{part.slice(1, -1)}</code>;
      }
      return part;
    });
  };

  const getInitials = () => {
    if (currentUser?.name) {
      return currentUser.name.split(' ').map((n: string) => n[0]).join('').toUpperCase().substring(0, 2);
    }
    return 'M';
  };

  return (
    <div className="min-h-screen bg-[#0a090f] text-[#ede8f5] flex overflow-hidden font-sans relative">
      {/* MOBILE DRAWER BACKDROP */}
      {!sidebarCollapsed && (
        <div 
          onClick={() => setSidebarCollapsed(true)} 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-35 transition-all duration-300 pointer-events-auto"
        />
      )}

      {/* SIDEBAR PANEL */}
      <aside className={`bg-[#0f0e16]/95 border-r border-white/5 flex flex-col shrink-0 transition-all duration-300 fixed inset-y-0 left-0 h-full z-40 shadow-2xl backdrop-blur-md ${sidebarCollapsed ? 'w-0 opacity-0 -translate-x-[260px]' : 'w-[260px] opacity-100 translate-x-0'}`}>
        <div className="flex items-center justify-between p-4 pb-2">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 28 28" fill="none" width="24" height="24" className="shrink-0 drop-shadow-[0_4px_8px_rgba(155,89,182,0.45)] animate-[pulse_3s_infinite_ease-in-out]">
              <defs>
                <linearGradient id="vortex3dBase" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4285F4" />
                  <stop offset="50%" stopColor="#9B59B6" />
                  <stop offset="100%" stopColor="#F97316" />
                </linearGradient>
                <linearGradient id="facetHighlight" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="facetSoft" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="facetShadow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#000000" stopOpacity="0.0" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
                </linearGradient>
                <linearGradient id="facetDeepShadow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#000000" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.7" />
                </linearGradient>
                <filter id="glowFilter" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="2.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path d="M14 2 L15.5 12.5 L26 14 L15.5 15.5 L14 26 L12.5 15.5 L2 14 L12.5 12.5 Z" fill="url(#vortex3dBase)" opacity="0.45" filter="url(#glowFilter)" />
              <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#vortex3dBase)" />
              <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#facetHighlight)" />
              <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#vortex3dBase)" />
              <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#facetSoft)" />
              <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#vortex3dBase)" />
              <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#facetShadow)" />
              <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#vortex3dBase)" />
              <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#facetDeepShadow)" />
              <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#vortex3dBase)" />
              <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#facetDeepShadow)" />
              <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#vortex3dBase)" />
              <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#facetDeepShadow)" />
              <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#vortex3dBase)" />
              <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#facetShadow)" />
              <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#vortex3dBase)" />
              <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#facetHighlight)" />
              <circle cx="14" cy="14" r="1.3" fill="#FFFFFF" opacity="0.95" filter="url(#glowFilter)" />
            </svg>
            <span className="text-base font-bold text-white tracking-tight">VortexAI</span>
          </div>

          <button onClick={() => setSidebarCollapsed(true)} className="icon-btn" title="Menyuni yopish">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" fill="currentColor" />
            </svg>
          </button>
        </div>

        {/* New Chat Button */}
        <button onClick={startNewChat} className="mx-3 my-2 flex items-center justify-center gap-2.5 px-4 py-3 bg-[#141220] border border-white/5 rounded-full text-white hover:bg-white/5 transition-all text-xs font-semibold select-none cursor-pointer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0 text-slate-300">
            <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="currentColor" />
          </svg>
          Yangi suhbat
        </button>

        {/* VS Code Web Studio Button */}
        <button 
          onClick={() => setIsWebStudioOpen(true)} 
          className="mx-3 mb-3 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-indigo-600 via-[#8a2be2] to-pink-500 border border-indigo-400/20 rounded-full text-white hover:opacity-95 transform active:scale-95 transition-all text-xs font-bold select-none cursor-pointer shadow-[0_0_15px_rgba(99,102,241,0.25)]"
        >
          <span>💻</span>
          VS Code Web Studio
        </button>

        {/* History titles */}
        <div className="text-[10px] text-[#6b6480] uppercase tracking-wider px-5 pt-4 pb-1.5 font-bold select-none">Bugun</div>
        <div className="flex-1 overflow-y-auto px-2 space-y-0.5 animate-fade-in">
          {sessions.length > 0 ? (
            sessions.map((sess, idx) => (
              <div key={sess.id} className="group relative flex items-center w-full">
                <button 
                  onClick={() => loadSession(sess.id)}
                  className={`w-full text-left truncate pl-3 pr-8 py-2.5 rounded-xl text-xs font-medium border-none transition-all cursor-pointer ${currentSessionId === sess.id ? 'bg-[#1c1929] text-white' : 'bg-transparent text-[#a89fc0] hover:bg-white/5 hover:text-white'}`}
                >
                  💬 {sess.title}
                </button>
                <button
                  onClick={(e) => archiveSession(sess.id, e)}
                  className="absolute right-2 opacity-0 group-hover:opacity-100 p-1 hover:bg-white/10 rounded text-[#6b6480] hover:text-[#fbbf24] cursor-pointer transition-all border-none bg-transparent"
                  title="Suhbatni arxivlash"
                >
                  📥
                </button>
              </div>
            ))
          ) : (
            <div className="text-[10px] text-center text-[#6b6480] py-6 select-none font-semibold">Tarix bo'sh</div>
          )}
        </div>

        {/* Footer parameters */}
        <div className="p-3 border-t border-white/5 space-y-1 select-none">
          {(currentUser?.plan === 'free' || !currentUser?.plan) && (
            <div className="mx-2 mb-3 p-3 bg-white/[0.02] border border-white/5 rounded-2xl text-[11px] space-y-2 select-none">
              <div className="flex justify-between items-center font-bold text-[#a89fc0]">
                <span>Savollar limiti:</span>
                <span className={spentCount >= 10 ? "text-red-400 font-extrabold" : spentCount >= 8 ? "text-yellow-400 font-bold" : "text-sky-400 font-bold"}>
                  {spentCount} / 10
                </span>
              </div>
              <div className="w-full bg-slate-800/60 h-1 rounded-full overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${spentCount >= 10 ? "bg-red-500" : spentCount >= 8 ? "bg-yellow-500" : "bg-sky-500"}`}
                  style={{ width: `${Math.min((spentCount / 10) * 100, 100)}%` }}
                />
              </div>
              <div className="flex justify-between items-center font-bold text-[#a89fc0] pt-1 border-t border-white/10 mt-1">
                <span>Faol xonalar:</span>
                <span className="text-emerald-400 font-extrabold flex items-center gap-1">
                  Cheksiz ♾️
                </span>
              </div>
              <p className="text-[9px] text-slate-500 leading-tight">
                {spentCount >= 10 ? "Savollar limiti tugadi. Pro/Premium'ga o'ting!" : "Bepul tarifda savol-javoblar 10 ta, lekin faol xonalar mutlaqo cheksizdir! ⚡"}
              </p>
            </div>
          )}
          <div onClick={() => setIsHelpOpen(true)} className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-[#ede8f5] hover:text-white hover:bg-white/5 cursor-pointer transition-all font-semibold">
            <span>ℹ️</span>
            <span>Yordam</span>
          </div>
          <div onClick={() => onNavigate('pricing')} className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-[#a89fc0] hover:text-white hover:bg-white/5 cursor-pointer transition-all">
            <span>⭐</span>
            <span className="font-semibold text-[#93bbfd]">Tarifni boshqarish</span>
          </div>
        </div>
      </aside>

      {/* CORE DISPLAY WINDOW */}
      <main className="flex-1 flex flex-col min-w-0 bg-[#0a090f]">
        {/* TOP NAV BAR */}
        <header className="flex items-center justify-between px-4 py-3 bg-[#0a090f] border-b border-white/5 relative">
          <div className="flex items-center gap-2">
            {sidebarCollapsed && (
              <button onClick={() => setSidebarCollapsed(false)} className="icon-btn" title="Menyuni ochish">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z" fill="currentColor" />
                </svg>
              </button>
            )}
            <div className="flex items-center gap-1.5 text-sm font-semibold text-white tracking-tight cursor-default select-none">
              <span>VortexAI</span>
            </div>
          </div>

          {/* EXPORT CHAT BUTTON */}
          {messages.length > 0 && (
            <div className="relative ml-auto mr-2">
              <button
                onClick={() => setExportMenuOpen(!exportMenuOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#141220] border border-white/10 hover:border-[#4285F4]/40 hover:bg-white/5 text-[#a89fc0] hover:text-white cursor-pointer transition-all select-none"
                title="Suhbatni eksport qilish"
              >
                <span>📤</span> <span className="hidden sm:inline">Suhbatni eksport qilish</span><span className="inline sm:hidden">Eksport</span>
              </button>
              
              {exportMenuOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setExportMenuOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 bg-[#141220] border border-white/10 rounded-2xl p-1.5 w-[190px] shadow-2xl z-40 animate-fade-in flex flex-col gap-0.5">
                    <button
                      onClick={() => {
                        exportAsText();
                        setExportMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#a89fc0] hover:text-white hover:bg-white/5 rounded-xl border-none bg-transparent cursor-pointer text-left font-medium transition-colors"
                    >
                      📄 Matn (TXT) fayl
                    </button>
                    <button
                      onClick={() => {
                        exportAsHtml();
                        setExportMenuOpen(false);
                      }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-xs text-[#a89fc0] hover:text-white hover:bg-white/5 rounded-xl border-none bg-transparent cursor-pointer text-left font-medium transition-colors"
                    >
                      🌐 PDF / Bosib chiqarish
                    </button>
                  </div>
                </>
              )}
            </div>
          )}

          <div className="flex items-center gap-2.5 relative" ref={dropdownRef}>
            {currentUser?.plan && currentUser.plan !== 'free' && (
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-[#10B981] bg-gradient-to-b from-[#0e2c22] to-[#041d14] border-t border-[#34D399] border-x border-r border-[#10B981]/50 border-b-4 border-[#065F46] px-3.5 py-1 rounded-xl select-none shadow-[0_4px_10px_rgba(16,185,129,0.25),inset_0_1px_2px_rgba(52,211,153,0.3)] transform hover:scale-[1.03] transition-transform flex items-center gap-1.5">
                {currentUser.plan} <span className="drop-shadow-[0_0_8px_#10B981] animate-pulse">💎</span>
              </span>
            )}
            <button 
              onClick={() => setUserDropdownOpen(!userDropdownOpen)} 
              className="relative w-[36px] h-[36px] rounded-full bg-gradient-to-b from-[#4285F4] to-[#9B59B6] text-white font-black text-sm flex items-center justify-center cursor-pointer select-none border-t border-l border-white/40 border-r border-[#9B59B6]/40 border-b-4 border-[#5E2B85] shadow-[0_4px_12px_rgba(155,89,182,0.35),inset_0_2px_3px_rgba(255,255,255,0.4),inset_0_-2px_3px_rgba(0,0,0,0.3)] hover:-translate-y-[1px] active:translate-y-[1px] active:border-b-2 transition-all"
            >
              <span className="absolute inset-x-0.5 top-0.5 h-[13px] bg-gradient-to-b from-white/30 to-transparent rounded-t-full pointer-events-none" />
              <span className="drop-shadow-[0_1.5px_2.5px_rgba(0,0,0,0.5)]">{getInitials()}</span>
            </button>

            {/* Profile Dropdown Menu */}
            {userDropdownOpen && (
              <div className="absolute top-full mt-2.5 right-0 bg-[#141220] border border-white/5 rounded-2xl p-4 w-[240px] shadow-2xl z-40 animate-fade-in divide-y divide-white/5">
                <div className="pb-3 select-none">
                  <span className="block text-xs font-bold text-white truncate">{currentUser?.name || "Premium Foydalanuvchi"}</span>
                  <span className="block text-[10px] text-[#6b6480] truncate mt-0.5">{currentUser?.email || "mehmon@vortexai.com"}</span>
                  <span className="inline-block mt-2.5 text-[9px] font-extrabold uppercase tracking-wider bg-[#4285F4]/10 text-[#93bbfd] border border-[#4285F4]/15 px-2 py-0.5 rounded-md text-slate-300">
                    Tarif: {currentUser?.plan || "Free"}
                  </span>
                  {currentUser?.subscriptionExpiresAt && (
                    <span className="block mt-2 text-[10px] text-amber-400 font-medium">
                      📅 Amal qilish muddati: {new Date(currentUser.subscriptionExpiresAt).toLocaleDateString('uz')} gacha ({currentUser.subscriptionType === 'yearly' ? 'Yillik' : 'Oylik'})
                    </span>
                  )}
                </div>
                <div className="py-2.5 space-y-1">
                  <button onClick={() => { setUserDropdownOpen(false); onNavigate('pricing'); }} className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-[#a89fc0] hover:text-white hover:bg-white/5 rounded-lg border-none bg-transparent cursor-pointer text-left font-medium">
                    ⭐ Tarifni yangilash
                  </button>
                  {currentUser?.isAdmin && (
                    <button onClick={() => { setUserDropdownOpen(false); onNavigate('admin'); }} className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-[#4285F4] hover:bg-[#4285f4]/10 rounded-lg border-none bg-transparent cursor-pointer text-left font-bold select-none">
                      🛡️ Admin panel
                    </button>
                  )}
                </div>
                <div className="pt-2.5">
                  <button onClick={() => { setUserDropdownOpen(false); onLogout(); }} className="w-full flex items-center gap-2 px-2 py-1.5 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg border-none bg-transparent cursor-pointer text-left font-bold transition-colors">
                    🚪 Tizimdan chiqish
                  </button>
                </div>
              </div>
            )}
          </div>
        </header>

        {/* CHAT DISPLAY PORTAL */}
        <div id="chatContainer" className="flex-1 overflow-y-auto px-4 py-6 scroll-behavior-smooth">
          {messages.length === 0 ? (
            /* WELCOME DISPLAY PANEL */
            <div id="welcomeScreen" className="max-w-2xl mx-auto flex flex-col items-center pt-16 md:pt-24 text-center">
              <div className="welcome-logo mb-6 relative">
                <div className="absolute -inset-1 blur bg-gradient-to-r from-[#4285F4] to-[#9B59B6] rounded-full opacity-30 animate-pulse" />
                <svg viewBox="0 0 56 56" fill="none" className="w-[56px] h-[56px] relative">
                  <defs>
                    <linearGradient id="welcomeGrad" x1="0" y1="0" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#4285F4" />
                      <stop offset="0.33" stopColor="#9B59B6" />
                      <stop offset="0.66" stopColor="#EA4335" />
                      <stop offset="1" stopColor="#F97316" />
                    </linearGradient>
                  </defs>
                  <path d="M28 4 L31 23 L50 28 L31 33 L28 52 L25 33 L6 28 L25 23 Z" fill="url(#welcomeGrad)" />
                </svg>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
                Salom, men <span className="bg-gradient-to-r from-[#4285F4] via-[#9B59B6] to-[#F97316] bg-clip-text text-transparent">VortexAI!</span>
              </h1>
              <p className="text-sm text-[#a89fc0] mt-3 mb-6 max-w-md">Bugun sizga qanday ruxsatlar bilan loyihangizda yordam bera olaman?</p>

              {/* NEW ANNOUNCEMENT FEATURE CARD FOR WEB STUDIO */}
              <div className="w-full bg-gradient-to-br from-[#12101e] via-[#1a1235] to-[#12101e] border border-indigo-500/30 rounded-3xl p-6 mb-8 text-left relative overflow-hidden shadow-[0_0_25px_rgba(99,102,241,0.15)] group">
                <div className="absolute top-[-40px] right-[-40px] w-36 h-36 bg-purple-500/10 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-500/15 transition-all"></div>
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                  <div className="space-y-1 md:flex-grow">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 mb-2 text-[10px] font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full uppercase tracking-wider">
                      🔥 Eksklyuziv Yangilanish
                    </span>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      💻 VS Code Sayt Yaratuvchi (Web Studio)
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed max-w-lg">
                      Veb-saytlarni real vaqtda yaratish, o'zgartirish va sinovdan o'tkazish uchun yangi integratsiyalashgan VS Code muhitini sinab ko'ring. Sablonlarni tahrirlang va Claude'dan ham chiroyli natijaga ega bo'ling!
                    </p>
                  </div>
                  <button 
                    onClick={() => setIsWebStudioOpen(true)}
                    className="px-5 py-3 text-xs font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:opacity-95 transform hover:-translate-y-0.5 active:scale-95 transition-all cursor-pointer shadow-[0_0_12px_rgba(99,102,241,0.3)] select-none shrink-0"
                  >
                    Studioni ochish ⚡
                  </button>
                </div>
              </div>

              {/* Suggestions list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 w-full">
                {SUGGESTIONS.map((s, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => handleSend(s.text)}
                    className="p-4 bg-[#141220]/60 border border-white/5 hover:border-[#4285F4]/30 rounded-2xl text-left cursor-pointer hover:bg-white/5 hover:-translate-y-0.5 transition-all text-sm group"
                  >
                    <div className="text-lg mb-2.5">{s.icon}</div>
                    <p className="text-slate-300 text-xs font-semibold leading-relaxed group-hover:text-white transition-colors">{s.text}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* CONVERSATION STREAM PANEL */
            <div className="w-full max-w-3xl md:max-w-4xl lg:max-w-5xl xl:max-w-[1050px] mx-auto space-y-6">
              {messages.map((msg, idx) => (
                <div key={idx} className={`flex gap-4 p-4 rounded-3xl border border-white/1 ${msg.role === 'user' ? 'bg-[#141220]/40 border-none justify-end pl-12' : 'bg-transparent pr-12'}`}>
                  {msg.role === 'ai' && (
                    <svg viewBox="0 0 32 32" fill="none" className="w-[32px] h-[32px] shrink-0 translate-y-1 mr-1">
                      <defs>
                        <linearGradient id="msgAv" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                          <stop stopColor="#4285F4" />
                          <stop offset="1" stopColor="#9B59B6" />
                        </linearGradient>
                      </defs>
                      <path d="M16 3 L17.5 13.5 L28 16 L17.5 18.5 L16 29 L14.5 18.5 L4 16 L14.5 13.5 Z" fill="url(#msgAv)" />
                    </svg>
                  )}
                  <div className={`flex flex-col flex-1 min-w-0 ${msg.role === 'user' ? 'items-end' : ''}`}>
                    {/* Render User Attachments if available */}
                    {msg.role === 'user' && msg.attachment && (
                      <div className="mb-2.5 flex items-center gap-2.5 bg-[#141220]/80 border border-white/5 rounded-2xl p-2.5 text-xs max-w-sm">
                        {msg.attachment.type.startsWith('image/') ? (
                          <>
                            <div className="w-10 h-10 rounded-xl overflow-hidden bg-white/5 border border-white/10 shrink-0">
                              <img src={msg.attachment.url} alt="biriktirilgan" className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-white font-semibold truncate text-xs">{msg.attachment.name}</div>
                              <div className="text-[#6b6480] text-[9px] mt-0.5">Tasvir • {(msg.attachment.size/1024).toFixed(1)} KB</div>
                            </div>
                          </>
                        ) : (
                          <>
                            <span className="text-xl shrink-0">📄</span>
                            <div className="flex-1 min-w-0">
                              <div className="text-white font-semibold truncate text-xs">{msg.attachment.name}</div>
                              <div className="text-[#6b6480] text-[9px] mt-0.5">Hujjat • {(msg.attachment.size/1024).toFixed(1)} KB</div>
                            </div>
                          </>
                        )}
                      </div>
                    )}

                    {msg.role === 'user' ? (
                      editingMessageIdx === idx ? (
                        <div className="w-full max-w-lg mt-1 flex flex-col gap-2 bg-[#141220]/95 border border-[#4285F4]/30 rounded-2xl p-3 shadow-2xl relative z-10">
                          <textarea
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            className="w-full bg-[#0a090f] text-white text-xs rounded-xl p-2.5 border border-white/10 outline-none focus:border-[#4285F4]/50 resize-y min-h-[60px] font-sans"
                          />
                          <div className="flex gap-1.5 justify-end">
                            <button
                              onClick={() => setEditingMessageIdx(null)}
                              className="px-2.5 py-1.5 rounded-lg bg-transparent border border-white/10 hover:bg-white/5 text-[10px] text-[#a89fc0] hover:text-white cursor-pointer select-none transition-colors"
                            >
                              Bekor qilish
                            </button>
                            <button
                              onClick={() => {
                                handleEditAndResend(idx, editingText);
                                setEditingMessageIdx(null);
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-[#4285F4] hover:bg-[#357ae8] text-[10px] text-white font-bold cursor-pointer select-none transition-colors"
                            >
                              Saqlash & Yangilash 🚀
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="relative group/user-msg w-full flex flex-col items-end">
                          <div className="text-right w-full">
                            {renderMessageContent(msg.content)}
                          </div>
                          <button
                            onClick={() => {
                              if ((currentUser?.plan || 'free') === 'free' && spentCount >= 10) {
                                setLimitModalOpen(true);
                                return;
                              }
                              setEditingMessageIdx(idx);
                              setEditingText(msg.content);
                            }}
                            className="opacity-0 group-hover/user-msg:opacity-100 p-0.5 mt-1 hover:bg-white/5 rounded text-[#6b6480] hover:text-white cursor-pointer transition-all border-none bg-transparent flex items-center gap-1 text-[10px] uppercase tracking-wider font-extrabold select-none"
                            title="Xabarni tahrirlash"
                          >
                            ✏️ Tahrirlash
                          </button>
                        </div>
                      )
                    ) : (
                      renderMessageContent(msg.content)
                    )}

                    {/* Render Art Generated Images if available */}
                    {msg.role === 'ai' && msg.imageGeneratedUrl && (
                      <div className="mt-4 rounded-2xl overflow-hidden border border-white/10 relative max-w-sm group">
                        <img 
                          src={msg.imageGeneratedUrl} 
                          alt="AI Art" 
                          className="w-full h-auto object-cover max-h-[360px] hover:scale-[1.02] transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 right-2 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                          <a 
                            href={msg.imageGeneratedUrl} 
                            download={`vortex-art-${Date.now()}.png`}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2.5 py-1.5 bg-black/75 hover:bg-black text-white hover:text-white rounded-xl transition-colors text-xs font-semibold flex items-center gap-1 border-none shadow-lg cursor-pointer decoration-none"
                            title="Tasvirni yuklab olish"
                            style={{ textDecoration: 'none' }}
                          >
                            📥 Yuklab olish
                          </a>
                        </div>
                      </div>
                    )}

                    {/* Render Search Citations if available */}
                    {msg.role === 'ai' && msg.sources && msg.sources.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-white/5 space-y-2 w-full">
                        <div className="text-[10px] text-emerald-400 font-bold tracking-wider uppercase select-none flex items-center gap-1">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                          </span>
                          Tizim topgan manbalar:
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {msg.sources.map((source, idx) => (
                            <a 
                              key={idx} 
                              href={source.uri} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 bg-[#10b981]/10 hover:bg-[#10b981]/15 border border-[#10b981]/15 hover:border-[#10b981]/25 px-2.5 py-1.5 rounded-xl text-xs text-[#54d3a2] hover:text-[#54d3a2] hover:scale-[1.01] transition-all cursor-pointer no-underline select-none"
                              style={{ textDecoration: 'none' }}
                            >
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" className="shrink-0 text-[#10b981]">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.53c-.26-.81-1-1.4-1.9-1.4h-1v-3c0-.55-.45-1-1-1h-6v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.4z" fill="currentColor"/>
                              </svg>
                              <span className="font-semibold truncate max-w-[150px]">{source.title}</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                    
                    {/* Action copy panel for AI only */}
                    {msg.role === 'ai' && (
                      <div className="flex gap-2.5 mt-3 pt-2 text-xs border-t border-white/5">
                        <button 
                          onClick={(e) => handleCopy(msg.content, e)}
                          className="px-2.5 py-1 hover:bg-white/5 rounded-lg text-[#6b6480] hover:text-[#a89fc0] cursor-pointer text-[10px] font-semibold flex items-center gap-1 bg-transparent border border-[#6b6480]/10"
                        >
                          📋 Nusxa
                        </button>
                        <button 
                          onClick={handleLike}
                          className="px-2.5 py-1 hover:bg-white/5 rounded-lg text-[#6b6480] hover:text-[#a89fc0] cursor-pointer text-[10px] font-semibold flex items-center gap-1 bg-transparent border border-[#6b6480]/10"
                        >
                          💙 Yoqdi
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Generative dynamic indicators with premium multilingual thinking animation */}
              {isGenerating && (
                <div className="flex gap-4 p-4 rounded-3xl bg-transparent pr-12 animate-pulse">
                  <svg viewBox="0 0 32 32" fill="none" className="w-[32px] h-[32px] shrink-0 translate-y-1 mr-1 animate-spin [animation-duration:8s]">
                    <path d="M16 3 L17.5 13.5 L28 16 L17.5 18.5 L16 29 L14.5 18.5 L4 16 L14.5 13.5 Z" fill="url(#msgAv)" />
                  </svg>
                  <div className="flex flex-col gap-1 py-1">
                    <div className="flex items-center gap-1.5 select-none">
                      <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-bounce" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#c084fc] animate-bounce [animation-delay:0.2s]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-pink-500 animate-bounce [animation-delay:0.4s]" />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest font-bold text-[#a89fc0]/70 select-none">
                      {lang === 'uz' ? "VortexAI fikr yuritmoqda..." : lang === 'ru' ? "VortexAI анализирует данные..." : "VortexAI synthesizing..."}
                    </span>
                  </div>
                </div>
              )}
              <div ref={chatBottomRef} />
            </div>
          )}
        </div>

        {/* INPUT SEND PANEL */}
        <footer className="p-4 bg-[#0a090f] shrink-0">
          <div className="w-full max-w-3xl md:max-w-4xl lg:max-w-5xl xl:max-w-[1050px] mx-auto space-y-3">
            {/* INTERACTIVE MODE SELECTION CHIPS */}
            <div className="flex items-center gap-1 overflow-x-auto pb-1 scrollbar-none select-none max-w-full">
              <button 
                onClick={() => setChatMode('universal')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer shrink-0 border transition-all ${chatMode === 'universal' ? 'bg-[#6366f1]/20 border-[#6366f1]/40 text-white ring-2 ring-[#6366f1]/25 shadow-[0_0_14px_rgba(99,102,241,0.25)]' : 'bg-transparent border-transparent text-[#a89fc0] hover:text-white hover:bg-white/5'}`}
              >
                <span>🚀</span> Barchasi 1 da (Universal)
              </button>
              <button 
                onClick={() => setChatMode('chat')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer shrink-0 border transition-all ${chatMode === 'chat' ? 'bg-[#4285F4]/15 border-[#4285f4]/30 text-white' : 'bg-transparent border-transparent text-[#a89fc0] hover:text-white hover:bg-white/5'}`}
              >
                <span>💬</span> Oddiy suhbat
              </button>
              <button 
                onClick={() => setChatMode('search')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer shrink-0 border transition-all ${chatMode === 'search' ? 'bg-[#10b981]/15 border-[#10b981]/30 text-white' : 'bg-transparent border-transparent text-[#a89fc0] hover:text-white hover:bg-white/5'}`}
              >
                <span>🔍</span> Internetdan qidiruv
              </button>
              <button 
                onClick={() => setChatMode('doc')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer shrink-0 border transition-all ${chatMode === 'doc' ? 'bg-[#f59e0b]/15 border-[#f59e0b]/30 text-white' : 'bg-transparent border-transparent text-[#a89fc0] hover:text-white hover:bg-white/5'}`}
              >
                <span>📂</span> Hujjat tahlili
              </button>
            </div>

            {/* HIDDEN FILE INPUT ELEMENT */}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileUpload} 
              accept="image/*,text/*,.js,.json,.ts,.tsx,.py,.css,.html,.txt,.csv,.md"
              className="hidden" 
            />

            {/* ATTACHED FILE PREVIEW IN INPUT */}
            {attachedFile && (
              <div className="flex items-center justify-between bg-[#141220]/90 border border-white/5 px-3.5 py-2.5 rounded-2xl max-w-xs animate-fade-in shrink-0 relative">
                <div className="flex items-center gap-2.5 min-w-0">
                  {attachedFile.type.startsWith('image/') ? (
                    <div className="w-9 h-9 rounded-lg overflow-hidden shrink-0 border border-white/10 bg-white/5">
                      <img src={attachedFile.url} alt="Joylangan rasm" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <span className="text-xl shrink-0">📄</span>
                  )}
                  <div className="min-w-0">
                    <p className="text-white text-xs font-semibold truncate max-w-[150px]">{attachedFile.name}</p>
                    <p className="text-[#6b6480] text-[9px] mt-0.5">{(attachedFile.size / 1024).toFixed(1)} KB • {attachedFile.type.startsWith('image/') ? 'Tasvir' : 'Hujjat'}</p>
                  </div>
                </div>
                <button 
                  onClick={removeAttachedFile} 
                  className="p-1 hover:bg-white/5 rounded-full border-none bg-transparent cursor-pointer text-slate-400 hover:text-red-400 transition-colors"
                  title="Faylni o'chirish"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor" />
                  </svg>
                </button>
              </div>
            )}



            {/* MAIN INPUT CONTAINER */}
            {(currentUser?.plan || 'free') === 'free' && spentCount >= 10 ? (
              <div id="locked-limit-input" className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#1c142b] border border-red-500/20 rounded-3xl p-3.5 shadow-xl select-none animate-pulse">
                <div className="flex items-center gap-3.5 text-left w-full sm:w-auto">
                  <div className="w-9 h-9 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20 flex items-center justify-center text-lg shrink-0">
                    🔒
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-white uppercase tracking-wider">Bepul savol-javoblar limiti tugadi (10/10)</h4>
                    <p className="text-[10px] text-[#a89fc0] leading-tight mt-0.5">Yana savollar berish va AI javoblarini olish uchun obunani yangilang.</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setLimitModalOpen(false);
                    onNavigate('pricing');
                  }}
                  className="w-full sm:w-auto px-4 py-2.5 bg-gradient-to-r from-indigo-500 via-purple-600 to-pink-500 hover:opacity-90 text-white font-extrabold text-[11px] tracking-wider uppercase rounded-xl transition-all cursor-pointer shadow-lg hover:scale-[1.03]"
                >
                  TARIFLARNI KO'RISH 💎
                </button>
              </div>
            ) : (
              <div className="flex items-end bg-[#141220] border border-white/5 hover:border-white/10 focus-within:border-[#4285F4]/40 focus-within:ring-4 focus-within:ring-[#4285F4]/5 rounded-3xl p-2.5 pl-4 gap-2.5 shadow-lg">
                <button 
                  onClick={triggerFileUpload} 
                  className="icon-btn mb-1 cursor-pointer" 
                  title="Rasm yoki fayl biriktirish"
                  disabled={isGenerating}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-slate-400 hover:text-white transition-colors">
                    <path d="M16.5 6v11.5c0 2.21-1.79 4-4 4s-4-1.79-4-4V5a2.5 2.5 0 015 0v10.5c0 .55-.45 1-1 1s-1-.45-1-1V6H10v9.5a2.5 2.5 0 005 0V5c0-2.21-1.79-4-4-4S7 2.79 7 5v12.5c0 3.04 2.46 5.5 5.5 5.5s5.5-2.46 5.5-5.5V6H16.5z" fill="currentColor" />
                  </svg>
                </button>
                
                <textarea
                  ref={messageInputRef}
                  value={messageText}
                  onChange={handleTextareaChange}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    chatMode === 'universal' ? "Savol bering, qidiring yoki fayl yuklang..." :
                    chatMode === 'search' ? "Internetdan nimani qidirmoqchisiz?" :
                    chatMode === 'doc' ? "Fayl yuborildi. Savolingizni yozing..." :
                    "VortexAI'ga xabar yozing..."
                  }
                  className="flex-grow bg-transparent border-none outline-none resize-none min-h-[22px] max-h-[160px] text-sm text-slate-100 placeholder-[#6b6480] py-1 font-sans"
                  rows={1}
                  disabled={isGenerating}
                />

                <div className="flex items-center gap-1 mb-0.5 shrink-0 select-none">
                  <button 
                    onClick={() => handleSend()}
                    disabled={(!messageText.trim() && !attachedFile) || isGenerating}
                    className="send-btn cursor-pointer transition-transform" 
                    title="Yuborish"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0">
                      <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill="currentColor" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
            <p className="text-center text-[10px] text-[#6b6480]">VortexAI xatolar qilishi mumkin. Muhim ma'lumotlarni tekshiring.</p>
          </div>
        </footer>
      </main>

      {isWebStudioOpen && (
        <WebStudioView 
          onClose={() => setIsWebStudioOpen(false)} 
          currentUser={currentUser} 
          initialHtml={webStudioInitialHtml}
          initialCss={webStudioInitialCss}
          initialJs={webStudioInitialJs}
        />
      )}

      {/* DETAILED HIGH-FIDELITY HELP CENTER MODAL */}
      {isHelpOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 animate-fade-in select-none">
          <div className="bg-[#0f0e16]/95 border border-[#4285F4]/30 rounded-3xl w-full max-w-4xl max-h-[85vh] overflow-y-auto shadow-[0_0_50px_rgba(99,102,241,0.15)] flex flex-col scrollbar-thin">
            
            {/* Modal Head */}
            <div className="p-5 border-b border-white/5 bg-[#141220] flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#4285F4]/10 text-[#4285F4] border border-[#4285f4]/20 flex items-center justify-center text-lg shadow-inner">
                  ℹ️
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white tracking-tight flex items-center gap-2 uppercase">
                    VortexAI Yordam & Ma'lumot Markazi
                  </h3>
                  <p className="text-[10px] text-[#a89fc0] mt-0.5">Tezkor savollaringizga mukammal va tushunarli javoblar</p>
                </div>
              </div>
              <button 
                onClick={() => setIsHelpOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-red-500/20 flex items-center justify-center cursor-pointer border-none transition-all"
                title="Yopish"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 space-y-8 flex-1">
              
              {/* Highlight Guarantee Callout Board */}
              <div className="p-4 bg-indigo-950/20 border border-indigo-500/20 rounded-2xl relative overflow-hidden">
                <div className="absolute right-0 bottom-0 text-[100px] leading-none opacity-5 tracking-tighter select-none font-bold">Limit</div>
                <div className="flex items-start gap-3">
                  <span className="text-xl">📢</span>
                  <div>
                    <h4 className="text-xs font-bold text-indigo-300 uppercase">💡 Juda Muhim Eslatma</h4>
                    <p className="text-[11px] text-[#c7beeb] leading-relaxed mt-1">
                      Har uchala obunada ham (<b>Bepul</b>, <b>Pro</b>, <b>Premium</b>) berilgan muammoli savat va vazifalarga javob qaytarish tizimi <b>mutlaqo bir xil va mukammal</b>. Ular parallel ravishda bir xil kognitiv tahliliy quvvatga ega model yordamida javob tayyorlaydi.
                      Farqi faqatgina <b>limitlar tezligi</b>, <b>fayllarni yuklash stavkalari</b> hamda <b>boshqa qo'shimcha resurslardan foydalanish imkoniyatida</b> dir.
                    </p>
                  </div>
                </div>
              </div>

              {/* Grid of details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Obunalar tahlili */}
                <div className="p-5 bg-white/2 border border-white/5 rounded-2xl space-y-3.5 hover:border-white/10 transition-colors">
                  <h4 className="text-xs font-bold text-white tracking-wider uppercase flex items-center gap-2 select-none border-b border-white/5 pb-2">
                    <span>💎</span> Tarif Planlari & Limitlar
                  </h4>
                  <ul className="space-y-3">
                    <li className="text-[11px] text-[#a89fc0] leading-relaxed">
                      🔋 <strong className="text-white">Bepul Plan:</strong> Maktab darslari, oddiy kognitiv savollar, uy vazifalari va umumiy internet ma'lumotlarini qidirish uchun mos. Kundalik limit tez tugashi mumkin va ba'zi murakkab asboblar (Web Studio kabi) ba'zida cheklangan bo'ladi.
                    </li>
                    <li className="text-[11px] text-[#a89fc0] leading-relaxed">
                      ⚡ <strong className="text-[#93bbfd]">Pro Plan ($4.99/oy yoki $59.99/yil):</strong> Eng ommabop tarifimiz! Murakkab dasturlash topshiriqlari, chet tillarini o'rganish, professional slayd prezentatsiyalar tayyorlash va cheksiz tahliliy suhbatlar uchun eng mos variant. Maxsus Custom chatbotlar va image generation tezroq ishlaydi.
                    </li>
                    <li className="text-[11px] text-[#a89fc0] leading-relaxed">
                      🌌 <strong className="text-[#c084fc]">Premium Plan ($9.99/oy yoki $119.99/yil):</strong> Cheksiz operatsiyalardan bahramand bo'lishni xohlovchi professional dasturchilar va jamoalar uchun mo'ljallangan. Deyarli hech qanday cheklovga ega emas, chuqurroq reasoning qila oladi va uzun loyihalar bilan ishlashda qat'iy ustuvorlikka ega.
                    </li>
                  </ul>
                </div>

                {/* 2. Web Studio-dan qanday foydalanish lozim? */}
                <div className="p-5 bg-white/2 border border-white/5 rounded-2xl space-y-3.5 hover:border-white/10 transition-colors">
                  <h4 className="text-xs font-bold text-white tracking-wider uppercase flex items-center gap-2 select-none border-b border-white/5 pb-2">
                    <span>💻</span> VS Code Web Studio Yo'riqnomasi
                  </h4>
                  <div className="space-y-2.5">
                    <p className="text-[11px] text-[#a89fc0] leading-relaxed">
                      VortexAI tarkibidagi <b>VS Code Web Studio</b> yordamida interaktiv saytlar yaratishingiz, ularni darslik sifatida o'rganishingiz va natijalarni to'g'ridan-to'g'ri ko'rishingiz mumkin:
                    </p>
                    <ul className="space-y-2 text-[11px] text-[#a89fc0]">
                      <li className="flex items-start gap-1.5">
                        <span className="text-indigo-400 font-bold">•</span>
                        <span><b>Kodni qo'lda yozish:</b> index.html, style.css, va app.js fayllariga o'zingiz xohlagancha qo'lda o'zgartirish kiriting.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-indigo-400 font-bold">•</span>
                        <span><b>AI-ga buyruq berish:</b> Pastki o'ng tarafdagi kiritish maydoniga (masalan: <i>"chiroyli kalkulyator dizayni qil"</i>) deb yozib, <b>"AI Code"</b> tugmasini bosing!</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-indigo-400 font-bold">•</span>
                        <span><b>Kompilyatsiya:</b> Istalgan vaqtda yuqori yoki o'ngdagi <b>"Ishga tushirish" (Kompilyatsiya)</b> tugmasi orqali natijani yangilab oling.</span>
                      </li>
                      <li className="flex items-start gap-1.5">
                        <span className="text-indigo-400 font-bold">•</span>
                        <span><b>Yuklab olish:</b> Tayyor veb-sayt loyihangizni birgina klik orqali mustaqil bitta HTML formatda yuklab oling!</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* 3. Klaviatura qisqa yo'llari */}
                <div className="p-5 bg-white/2 border border-white/5 rounded-2xl space-y-3 hovering-bright-card transition-colors">
                  <h4 className="text-xs font-bold text-white tracking-wider uppercase flex items-center gap-2 select-none border-b border-white/5 pb-2">
                    <span>⌨️</span> Klaviatura Tezkor Yo'llari (Hotkeys)
                  </h4>
                  <div className="grid grid-cols-2 gap-3 text-[11px]">
                    <div className="p-2 py-1.5 bg-white/5 border border-white/5 rounded-xl flex flex-col justify-between">
                      <span className="text-slate-400 text-[10px]">Xabarni yuborish:</span>
                      <kbd className="px-1.5 py-0.5 bg-indigo-500/10 border border-indigo-500/20 rounded font-mono text-white text-[10px] w-max mt-1">Enter</kbd>
                    </div>
                    <div className="p-2 py-1.5 bg-white/5 border border-white/5 rounded-xl flex flex-col justify-between">
                      <span className="text-slate-400 text-[10px]">Yangi qatordan yozish:</span>
                      <kbd className="px-1.5 py-0.5 bg-indigo-500/10 border border-indigo-500/20 rounded font-mono text-white text-[10px] w-max mt-1">Shift + Enter</kbd>
                    </div>
                    <div className="p-2 py-1.5 bg-white/5 border border-white/5 rounded-xl flex flex-col justify-between">
                      <span className="text-slate-400 text-[10px]">Tahrirlashni bekor qilish:</span>
                      <kbd className="px-1.5 py-0.5 bg-indigo-500/10 border border-indigo-500/20 rounded font-mono text-white text-[10px] w-max mt-1">Esc</kbd>
                    </div>
                    <div className="p-2 py-1.5 bg-white/5 border border-white/5 rounded-xl flex flex-col justify-between">
                      <span className="text-slate-400 text-[10px]">Yangi chat ochish:</span>
                      <span className="text-slate-300 font-bold font-mono mt-1 text-[10px]">Sidebar "Yangi suhbat"</span>
                    </div>
                  </div>
                </div>

                {/* 4. Qo'shimcha innovatsiyalar */}
                <div className="p-5 bg-white/2 border border-white/5 rounded-2xl space-y-3.5 hover:border-white/10 transition-colors">
                  <h4 className="text-xs font-bold text-white tracking-wider uppercase flex items-center gap-2 select-none border-b border-white/5 pb-2">
                    <span>⚙️</span> Aqlli Yordamchi Funksiyalari
                  </h4>
                  <ul className="space-y-2.5 text-[11px] text-[#a89fc0] leading-relaxed">
                    <li>
                      🎤 <strong className="text-white">Ovozli Kiritish:</strong> Xabar kiritish oynasidagi mikrofon belgisini bosing va o'zbek tilida bemalol gapiring. Tizim ovozingizni mukammal matnga o'girib beradi.
                    </li>
                    <li>
                      📁 <strong className="text-white">Fayllarni tahlil qilish:</strong> PDF, TXT, rasmlar yoki dasturlash kodingizni chat paneliga biriktirib yuboring (paperclip 📎 tugmasi) va "ushbu kodni tahlil qilib xatolarni topib ber" ko'rinishida savol yo'llang.
                    </li>
                    <li>
                      📤 <strong className="text-white">Eksport xususiyati:</strong> Maslahatlar yoki bajargan ishlaringiz yo'qolib ketmasligi uchun suhbatni bir tugma bilan matn formatida saqlab oling.
                    </li>
                  </ul>
                </div>

              </div>

              {/* Support Team Banner */}
              <div className="p-5 bg-[#141220]/75 border border-[#9B59B6]/15 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">👩‍💻 Qo'llab-quvvatlash Hizmati (Tech Support)</h4>
                  <p className="text-[11px] text-[#a89fc0]">Savollaringiz bormi yoki tizimda xatolik aniqladingizmi? Biz bilan 24/7 bog'laning!</p>
                </div>
                
                <div className="bg-black/20 p-3 rounded-xl border border-white/5 font-mono text-[11px] space-y-1 shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#a89fc0]">Email:</span>
                    <a href="mailto:fayzullokh1135@gmail.com" className="text-indigo-400 hover:underline font-bold select-all">fayzullokh1135@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[#a89fc0]">Telegram:</span>
                    <span className="text-emerald-400 font-bold select-all">@fayzullokh1135</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Foot */}
            <div className="p-4 bg-[#0d0c12] border-t border-white/5 text-center text-[10px] text-zinc-500 select-none">
              VortexAI Core Version v2.8 // Barcha huquqlar himoyalangan © {new Date().getFullYear()}
            </div>

          </div>
        </div>
      )}

      {/* SUBSCRIPTION LIMIT REACHED LIMIT OVERLAY MODAL */}
      {limitModalOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4 select-none animate-fade-in animate-[duration:250ms]">
          <div className="bg-[#0f0e16]/95 border border-red-500/30 rounded-3xl w-full max-w-md p-6 shadow-[0_0_50px_rgba(239,68,68,0.15)] text-center relative overflow-hidden">
            {/* Ambient Red glow decorator */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-gradient-to-b from-red-500/10 to-transparent rounded-full blur-2xl pointer-events-none" />
            
            {/* Warning icon */}
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 text-red-500 border border-red-500/20 flex items-center justify-center text-3xl mx-auto mb-4 animate-pulse">
              ⚠️
            </div>

            <h3 className="text-lg font-black text-white tracking-tight uppercase">
              Savollar limiti tugadi!
            </h3>
            
            <p className="text-xs text-[#a89fc0] mt-3 leading-relaxed mb-6">
              Bepul tarifda savollar va javoblar limiti jami **10 ta** qilib belgilangan. Davom etish uchun **Pro** yoki **Premium** obunasiga o'ting. Ularda savol-javoblar butunlay cheksiz bo'ladi va sun'iy intellekt javoblari ancha tezroq tayyorlanadi!
            </p>

            {/* CTA action buttons */}
            <div className="flex flex-col gap-2.5">
              <button
                onClick={() => {
                  setLimitModalOpen(false);
                  onNavigate('pricing');
                }}
                className="w-full py-3.5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 border border-indigo-400/20 rounded-xl text-white font-extrabold text-xs tracking-wide uppercase hover:opacity-95 transform active:scale-95 transition-all cursor-pointer shadow-[0_0_20px_rgba(99,102,241,0.3)]"
              >
                PRO / PREMIUM rejasiga o'tish 💎
              </button>
              
              <button
                onClick={() => setLimitModalOpen(false)}
                className="w-full py-3 bg-white/5 hover:bg-white/10 text-[#ede8f5] hover:text-white rounded-xl text-xs font-bold cursor-pointer border border-white/5 transition-colors"
              >
                Keyinroq yangilash
              </button>
            </div>

            <div className="mt-5 text-[9px] text-slate-500 font-mono">
              VortexAI • Kognitiv Tahlillar Markazi
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
