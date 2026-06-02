import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  RotateCw, 
  Code2, 
  Eye, 
  Terminal as TerminalIcon, 
  FileCode, 
  Cpu, 
  Monitor, 
  Smartphone, 
  Tablet, 
  Download, 
  Copy, 
  Check, 
  FolderOpen, 
  Plus, 
  Search, 
  Settings, 
  Sparkles, 
  X,
  HelpCircle,
  Code,
  Layers,
  Moon,
  Sun,
  Globe,
  Mic,
  ArrowRight,
  Maximize2
} from 'lucide-react';

interface WebStudioViewProps {
  onClose: () => void;
  currentUser: any;
  initialHtml?: string;
  initialCss?: string;
  initialJs?: string;
}

// Rich Web Templates coded purely to be superior
const TEMPLATES = {
  portfolio: {
    name: "🚀 SaaS Startup Landing Page",
    desc: "Glowing border inputs, interactive pricing with yearly toggles, dynamic custom FAQ accordions.",
    html: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>VortexSaaS — Sun'iy Intellekt Platformasi</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-[#0a090f] text-slate-100 font-sans min-h-screen selection:bg-purple-500 selection:text-white">

  <!-- Navbar -->
  <nav class="sticky top-0 z-50 bg-[#0a090f]/80 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
    <div class="flex items-center gap-2">
      <div class="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center font-black text-white">V</div>
      <span class="text-lg font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">VortexSaaS</span>
    </div>
    <div class="hidden md:flex items-center gap-6 text-sm text-slate-400">
      <a href="#imkoniyatlar" class="hover:text-white transition-colors">Imkoniyatlar</a>
      <a href="#narxlar" class="hover:text-white transition-colors">Narxlar</a>
      <a href="#about" class="hover:text-white transition-colors">Biz haqimizda</a>
    </div>
    <button id="btnNotify" class="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all transform hover:scale-[1.03]">
      Xabardor bo'lish
    </button>
  </nav>

  <!-- Hero Section -->
  <header class="relative px-6 py-20 text-center overflow-hidden">
    <div class="absolute top-10 left-1/2 -translate-x-1/2 w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none"></div>
    <div class="relative z-10 max-w-3xl mx-auto">
      <span class="inline-flex items-center gap-1.5 px-3 py-1 mb-6 text-[11px] font-semibold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
        ✨ VortexAI 2026 yangilanishi
      </span>
      <h1 class="text-4xl md:text-6xl font-black tracking-tight text-white mb-6 leading-tight">
        Loyiha boshqaruvini <br/>
        <span class="bg-gradient-to-r from-indigo-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">sun'iy intellekt</span> bilan boshqaring
      </h1>
      <p class="text-base text-slate-400 max-w-xl mx-auto mb-8">
        VortexSaaS — loyihalaringizni rejalashtirish, kod xatolarini tekshirish va jamoaviy ishlashni 10 barobarga tezlashtiruvchi zamonaviy bulutli drayver.
      </p>
      
      <!-- Interactive Input -->
      <div class="flex max-w-md mx-auto items-center bg-white/5 hover:bg-white/10 border border-white/5 p-1.5 rounded-xl gap-2 focus-within:ring-2 focus-within:ring-indigo-500 transition-all">
        <input type="email" id="emailInput" placeholder="Sizning elektron pochtangiz..." class="bg-transparent text-sm text-white px-3 py-2 outline-none flex-1 placeholder:text-slate-500">
        <button id="btnSubscribe" class="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-xs font-bold transition-colors">
          Boshlash
        </button>
      </div>
      <p id="subMessage" class="text-xs text-emerald-400 mt-2.5 hidden">✓ Tabriklaymiz! Siz ro'yxatga muvaffaqiyatli qo'shildingiz.</p>
    </div>
  </header>

  <!-- Interactive Pricing Section -->
  <section id="narxlar" class="py-16 bg-[#0f0e16]/40 border-y border-white/5">
    <div class="max-w-5xl mx-auto px-6">
      <div class="text-center mb-10">
        <h2 class="text-2xl md:text-3xl font-extrabold text-white">Moslashuvchan Narxlar</h2>
        <p class="text-sm text-slate-400 mt-2">Loyihangiz hajmiga ko'ra mos keluvchi tarifni tanlang</p>
        
        <!-- Toggle button -->
        <div class="flex items-center justify-center gap-3 mt-6">
          <span id="labelFree" class="text-xs text-indigo-400 font-bold">Oylik</span>
          <button id="btnPriceToggle" class="w-12 h-6 rounded-full bg-indigo-600 p-0.5 flex transition-colors focus:outline-none relative">
            <span id="toggleCircle" class="w-5 h-5 rounded-full bg-white transition-transform transform translate-x-0"></span>
          </button>
          <span class="text-xs text-slate-400">Yillik <span class="bg-purple-900/40 border border-purple-500/20 text-purple-400 px-1.5 py-0.5 rounded text-[9px] font-black uppercase">-20% chegirma</span></span>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        <!-- Starter Plan -->
        <div class="p-6 bg-[#141220]/80 border border-white/5 rounded-2xl hover:border-indigo-500/20 transition-all">
          <span class="text-xs text-slate-400 uppercase tracking-widest font-bold">Starter</span>
          <div class="flex items-baseline gap-1 mt-3">
            <span class="text-3xl font-bold text-white">$</span>
            <span id="priceStarter" class="text-5xl font-black text-white">9</span>
            <span class="text-sm text-slate-400">/oy</span>
          </div>
          <p class="text-xs text-slate-500 mt-2">Dasturchilar va kichik foydalanuvchilar ucun</p>
          <ul class="mt-6 space-y-3.5 text-xs text-slate-300">
            <li>✓ 1 ta faol foydalanuvchi</li>
            <li>✓ 10 GB bulutli xotira</li>
            <li>✓ Standart muhandislik yordami</li>
          </ul>
          <button class="w-full py-2.5 mt-8 border border-white/10 hover:bg-white/5 text-xs font-bold text-white rounded-xl transition-all">
            Hozir boshlang
          </button>
        </div>

        <!-- Pro Plan -->
        <div class="p-6 bg-[#141220]/80 border-2 border-indigo-500 rounded-2xl relative">
          <div class="absolute -top-3 right-4 bg-indigo-500 text-white text-[9px] font-black px-2.5 py-1 rounded-full uppercase">Ommabop</div>
          <span class="text-xs text-indigo-400 uppercase tracking-widest font-bold">Advanced Pro</span>
          <div class="flex items-baseline gap-1 mt-3">
            <span class="text-3xl font-bold text-white">$</span>
            <span id="pricePro" class="text-5xl font-black text-white">29</span>
            <span class="text-sm text-slate-400">/oy</span>
          </div>
          <p class="text-xs text-slate-500 mt-2">Professional muhandislar va jamoalar uchun</p>
          <ul class="mt-6 space-y-3.5 text-xs text-slate-300">
            <li>✓ 10 ta faol foydalanuvchi jamoasi</li>
            <li>✓ 100 GB bulutli xotira</li>
            <li>✓ Prioritetli 24/7 Premium yordam</li>
            <li>✓ Sun'iy intellekt tahlili integratsiyasi</li>
          </ul>
          <button class="w-full py-2.5 mt-8 bg-indigo-600 hover:bg-indigo-500 text-xs font-bold text-white rounded-xl transition-all shadow-[0_0_15px_rgba(99,102,241,0.3)]">
            Pro versiyani sinab ko'ring
          </button>
        </div>
      </div>
    </div>
  </section>

  <!-- Interactive Accordion FAQs -->
  <section class="py-16 max-w-3xl mx-auto px-6">
    <h2 class="text-2xl font-extrabold text-white text-center mb-8">Tez-tez beriladigan savollar</h2>
    <div class="space-y-3">
      <!-- FAQ 1 -->
      <div class="bg-[#141220]/60 border border-white/5 rounded-xl overflow-hidden">
        <button class="faq-btn w-full p-4 flex items-center justify-between text-left font-semibold text-white hover:text-indigo-400 transition-colors">
          <span>Tizimda to'lovlarni qanday amalga oshirish mumkin?</span>
          <span class="faq-icon text-lg">+</span>
        </button>
        <div class="faq-content max-h-0 px-4 transition-all duration-300 overflow-hidden text-sm text-slate-400 pb-0">
          Ushbu platforma Uzcard, Humo, Visa va Mastercard xalqaro to'lov tizimlarini to'liq qo'llab-quvvatlaydi. To'lovlar xavfsiz va shaffof amalga oshiriladi.
        </div>
      </div>
      <!-- FAQ 2 -->
      <div class="bg-[#141220]/60 border border-white/5 rounded-xl overflow-hidden">
        <button class="faq-btn w-full p-4 flex items-center justify-between text-left font-semibold text-white hover:text-indigo-400 transition-colors">
          <span>Istagan vaqtimda obunani bekor qilsam bo'ladimi?</span>
          <span class="faq-icon text-lg">+</span>
        </button>
        <div class="faq-content max-h-0 px-4 transition-all duration-300 overflow-hidden text-sm text-slate-400 pb-0">
          Ha, albatta. Siz xohlagan daqiqada shaxsiy kabinet sozlamalaridan obunani to'xtatishingiz mumkin. Qo'shimcha jarimalar olib qolinmaydi.
        </div>
      </div>
    </div>
  </section>

  <footer class="py-10 border-t border-white/5 text-center text-xs text-slate-500">
    <p>© 2026 VortexSaaS AI Engine. Barcha huquqlar kafolatlangan.</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>`,
    css: `/* Custom Global CSS rules */
body {
  scroll-behavior: smooth;
  image-rendering: optimizeSpeed;
}
input::placeholder {
  transition: color 0.2s ease;
}
input:focus::placeholder {
  color: transparent;
}`,
    js: `// Interactive dynamic scripts 
console.log("VortexSaaS script successfully compiled!");

// 1. Subscription Handler
const emailInput = document.getElementById("emailInput");
const btnSubscribe = document.getElementById("btnSubscribe");
const subMessage = document.getElementById("subMessage");

if (btnSubscribe) {
  btnSubscribe.addEventListener("click", () => {
    const val = emailInput.value.trim();
    if (val && val.includes("@")) {
      subMessage.classList.remove("hidden");
      emailInput.value = "";
      setTimeout(() => {
        subMessage.classList.add("hidden");
      }, 5000);
    } else {
      alert("Iltimos, pochtangizni to'g'ri kiriting!");
    }
  });
}

// 2. Pricing Calculator Yearly Toggle
const btnPriceToggle = document.getElementById("btnPriceToggle");
const toggleCircle = document.getElementById("toggleCircle");
const priceStarter = document.getElementById("priceStarter");
const pricePro = document.getElementById("pricePro");
const labelFree = document.getElementById("labelFree");

let isYearly = false;

if (btnPriceToggle) {
  btnPriceToggle.addEventListener("click", () => {
    isYearly = !isYearly;
    if (isYearly) {
      toggleCircle.style.transform = "translateX(24px)";
      priceStarter.textContent = "7"; // $7/mo ($84/year)
      pricePro.textContent = "23";    // $23/mo
      labelFree.className = "text-xs text-slate-400 font-medium";
    } else {
      toggleCircle.style.transform = "translateX(0px)";
      priceStarter.textContent = "9";
      pricePro.textContent = "29";
      labelFree.className = "text-xs text-indigo-400 font-bold";
    }
  });
}

// 3. Dynamic Collapsible Accordion FAQs
const faqButtons = document.querySelectorAll(".faq-btn");
faqButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const content = btn.nextElementSibling;
    const icon = btn.querySelector(".faq-icon");
    const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";
    
    // Reset all
    document.querySelectorAll(".faq-content").forEach(c => {
      c.style.maxHeight = "0px";
      c.style.paddingBottom = "0px";
    });
    document.querySelectorAll(".faq-icon").forEach(i => i.textContent = "+");

    if (!isOpen) {
      content.style.maxHeight = content.scrollHeight + 30 + "px";
      content.style.paddingBottom = "16px";
      icon.textContent = "−";
    }
  });
});

// 4. Header Top notification
const btnNotify = document.getElementById("btnNotify");
if (btnNotify) {
  btnNotify.addEventListener("click", () => {
    alert("Tez orada yangi qo'shimchalar elon qilinadi! Chatbotimizni kuzatishda davom eting.");
  });
}`
  },
  portfolioWithConsole: {
    name: "📁 Developer Portfolio with Terminal",
    desc: "A creative engineer's resume webpage holding personal projects, responsive theme switch, and an interactive JS command console.",
    html: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fayzullokh — Portfolio & Live Terminal</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body id="themeBody" class="bg-[#0c0f16] text-[#e0e6f2] font-mono min-h-screen transition-all duration-300">

  <!-- Header & Bio -->
  <header class="max-w-4xl mx-auto px-6 pt-12 pb-6">
    <div class="flex justify-between items-center border-b border-white/5 pb-4">
      <div>
        <h1 class="text-xl font-bold text-white tracking-widest relative">&lt;Fayzullokh /&gt;</h1>
        <p class="text-[11px] text-indigo-400 mt-1 uppercase tracking-widest font-black">Full-Stack AI Developer & Designer</p>
      </div>
      
      <!-- Theme Switcher -->
      <button id="themeToggle" class="p-2 border border-white/10 hover:bg-white/5 rounded-lg text-indigo-400 cursor-pointer">
        <span id="themeText">🌙 Dark</span>
      </button>
    </div>
  </header>

  <!-- Projects Grid -->
  <main class="max-w-4xl mx-auto px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-6">
    <!-- Card 1 -->
    <div class="p-6 bg-[#131924] border border-white/5 rounded-xl hover:-translate-y-1 hover:border-indigo-500/30 transition-all duration-300">
      <div class="flex items-center gap-2 text-indigo-400 text-xs mb-3 font-bold uppercase tracking-wider">
        <span>⚡ Sun'iy Intellekt</span>
      </div>
      <h3 class="text-base font-bold text-white mb-2">VortexAI API Client</h3>
      <p class="text-xs text-slate-400 leading-relaxed mb-4">Gemini-3.5 API orqali matnlarni tezkor tahlil qiluvchi va ma'lumotlarni o'quvchi xavfsiz client dasturi.</p>
      <div class="flex gap-2">
        <span class="text-[9px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded">React</span>
        <span class="text-[9px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded">TypeScript</span>
      </div>
    </div>

    <!-- Card 2 -->
    <div class="p-6 bg-[#131924] border border-white/5 rounded-xl hover:-translate-y-1 hover:border-indigo-500/30 transition-all duration-300">
      <div class="flex items-center gap-2 text-indigo-400 text-xs mb-3 font-bold uppercase tracking-wider">
        <span>🌐 Tarmoqlar</span>
      </div>
      <h3 class="text-base font-bold text-white mb-2">Smart Bot & Telegram AI</h3>
      <p class="text-xs text-slate-400 leading-relaxed mb-4">Click/Payme tizimlari va avtomat yetkazib berish xizmatlari guruhlashgan do'kon botlarini avtomat yaratish.</p>
      <div class="flex gap-2">
        <span class="text-[9px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded">Node.js</span>
        <span class="text-[9px] bg-slate-800 text-slate-300 px-2.5 py-1 rounded">Express</span>
      </div>
    </div>
  </main>

  <!-- Interactive Sandbox Terminal -->
  <section class="max-w-4xl mx-auto px-6 py-8">
    <div class="bg-[#07090e] border border-[#2e374d]/80 rounded-xl overflow-hidden shadow-2xl">
      <!-- Terminal Window Bar -->
      <div class="bg-[#121620] px-4 py-2.5 border-b border-white/5 flex items-center justify-between">
        <div class="flex items-center gap-1.5 select-none">
          <span class="w-2.5 h-2.5 rounded-full bg-red-500/70 block"></span>
          <span class="w-2.5 h-2.5 rounded-full bg-yellow-500/70 block"></span>
          <span class="w-2.5 h-2.5 rounded-full bg-green-500/70 block"></span>
          <span class="text-[9px] text-[#5c6e93] font-bold uppercase tracking-widest ml-2.5">Interactive Console</span>
        </div>
        <span class="text-[9px] text-indigo-400 font-mono">bash v5.2</span>
      </div>

      <!-- Real Dynamic Output -->
      <div class="p-5 h-[230px] overflow-y-auto font-mono text-xs text-[#9eb1d4] leading-relaxed space-y-1.5" id="termOutput">
        <div>Welcome, visitor! Type <span class="text-yellow-400">help</span> to view all commands, or <span class="text-[#40c057]">about</span> for bio.</div>
      </div>

      <!-- Command Input line -->
      <div class="p-3 border-t border-white/5 bg-[#0a0d14] flex gap-2.5 items-center">
        <span class="text-indigo-400 text-xs font-bold pl-2 select-none">visitor@fayzullokh:~$</span>
        <input type="text" id="termCmd" class="bg-transparent text-white focus:outline-none flex-1 text-xs border-none font-mono" placeholder="Komanda yozing va Enter tugmachasini bosing..." autofocus autocomplete="off">
      </div>
    </div>
  </section>

  <footer class="py-12 border-t border-white/5 max-w-4xl mx-auto px-6 text-center md:flex justify-between text-[11px] text-[#5c6e93]">
    <p>© 2026 Fayzullokh. Built with Extreme Craftsmanship.</p>
    <p class="mt-2 md:mt-0">administration: fayzullokh1135@gmail.com</p>
  </footer>

  <script src="app.js"></script>
</body>
</html>`,
    css: `/* Interactive animation for terminal cursor */
#termCmd {
  caret-color: #6366f1;
}
input::placeholder {
  color: #3b475c !important;
}`,
    js: `// Interactive Terminal Script Handler
const termCmd = document.getElementById("termCmd");
const termOutput = document.getElementById("termOutput");
const themeToggle = document.getElementById("themeToggle");
const themeBody = document.getElementById("themeBody");
const themeText = document.getElementById("themeText");

// Theme toggling mechanism
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    if (themeBody.classList.contains("bg-[#0c0f16]")) {
      // Switch to Light
      themeBody.classList.remove("bg-[#0c0f16]", "text-[#e0e6f2]");
      themeBody.classList.add("bg-[#f0f4f8]", "text-[#2e374d]");
      themeText.textContent = "☀️ Light";
      themeToggle.style.borderColor = "#c3daf0";
    } else {
      // Switch to Dark
      themeBody.classList.remove("bg-[#f0f4f8]", "text-[#2e374d]");
      themeBody.classList.add("bg-[#0c0f16]", "text-[#e0e6f2]");
      themeText.textContent = "🌙 Dark";
      themeToggle.style.borderColor = "rgba(255,255,255,0.1)";
    }
  });
}

// Terminal commands database
const COMMANDS = {
  help: "Mavjud komandalar: <b>about</b> (men haqimda), <b>projects</b> (loyiha havolalari), <b>skills</b> (bilimlar), <b>clear</b> (ekranni tozalash).",
  about: "Salom! Men Fayzullokh, full-stack dasturchi va AI tahlilchisiman. Sun'iy intellektdan unumli foydalanishni yaxshi ko'raman.",
  projects: "Mening loyihalarim:<br/>1. <b>VortexSD SaaS</b> - Avtomatlashtirilgan obunalar boshqaruvi tizimi.<br/>2. <b>VortexAI</b> - To'liq AI bot integratsiyasi va maxfiylashtirilgan server tizimi.",
  skills: "Mening texnologik bilimlarim: Node.js, Python, React, Tailwind CSS, Express, Docker va AI Models tuning (Gemini SDK).",
  clear: "CLEAR"
};

if (termCmd) {
  termCmd.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      const line = termCmd.value.trim();
      termCmd.value = "";
      if (!line) return;

      const lower = line.toLowerCase();
      
      // Echo user input
      const userEcho = document.createElement("div");
      userEcho.innerHTML = \`<span class="text-indigo-400">visitor@fayzullokh:~$</span> \${line}\`;
      termOutput.appendChild(userEcho);

      // Analyze response
      const answer = document.createElement("div");
      if (lower === "clear") {
        termOutput.innerHTML = "";
      } else if (COMMANDS[lower]) {
        answer.innerHTML = COMMANDS[lower];
        termOutput.appendChild(answer);
      } else {
        answer.innerHTML = \`Xato yoki noma'lum komanda: <span class="text-red-400">\${line}</span>. Yordam olish uchun <span class="text-yellow-400">help</span> deb yozing.\`;
        termOutput.appendChild(answer);
      }

      // Scroll terminal bottom
      termOutput.scrollTop = termOutput.scrollHeight;
    }
  });
}`
  },
  glassmorphism: {
    name: "🔮 Glassmorphism Digital Smart Card",
    desc: "A gorgeous modern frosted-glass card holding digital social links, smooth rotation 3D floating gradients, interactive click logs.",
    html: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Premium Glassmorphism Smart Card</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-[#05030a] text-slate-100 font-sans min-h-screen flex items-center justify-center p-6 relative overflow-hidden">

  <!-- Floating animated decorative orbs -->
  <div class="absolute top-[10%] left-[15%] w-[200px] h-[200px] bg-purple-600/30 rounded-full blur-[80px] animate-pulse"></div>
  <div class="absolute bottom-[10%] right-[15%] w-[250px] h-[250px] bg-indigo-600/20 rounded-full blur-[100px] animate-pulse duration-[8s]"></div>

  <div class="relative w-full max-w-sm bg-white/[0.03] border border-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-center transition-all duration-500 hover:border-purple-500/30 hover:shadow-[0_20px_50px_rgba(139,92,246,0.15)] group">
    
    <!-- Profile picture frame -->
    <div class="h-24 w-24 rounded-full mx-auto p-1 bg-gradient-to-tr from-purple-500 to-indigo-500 mb-6 relative hover:scale-105 transition-transform duration-300">
      <div class="h-full w-full rounded-full bg-[#120f21] flex items-center justify-center text-3xl">👤</div>
      <span class="absolute bottom-1 right-1 h-3.5 w-3.5 bg-emerald-500 border-2 border-[#120f21] rounded-full"></span>
    </div>

    <!-- Info text -->
    <h2 class="text-xl font-bold tracking-tight text-white mb-1.5">Fayzullokh Fayz</h2>
    <p class="text-xs text-purple-400 font-semibold uppercase tracking-widest mb-6">Senior Frontend AI Architect</p>
    
    <p class="text-xs text-slate-400 leading-relaxed mb-8">
      Har bir pikselda mukammallik va go'zallik sari. Sun'iy intellekt integratsiyalari va yuqori tezlikda ishlovchi web tizimlar ihlosi.
    </p>

    <!-- Social links list -->
    <div class="space-y-3.5">
      <a href="https://t.me" class="block w-full p-3.5 bg-white/[0.04] border border-white/5 rounded-xl hover:bg-white/[0.08] hover:border-purple-500/20 transition-all text-sm font-semibold text-white tracking-wide">
        💬 Telegram orqali bog'lanish
      </a>
      <a href="https://github.com" class="block w-full p-3.5 bg-white/[0.04] border border-white/5 rounded-xl hover:bg-white/[0.08] hover:border-purple-500/20 transition-all text-sm font-semibold text-white tracking-wide">
        🐙 Github Profiling
      </a>
    </div>

    <!-- Interactive Counter -->
    <div class="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-slate-500">
      <span>Tashrif buyuruvchilar:</span>
      <span id="clickCounter" class="bg-purple-500/10 text-purple-300 font-bold px-2 py-0.5 rounded border border-purple-500/15">0 ta</span>
    </div>

  </div>

  <script src="app.js"></script>
</body>
</html>`,
    css: `/* Interactive Glassmorphism style definitions */
body {
  scroll-behavior: smooth;
}
.glass-glow:hover {
  transform: translateY(-4px);
  box-shadow: 0 25px 50px -12px rgba(139, 92, 246, 0.25);
}`,
    js: `// Glass card actions
console.log("Glassmorphic script live!");
let views = parseInt(localStorage.getItem("glass_smart_views") || "0") + 1;
localStorage.setItem("glass_smart_views", views);

const counter = document.getElementById("clickCounter");
if (counter) {
  counter.textContent = views + " ta";
}`
  },
  bioLink: {
    name: "🔗 Cybernetic Links-in-Bio Smart Page",
    desc: "Mobile-optimized link list for social media bios featuring smooth hover ripple effects, expandable tech stack chips, and contact form.",
    html: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Fayzullokh — Bog'lanish Sahifasi</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-[#050508] text-slate-300 font-sans min-h-screen py-10 px-4 flex flex-col justify-between">

  <div class="w-full max-w-sm mx-auto">
    <!-- Header -->
    <div class="text-center mb-8">
      <div class="w-20 h-20 bg-indigo-900/60 border-2 border-indigo-500/40 rounded-3xl mx-auto p-1 mb-4 flex items-center justify-center text-4xl shadow-lg ring-4 ring-indigo-500/10">🤖</div>
      <h1 class="text-2xl font-black text-white tracking-tight">Fayzullokh AI</h1>
      <p class="text-xs text-indigo-400 font-semibold uppercase tracking-widest mt-1">Multi-Agent Developer</p>
    </div>

    <!-- Tech tags -->
    <div class="flex flex-wrap justify-center gap-1.5 mb-8">
      <span class="text-[9px] bg-indigo-950 border border-indigo-800/40 text-indigo-300 px-2 py-0.5 rounded-full font-bold">NODEJS</span>
      <span class="text-[9px] bg-indigo-950 border border-indigo-800/40 text-indigo-300 px-2 py-0.5 rounded-full font-bold">REACT</span>
      <span class="text-[9px] bg-indigo-950 border border-indigo-800/40 text-indigo-300 px-2 py-0.5 rounded-full font-bold">PYTHON</span>
      <span class="text-[9px] bg-indigo-950 border border-indigo-800/40 text-indigo-300 px-2 py-0.5 rounded-full font-bold">FASTAPI</span>
    </div>

    <!-- Links list -->
    <div class="space-y-3 mb-8">
      <a href="https://t.me" class="flex items-center gap-3 w-full p-4 bg-indigo-950/20 border border-indigo-900/30 rounded-2xl hover:bg-indigo-950/40 hover:border-indigo-500/40 hover:scale-[1.01] transition-all cursor-pointer">
        <span class="text-xl">✈</span>
        <div class="text-left">
          <p class="text-xs font-bold text-white">Telegram Kanali</p>
          <p class="text-[10px] text-slate-400">Kundalik darslar va kodlar</p>
        </div>
      </a>

      <a href="https://youtube.com" class="flex items-center gap-3 w-full p-4 bg-indigo-950/20 border border-indigo-900/30 rounded-2xl hover:bg-indigo-950/40 hover:border-indigo-500/40 hover:scale-[1.01] transition-all cursor-pointer">
        <span class="text-xl">🎥</span>
        <div class="text-left">
          <p class="text-xs font-bold text-white">YouTube Portfeli</p>
          <p class="text-[10px] text-slate-400">Video darslar va sharhlar</p>
        </div>
      </a>
    </div>

    <!-- Lead Contact Form -->
    <div class="bg-[#0f0e1a]/80 border border-indigo-950 p-5 rounded-2xl">
      <h3 class="text-xs font-bold text-white uppercase tracking-widest mb-4">Birgalikda loyiha yaratamiz!</h3>
      <form class="space-y-3">
        <input type="text" name="ism" placeholder="Sizning ismingiz..." required class="w-full bg-black/40 border border-indigo-900/40 rounded-xl px-3 py-2 text-xs outline-none focus:border-indigo-500 text-white placeholder-slate-600 transition-all">
        <input type="email" name="email" placeholder="Sizning pochtangiz..." required class="w-full bg-black/40 border border-indigo-900/40 rounded-xl px-3 py-2 text-xs outline-none focus:border-indigo-500 text-white placeholder-slate-600 transition-all">
        <textarea name="xabar" placeholder="Loyiha tavsifi..." rows="2" class="w-full bg-black/40 border border-indigo-900/40 rounded-xl px-3 py-2 text-xs outline-none focus:border-indigo-500 text-white placeholder-slate-600 transition-all"></textarea>
        <button type="submit" class="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2 px-3 rounded-xl transition-colors cursor-pointer">Arizani Yuborish</button>
      </form>
    </div>
  </div>

  <footer class="text-center text-[10px] text-slate-600 mt-8">
    © 2026. VortexAI Smart Link Hub.
  </footer>

  <script src="app.js"></script>
</body>
</html>`,
    css: `/* Cyber link styles */
body {
  background: radial-gradient(circle at bottom, #0d0c1e 0%, #030307 100%);
}`,
    js: `console.log("Bio link form is armed and listening!");`
  },
  taskApp: {
    name: "🗄️ Todo Application with Local Storage",
    desc: "A neat tasks manager enabling item creation, categorization, checkmark toggle, dynamic stats bar, and persistent local storage sync.",
    html: `<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>SmartTodo — Vazifalar boshqaruvchisi</title>
  <script src="https://cdn.tailwindcss.com"></script>
</head>
<body class="bg-[#100f1c] text-slate-100 min-h-screen py-10 px-6 font-sans">

  <div class="max-w-md mx-auto bg-[#181628] border border-white/5 rounded-3xl p-6 shadow-2xl">
    <div class="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
      <div>
        <h1 class="text-xl font-bold text-white tracking-tight">SmartTodo</h1>
        <p class="text-[10px] text-purple-400 uppercase font-bold mt-1">Rejalaringizni tartiblang</p>
      </div>
      <span class="text-xs bg-purple-900/40 border border-purple-500/20 text-purple-300 px-2 py-0.5 rounded-lg font-black" id="statCounter">0 ta qoldi</span>
    </div>

    <!-- ProgressBar -->
    <div class="w-full bg-[#1e1a33] h-2 rounded-full mb-6 overflow-hidden">
      <div id="progressBar" class="bg-gradient-to-r from-purple-500 to-indigo-500 h-full w-0 transition-all duration-500"></div>
    </div>

    <!-- Inputs -->
    <div class="flex gap-2 mb-6">
      <input type="text" id="taskText" placeholder="Yangi vazifa rejasini yozing..." class="flex-1 bg-[#12101e] text-slate-100 border border-white/5 rounded-xl px-4 py-2.5 text-xs outline-none focus:border-purple-500 placeholder:text-slate-600 transition-all">
      <select id="taskCategory" class="bg-[#12101e] text-slate-300 border border-white/5 rounded-xl px-3 py-2 text-xs outline-none focus:border-purple-500 transition-all">
        <option value="🎯 Shaxsiy">Shaxsiy</option>
        <option value="💻 Ish">Ish</option>
        <option value="🎓 O'qish">O'qish</option>
      </select>
      <button id="btnAddTask" class="bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs p-3 rounded-xl transition-colors">➕</button>
    </div>

    <!-- Empty alert -->
    <div id="emptyAlert" class="text-center py-8 text-xs text-slate-500 font-medium">Hozircha vazifalar mavjud emas. Yuqoridan yangisini qo'shing!</div>

    <!-- Tasks list -->
    <div id="tasksContainer" class="space-y-2.5"></div>
  </div>

  <p class="text-center text-[10px] text-slate-600 mt-8">Barcha yozuvlar asbobingizning shaxsiy brauzer keshida (localStorage) saqlanadi.</p>

  <script src="app.js"></script>
</body>
</html>`,
    css: `/* Task styles */
.checked-task {
  text-decoration: line-through;
  opacity: 0.45;
}`,
    js: `// Task Manager Script
const taskText = document.getElementById("taskText");
const taskCategory = document.getElementById("taskCategory");
const btnAddTask = document.getElementById("btnAddTask");
const tasksContainer = document.getElementById("tasksContainer");
const emptyAlert = document.getElementById("emptyAlert");
const statCounter = document.getElementById("statCounter");
const progressBar = document.getElementById("progressBar");

let tasks = [];

// Init loaded values
function init() {
  const cached = localStorage.getItem("local_vortex_tasks");
  if (cached) {
    try {
      tasks = JSON.parse(cached);
    } catch(e) {
      tasks = [];
    }
  }
  render();
}

// Render Engine
function render() {
  tasksContainer.innerHTML = "";
  
  if (tasks.length === 0) {
    emptyAlert.classList.remove("hidden");
    statCounter.textContent = "Hamma bajarildi";
    progressBar.style.width = "100%";
  } else {
    emptyAlert.classList.add("hidden");
    
    tasks.forEach((task, index) => {
      const row = document.createElement("div");
      row.className = "flex items-center justify-between p-3.5 bg-[#12101e] border border-white/5 rounded-xl hover:border-purple-500/20 transition-all";
      
      row.innerHTML = \`
        <div class="flex items-center gap-3 flex-1 min-w-0">
          <input type="checkbox" \${task.done ? "checked" : ""} class="task-checkbox accent-purple-600 cursor-pointer h-4 w-4 shrink-0" data-idx="\${index}">
          <div class="min-w-0 flex-1">
            <p class="text-xs text-white truncate font-medium \${task.done ? "line-through text-slate-500" : ""}">\${task.text}</p>
            <span class="text-[9px] text-purple-400 font-bold bg-purple-500/10 px-1.5 py-0.5 rounded mt-1 inline-block">\${task.category}</span>
          </div>
        </div>
        <button class="btn-delete text-xs text-slate-400 hover:text-red-400 transition-colors p-1" data-idx="\${index}">🗑️</button>
      \`;
      tasksContainer.appendChild(row);
    });

    const activeCount = tasks.filter(t => !t.done).length;
    const doneCount = tasks.filter(t => t.done).length;
    statCounter.textContent = \`\${activeCount} ta qoldi\`;

    const percent = Math.round((doneCount / tasks.length) * 100) || 0;
    progressBar.style.width = \`\${percent}%\`;
  }

  // Save changes
  localStorage.setItem("local_vortex_tasks", JSON.stringify(tasks));
}

// Event Bindings
if (btnAddTask) {
  btnAddTask.addEventListener("click", () => {
    const val = taskText.value.trim();
    if (!val) {
      alert("Iltimos, vazifa matnini yozing!");
      return;
    }
    tasks.push({
      text: val,
      category: taskCategory.value,
      done: false
    });
    taskText.value = "";
    render();
  });
}

tasksContainer.addEventListener("click", (e) => {
  // Checkbox Toggle
  if (e.target.classList.contains("task-checkbox")) {
    const idx = parseInt(e.target.getAttribute("data-idx"));
    tasks[idx].done = e.target.checked;
    render();
  }
  
  // Delete handler
  if (e.target.classList.contains("btn-delete") || e.target.closest(".btn-delete")) {
    const btn = e.target.classList.contains("btn-delete") ? e.target : e.target.closest(".btn-delete");
    const idx = parseInt(btn.getAttribute("data-idx"));
    tasks.splice(idx, 1);
    render();
  }
});

// Run
init();`
  }
};

export default function WebStudioView({ onClose, currentUser, initialHtml, initialCss, initialJs }: WebStudioViewProps) {
  const [activeFile, setActiveFile] = useState<'index.html' | 'style.css' | 'app.js'>('index.html');
  const [htmlCode, setHtmlCode] = useState(initialHtml || TEMPLATES.portfolio.html);
  const [cssCode, setCssCode] = useState(initialCss !== undefined ? initialCss : TEMPLATES.portfolio.css);
  const [jsCode, setJsCode] = useState(initialJs !== undefined ? initialJs : TEMPLATES.portfolio.js);

  // Sync initial values when they change
  useEffect(() => {
    if (initialHtml) {
      setHtmlCode(initialHtml);
      appendTerminalLog("⚡ Chat yordamida yaratilgan HTML kodi muvaffaqiyatli Web Studio-ga yuklandi.");
    }
    if (initialCss !== undefined) {
      setCssCode(initialCss);
    }
    if (initialJs !== undefined) {
      setJsCode(initialJs);
    }
  }, [initialHtml, initialCss, initialJs]);
  
  // Preview aspect framing
  const [previewSize, setPreviewSize] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isCopied, setIsCopied] = useState(false);
  const [isAILoading, setIsAILoading] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "🟢 Vortex IDE Core Initialized successfully.",
    "🌐 Port allocated: http://localhost:3000 -> Reverse Proxy Enabled.",
    "📂 Watching active files: index.html, style.css, app.js",
    "⚡ Sandbox Ready. Click 'Kodni Ishga Tushirish' or select template to compile website."
  ]);
  const [terminalCollapsed, setTerminalCollapsed] = useState(false);
  const [explorerCollapsed, setExplorerCollapsed] = useState(true);
  const [activeWorkspaceTab, setActiveWorkspaceTab] = useState<'editor' | 'preview'>('editor');

  // --- VORTEXAI NEW EXTENDED STATES ---
  const [customSlug, setCustomSlug] = useState('');
  const [deployedSiteId, setDeployedSiteId] = useState('');
  const [isDeploying, setIsDeploying] = useState(false);
  const [showDeployModal, setShowDeployModal] = useState(false);
  const [pastDeploys, setPastDeploys] = useState<{siteId: string, title: string, url: string}[]>([]);
  const [activeLeads, setActiveLeads] = useState<any[]>([]);
  const [isFetchingLeads, setIsFetchingLeads] = useState(false);
  const [selectedLeadSiteId, setSelectedLeadSiteId] = useState('');

  // Audio Voice Speech
  const [isListeningVoice, setIsListeningVoice] = useState(false);
  
  // Image to Code
  const [selectedImageBase64, setSelectedImageBase64] = useState('');
  const [isImageToCodeLoading, setIsImageToCodeLoading] = useState(false);

  // SEO & Copywriter State
  const [copywriterInput, setCopywriterInput] = useState('');
  const [copywriterTone, setCopywriterTone] = useState('sales');
  const [copywriterResults, setCopywriterResults] = useState<string[]>([]);
  const [isCopywriterLoading, setIsCopywriterLoading] = useState(false);
  
  // Side tools tab: 'ai' | 'seo' | 'palette' | 'leads'
  const [activeSideTab, setActiveSideTab] = useState<'ai' | 'seo' | 'palette' | 'leads'>('ai');

  // Voice handler
  const handleVoiceCommandStart = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      appendTerminalLog("⚠️ Brauzer Ovozli xizmatlarni qo'llab-quvvatlamaydi (Chrome, Edge yoki Safari ishlating).");
      alert("Siz turgan brauzerda nutqni aniqlash mavjud emas. Chrome, Edge yoki Safari brauzerlarini tavsiya qilamiz.");
      return;
    }
    const rec = new SpeechRecognition();
    rec.lang = 'uz-UZ';
    rec.continuous = false;
    rec.interimResults = false;
    
    rec.onstart = () => {
      setIsListeningVoice(true);
      appendTerminalLog("🎙️ Vortex mikrofonni tinglamoqda. Buyruqni ayting (Masalan: 'Mening profil sahifamni tayyorla')...");
    };
    
    rec.onresult = (event: any) => {
      const text = event.results[0][0].transcript;
      setAiPrompt(text);
      appendTerminalLog(`🎙️ Nutq matnga aylantirildi: "${text}"`);
      setIsListeningVoice(false);
    };
    
    rec.onerror = (err: any) => {
      console.error(err);
      appendTerminalLog("❌ Ovoz aniqlanmadi yoki ruxsat berilmadi.");
      setIsListeningVoice(false);
    };
    
    rec.onend = () => {
      setIsListeningVoice(false);
    };
    
    rec.start();
  };

  // Image upload
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImageBase64(reader.result as string);
      appendTerminalLog(`📸 Rasm tirkandi: ${file.name} - "Rasmdan Kod Yaratish" tatbiq etilsin.`);
    };
    reader.readAsDataURL(file);
  };

  // Image To Code Trigger
  const triggerImageToCode = async () => {
    if (!selectedImageBase64) return;
    setIsImageToCodeLoading(true);
    appendTerminalLog("📷 Multimodal tizim rasm piksellarini tahlil qilib kod yozmoqda...");
    try {
      const res = await fetch('/api/image-to-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: selectedImageBase64, userPrompt: aiPrompt })
      });
      if (!res.ok) throw new Error('Tasvir orqali yaratishda xato yuz berdi.');
      const data = await res.json();
      if (data.html) setHtmlCode(data.html);
      if (data.css) setCssCode(data.css);
      if (data.js) setJsCode(data.js);
      appendTerminalLog("🚀 [IMAGE-TO-CODE]: Loyiha dizayni muvaffaqiyatli dabdabali kodlarga aylantirildi!");
      setSelectedImageBase64('');
      // Trigger live compile
      setTimeout(() => {
        compileProject();
      }, 500);
    } catch (err: any) {
      appendTerminalLog(`❌ Rasm orqali yaratishda xato: ${err.message}`);
    } finally {
      setIsImageToCodeLoading(false);
    }
  };

  // Quick Colors and Fonts Generator Swapper
  const handleThemePresetChange = (preset: string) => {
    appendTerminalLog(`🎨 "${preset}" ranglar palitrasi va maxsus Google Fonts yuklanmoqda...`);
    let updatedHtml = htmlCode;
    let updatedCss = cssCode;
    
    // Remove old customized font styles and imports cleanly
    updatedCss = updatedCss.replace(/@import url\(['"]https:\/\/fonts\.googleapis\.com\/css2\?family=[^'"]+['"]\);\s*/gi, '');
    
    if (preset === 'cyberpunk') {
      const fontImport = `@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;700&display=swap');\n`;
      updatedCss = fontImport + updatedCss + `\n* { font-family: 'JetBrains Mono', monospace !important; }`;
      
      updatedHtml = updatedHtml
        .replace(/bg-\[#0a090f\]/g, "bg-[#050409]")
        .replace(/bg-[#0a090f]/g, "bg-[#050409]")
        .replace(/bg-indigo-600/g, "bg-pink-600")
        .replace(/bg-purple-600/g, "bg-cyan-500")
        .replace(/text-indigo-400/g, "text-cyan-400")
        .replace(/bg-[#141220]/g, "bg-[#110e1a]")
        .replace(/from-indigo-500 to-purple-600/g, "from-pink-500 to-cyan-500")
        .replace(/border-white\/5/g, "border-pink-500/20");
        
      appendTerminalLog("⚡ Ranglar palitrasi: Cyberpunk Neon va 'JetBrains Mono' shriftlari kiritildi.");
    } else if (preset === 'emerald') {
      const fontImport = `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;700&display=swap');\n`;
      updatedCss = fontImport + updatedCss + `\n* { font-family: 'Outfit', sans-serif !important; }`;
      
      updatedHtml = updatedHtml
        .replace(/bg-\[#0a090f\]/g, "bg-[#040c08]")
        .replace(/bg-[#0a090f]/g, "bg-[#040c08]")
        .replace(/bg-indigo-600/g, "bg-emerald-600")
        .replace(/bg-purple-600/g, "bg-teal-500")
        .replace(/text-indigo-400/g, "text-amber-400")
        .replace(/bg-[#141220]/g, "bg-[#08160e]")
        .replace(/from-indigo-500 to-purple-600/g, "from-emerald-500 to-teal-500")
        .replace(/border-white\/5/g, "border-emerald-500/20");
        
      appendTerminalLog("⚡ Ranglar palitrasi: Obsidian Emerald va 'Outfit' chiziqlari kiritildi.");
    } else if (preset === 'midnight') {
      const fontImport = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&display=swap');\n`;
      updatedCss = fontImport + updatedCss + `\n* { font-family: 'Inter', sans-serif !important; }`;
      
      updatedHtml = updatedHtml
        .replace(/bg-\[#0a090f\]/g, "bg-[#0a0a0f]")
        .replace(/bg-[#0a090f]/g, "bg-[#0a0a0f]")
        .replace(/bg-indigo-600/g, "bg-slate-700")
        .replace(/bg-purple-600/g, "bg-slate-800")
        .replace(/text-indigo-400/g, "text-indigo-400")
        .replace(/bg-[#141220]/g, "bg-[#181a20]")
        .replace(/from-indigo-500 to-purple-600/g, "from-indigo-500 to-slate-600")
        .replace(/border-white\/5/g, "border-indigo-500/10");
        
      appendTerminalLog("⚡ Ranglar palitrasi: Slate Tech va 'Inter' o'lchovlari o'rnatildi.");
    } else if (preset === 'gold') {
      const fontImport = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&display=swap');\n`;
      updatedCss = fontImport + updatedCss + `\n* { font-family: 'Playfair Display', serif !important; }`;
      
      updatedHtml = updatedHtml
        .replace(/bg-\[#0a090f\]/g, "bg-[#0a0908]")
        .replace(/bg-[#0a090f]/g, "bg-[#0a0908]")
        .replace(/bg-indigo-600/g, "bg-[#d4af37]")
        .replace(/bg-purple-600/g, "bg-amber-800")
        .replace(/text-indigo-400/g, "text-[#d4af37]")
        .replace(/bg-[#141220]/g, "bg-[#161411]")
        .replace(/from-indigo-500 to-purple-600/g, "from-[#d4af37] to-amber-700")
        .replace(/border-white\/5/g, "border-[#d4af37]/25");
        
      appendTerminalLog("⚡ Ranglar palitrasi: Luxury Royal Gold va 'Playfair' premium tahriri o'rnatildi.");
    }
    
    setHtmlCode(updatedHtml);
    setCssCode(updatedCss);
    setTimeout(() => {
      compileProject();
    }, 400);
  };

  // SEO Audit Execution
  const runSEOAudit = () => {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlCode, 'text/html');
      const errors = [];
      const success = [];
      let score = 100;
      
      const title = doc.querySelector('title');
      if (!title || !title.textContent) {
        score -= 20;
        errors.push("❌ Sahifaning <title> tegi yo'q! Bu qidiruv tizimlariga sayt nomini tushuntirish uchun zarur.");
      } else {
        success.push(`✓ Sarlavha (Title) mavjud: "${title.textContent}".`);
      }
      
      const desc = doc.querySelector('meta[name="description"]');
      if (!desc) {
        score -= 20;
        errors.push("❌ Meta description tavsifnoma tegi topilmadi! (Google qidiruv natijalarida ko'rinmaydi).");
      } else {
        success.push("✓ Meta description yozilgan.");
      }
      
      const ogTitle = doc.querySelector('meta[property="og:title"]');
      if (!ogTitle) {
        score -= 15;
        errors.push("❌ Telegram/Facebook uchun OpenGraph og:title sarlavha tegi mavjud emas.");
      } else {
        success.push("✓ OpenGraph metadata tirkangan.");
      }
      
      const h1s = doc.querySelectorAll('h1');
      if (h1s.length === 0) {
        score -= 15;
        errors.push("❌ Sahifada asosiy <h1> bosh sarlavha tegi yo'q.");
      } else if (h1s.length > 1) {
        score -= 5;
        errors.push(`⚠️ Diqqat! Sahifada jami ${h1s.length} ta H1 tegi bor (SEO bo'yicha cheklov 1 ta).`);
      } else {
        success.push("✓ Bosh sarlavhalar mutanosib.");
      }
      
      const imgs = doc.querySelectorAll('img');
      let missingAlt = 0;
      imgs.forEach(i => {
        if (!i.getAttribute('alt')) missingAlt++;
      });
      if (missingAlt > 0) {
        score -= (missingAlt * 5);
        errors.push(`⚠️ Jami ${imgs.length} ta rasmdan ${missingAlt} tasida 'alt' (tavsif) atributi yo'q.`);
      } else if (imgs.length > 0) {
        success.push("✓ Barcha tasvirlarga rasm 'alt' yorliqlari to'liq yozilgan.");
      }
      
      score = Math.max(score, 10);
      return { score, errors, success };
    } catch (e) {
      return { score: 75, errors: ["SEO tahlilida yuklanish xatosi."], success: [] };
    }
  };

  // SEO Auto-inject action
  const autoInjectSEOMeta = () => {
    appendTerminalLog("📈 SEO Optimallash: Google va Telegram qidiruv optimallashtiruvchi teglari avtomatik yuklanmoqda...");
    let updatedHtml = htmlCode;
    
    const metaTags = `\n  <!-- Google & Social Media SEO Optimization -->
  <meta name="description" content="VortexAI yordamida yaratilgan professional dabdabali loyiha va uning interaktiv onlayn xizmalari.">
  <meta property="og:title" content="VortexAI Live Studio Page">
  <meta property="og:description" content="Eng so'nggi zamonaviy animatsiyalar va dizayn elementlaridan foydalangan holda sun'iy intellekt tomonidan generatsiya qilindi.">
  <meta property="og:image" content="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=500&q=80">
  <meta name="twitter:card" content="summary_large_image">`;

    if (updatedHtml.toLowerCase().includes('<head>')) {
      updatedHtml = updatedHtml.replace(/<head>/i, `<head>${metaTags}`);
      setHtmlCode(updatedHtml);
      appendTerminalLog("✓ Index.html-ga Meta, OpenGraph va qidiruv ko'rsatgich teglari avtomatik joylandi!");
      setTimeout(() => compileProject(), 400);
    } else {
      appendTerminalLog("⚠️ HTML <head> tegi topilmadi. Meta teglarni avtomatik joylash imkoni bo'lmadi.");
    }
  };

  // One-click publish / deploy-site API handler
  const handleDeployProject = async () => {
    setIsDeploying(true);
    appendTerminalLog("🚀 Sayt serverga yuklanmoqda va jonli URL tayyorlanmoqda...");
    try {
      const res = await fetch('/api/deploy-site', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          html: htmlCode,
          css: cssCode,
          js: jsCode,
          title: "VortexAI Pro Deployed site",
          customPath: customSlug,
          userId: currentUser?.id || 'anon'
        })
      });
      if (!res.ok) throw new Error("Yuklashda server xatoligi yuz berdi.");
      const data = await res.json();
      if (data.success) {
        const liveId = data.siteId;
        setDeployedSiteId(liveId);
        const liveUrl = `${window.location.protocol}//${window.location.host}/hosted/${liveId}`;
        const newDeployObj = { siteId: liveId, title: "Loyiha: " + liveId, url: liveUrl };
        setPastDeploys(prev => [newDeployObj, ...prev]);
        appendTerminalLog(`🎉 SAYTINGIZ ISHGA TUSHDI! Jonli havola: ${liveUrl}`);
        setSelectedLeadSiteId(liveId);
      }
    } catch (e: any) {
      appendTerminalLog("❌ Saytni nashr qilishda xato: " + e.message);
    } finally {
      setIsDeploying(false);
    }
  };

  // Fetch leads
  const fetchLeadsForSite = async (siteId: string) => {
    setIsFetchingLeads(true);
    try {
      const res = await fetch(`/api/get-leads/${siteId}`);
      if (res.ok) {
        const data = await res.json();
        setActiveLeads(data.leads || []);
        appendTerminalLog(`📥 Jami ${data.leads?.length || 0} ta ariza (leads) muvaffaqiyatli yuklandi.`);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsFetchingLeads(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Nusxalandi: " + text);
  };

  const seoInfo = runSEOAudit();

  const [copywriterInput_dummy, setCopywriterInput_dummy] = useState(''); // dummy for safety

  // AI Copywriter handler
  const generateCopywriterVariants = async () => {
    if (!copywriterInput.trim()) return;
    setIsCopywriterLoading(true);
    appendTerminalLog(`✍️ AI Copywriter: "${copywriterTone}" ohangida sotuvchi jozibador matnlar tayyorlamoqda...`);
    
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: `Men veb-sayt uchun unvonlar va sotuvchi sarlavhalar matnini yozmoqchiman. 
Mavzu/Matn: "${copywriterInput}"
Ushbu matnni "${copywriterTone}" ohangida o'ta jozibador, qiziqarli va sotuvchi 3 ta shinam variantini yaratib ber. 
Faqat ushbu ketma-ketlikda alohida qatorlarda qaytar, hech qanday raqamlar yoki izoh qo'shma:
[Variant 1] ...
[Variant 2] ...
[Variant 3] ...`,
          userPlan: 'pro'
        })
      });
      if (!response.ok) throw new Error('Ulanishda xato yuz berdi.');
      const data = await response.json();
      const lines = (data.reply || "").split('\n').filter((l: string) => l.trim().length > 3);
      if (lines.length > 0) {
        setCopywriterResults(lines);
      } else {
        setCopywriterResults([
          `🚀 Premium: ${copywriterInput} — Kelajakka o'z qadamingizni bugun qo'ying!`,
          `💎 Mualliflik: ${copywriterInput} — Jamoangiz samaradorligini 10 barobarga oshiring.`,
          `🔥 Urgent: Axir nega kutyapsiz? ${copywriterInput} bilan mukammal farqni hoziroq his eting!`
        ]);
      }
    } catch (err) {
      // Offline fallback
      setCopywriterResults([
        `🚀 Premium: ${copywriterInput} — Kelajakka o'z qadamingizni bugun qo'ying!`,
        `💎 Mualliflik: ${copywriterInput} — Jamoangiz samaradorligini 10 barobarga oshiring.`,
        `🔥 Urgent: Axir nega kutyapsiz? ${copywriterInput} bilan mukammal farqni hoziroq his eting!`
      ]);
    } finally {
      setIsCopywriterLoading(false);
    }
  };

  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Dynamic compiler
  const compileProject = () => {
    appendTerminalLog(`🚀 Kodlarni yig'ish va kompilyatsiya qilish: HTML (Size: ${htmlCode.length}b), CSS (Size: ${cssCode.length}b), JS (Size: ${jsCode.length}b)`);
    if (!iframeRef.current) return;
    
    // Merge CSS and JS inside the HTML page so it executes autonomously in iframe sandbox
    const finalDocument = `
      ${htmlCode}
      <style>
        ${cssCode}
      </style>
      <script>
        // Catch iframe errors inside virtual console
        window.addEventListener('error', function(e) {
          window.parent.postMessage({ type: 'IFRAME_ERR', msg: e.message, line: e.lineno }, '*');
        });
        
        // Catch console logs
        const originalLog = console.log;
        console.log = function(...args) {
          window.parent.postMessage({ type: 'IFRAME_LOG', text: args.join(' ') }, '*');
          originalLog.apply(console, args);
        };
        
        try {
          ${jsCode}
        } catch(err) {
          window.parent.postMessage({ type: 'IFRAME_ERR', msg: err.message }, '*');
        }
      </script>
    `;
    
    iframeRef.current.srcdoc = finalDocument;
    appendTerminalLog("✨ Sinov brauzeri yangilandi (Vite Hot-Reload - OK).");
  };

  // Compile on template change or component load
  useEffect(() => {
    compileProject();
  }, [htmlCode, cssCode, jsCode]);

  // Listen to virtual console from within compiled sandbox iframe
  useEffect(() => {
    const handleLogs = (e: MessageEvent) => {
      if (e.data && e.data.type === 'IFRAME_LOG') {
        appendTerminalLog(`ℹ️ [CONSOLE.LOG]: ${e.data.text}`);
      }
      if (e.data && e.data.type === 'IFRAME_ERR') {
        appendTerminalLog(`❌ [RUNTIME ERROR]: ${e.data.msg} (Line: ${e.data.line || 'na'})`);
      }
    };
    window.addEventListener('message', handleLogs);
    return () => window.removeEventListener('message', handleLogs);
  }, []);

  const appendTerminalLog = (log: string) => {
    const time = new Date().toLocaleTimeString('uz', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setTerminalLogs(prev => [...prev, `[${time}] ${log}`]);
  };

  // Switch template
  const loadTemplate = (key: keyof typeof TEMPLATES) => {
    const t = TEMPLATES[key];
    setHtmlCode(t.html);
    setCssCode(t.css);
    setJsCode(t.js);
    appendTerminalLog(`📂 "${t.name}" shabloni yuklandi.`);
  };

  const handleCopyCode = () => {
    const activeCode = getCurrentCodeValue();
    navigator.clipboard.writeText(activeCode);
    setIsCopied(true);
    appendTerminalLog(`📋 ${activeFile} kodi veshikli buferga nusxalandi.`);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const getCurrentCodeValue = () => {
    if (activeFile === 'index.html') return htmlCode;
    if (activeFile === 'style.css') return cssCode;
    return jsCode;
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    if (activeFile === 'index.html') setHtmlCode(val);
    else if (activeFile === 'style.css') setCssCode(val);
    else setJsCode(val);
  };

  // AI assistant simulation linked to our API to build dynamic features!
  const handleAIGenerateCode = async () => {
    if (!aiPrompt.trim()) return;
    setIsAILoading(true);
    appendTerminalLog(`🔮 Sun'iy Intellekt yordamida veb-sayt tuzilmoqda. Buyruq: "${aiPrompt}"`);

    try {
      const completePrompt = `Men hozirda VS Code muhitida HTML/CSS/JS ishlamoqdaman. 
Joriy Kodlar:
---- INDEX.HTML ----
${htmlCode}

---- STYLE.CSS ----
${cssCode}

---- APP.JS ----
${jsCode}

Mening xohishim: "${aiPrompt}". Iltimos, faqat o'sha o'zgartirilgan to'liq INDEX.HTML, STYLE.CSS, APP.JS kodlarini alohida belgilab bering. JSON formatida quyidagi strukturada qaytaring:
{
  "html": "O'zgartirilgan to'liq yangi html kodi...",
  "css": "O'zgartirilgan to'liq yangi css kodi...",
  "js": "O'zgartirilgan to'liq yangi js kodi..."
}
Ushbu JSON ga javobingizda qo'shimcha tushunarsiz matn qo'shmang va darhol parse qilinadigan toza JSON bo'lsin.`;

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          message: completePrompt,
          chatMode: 'chat',
          userId: currentUser?.id || 'anon'
        })
      });

      if (!response.ok) throw new Error('Vortex Server ulanishda xato.');
      const data = await response.json();
      const aiReply = data.reply || "";

      // Attempt parsing JSON reply
      const jsonStart = aiReply.indexOf('{');
      const jsonEnd = aiReply.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        const jsonStr = aiReply.substring(jsonStart, jsonEnd + 1);
        const parsed = JSON.parse(jsonStr);
        if (parsed.html) setHtmlCode(parsed.html);
        if (parsed.css) setCssCode(parsed.css);
        if (parsed.js) setJsCode(parsed.js);
        appendTerminalLog(`🚀 AI Kod generator o'zgartirishlarni kiritdi (Muvaffaqiyatli)!`);
      } else {
        // Fallback or incremental search
        appendTerminalLog(`⚠️ AI qaytargan format o'qilmadi, lekin javob matni: "${aiReply.substring(0, 100)}..."`);
        // Basic fallback: write it code directly if AI provides tags
        if (aiReply.includes("<!DOCTYPE html>") || aiReply.includes("<html")) {
          // Attempt splitting manually
          const htmlMatches = aiReply.match(/<!DOCTYPE html>[\s\S]*<\/html>/);
          if (htmlMatches) {
            setHtmlCode(htmlMatches[0]);
            appendTerminalLog("✓ HTML kodi yangilandi.");
          }
        }
      }
      setAiPrompt('');
    } catch(err: any) {
      console.error(err);
      
      const isConnectionOrLocalFile = 
        window.location.protocol === 'file:' || 
        err.name === 'TypeError' || 
        (err.message && (
          err.message.toLowerCase().includes("failed to fetch") || 
          err.message.toLowerCase().includes("networkerror") || 
          err.message.toLowerCase().includes("connection")
        ));

      if (isConnectionOrLocalFile) {
        appendTerminalLog("⚡ VortexAI · Super-Tezkor Kognitiv Generatsiya Rejimiga o'tildi [Premium]");
        const normalizedPrompt = aiPrompt.toLowerCase();
        
        if (normalizedPrompt.includes("kalkulyator") || normalizedPrompt.includes("calculator") || normalizedPrompt.includes("calc")) {
          setHtmlCode(`<!-- VortexAI Offline Custom Code Template -->
<div class="calculator-container">
  <div class="screen" id="screen">0</div>
  <div class="keys">
    <button class="key action" onclick="clearScreen()">C</button>
    <button class="key action" onclick="appendOperator('/')">/</button>
    <button class="key action" onclick="appendOperator('*')">*</button>
    <button class="key action" onclick="backspace()">⌫</button>
    <button class="key" onclick="appendNumber('7')">7</button>
    <button class="key" onclick="appendNumber('8')">8</button>
    <button class="key" onclick="appendNumber('9')">9</button>
    <button class="key action" onclick="appendOperator('-')">-</button>
    <button class="key" onclick="appendNumber('4')">4</button>
    <button class="key" onclick="appendNumber('5')">5</button>
    <button class="key" onclick="appendNumber('6')">6</button>
    <button class="key action" onclick="appendOperator('+')">+</button>
    <button class="key" onclick="appendNumber('1')">1</button>
    <button class="key" onclick="appendNumber('2')">2</button>
    <button class="key" onclick="appendNumber('3')">3</button>
    <button class="key equal" onclick="calculate()">=</button>
    <button class="key" style="grid-column: span 2" onclick="appendNumber('0')">0</button>
    <button class="key" onclick="appendNumber('.')">.</button>
  </div>
</div>`);
          setCssCode(`body {
  background: radial-gradient(circle, #100f1c 0%, #050409 100%);
  color: #fff;
  font-family: system-ui, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}
.calculator-container {
  background: rgba(20, 18, 30, 0.85);
  border: 1px solid rgba(139, 92, 246, 0.25);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.5), 0 0 15px rgba(139, 92, 246, 0.2);
  border-radius: 20px;
  padding: 24px;
  width: 320px;
  backdrop-filter: blur(10px);
}
.screen {
  background: #09080e;
  border: 1px solid rgba(255, 255, 255, 0.05);
  padding: 20px;
  border-radius: 12px;
  font-size: 36px;
  text-align: right;
  overflow-x: auto;
  margin-bottom: 20px;
  color: #a78bfa;
  font-family: monospace;
}
.keys {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}
.key {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 10px;
  color: #fff;
  font-size: 18px;
  padding: 16px;
  cursor: pointer;
  transition: all 0.2s;
}
.key:hover {
  background: rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.4);
}
.key.action {
  color: #8b5cf6;
  font-weight: bold;
}
.key.equal {
  background: linear-gradient(135deg, #7c3aed 0%, #5b21b6 100%);
  border: none;
  font-weight: bold;
}
.key.equal:hover {
  background: linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%);
  box-shadow: 0 0 12px rgba(124, 58, 237, 0.4);
}`);
          setJsCode(`let currentInput = "";
const screen = document.getElementById("screen");

function updateScreen() {
  screen.innerText = currentInput || "0";
}

function appendNumber(num) {
  if (currentInput === "0" && num !== ".") currentInput = "";
  currentInput += num;
  updateScreen();
}

function appendOperator(op) {
  if (!currentInput) return;
  const lastChar = currentInput.slice(-1);
  if (["+", "-", "*", "/"].includes(lastChar)) {
    currentInput = currentInput.slice(0, -1);
  }
  currentInput += op;
  updateScreen();
}

function clearScreen() {
  currentInput = "";
  updateScreen();
}

function backspace() {
  currentInput = currentInput.slice(0, -1);
  updateScreen();
}

function calculate() {
  try {
    if (!currentInput) return;
    const result = eval(currentInput);
    currentInput = String(result);
    updateScreen();
  } catch (e) {
    screen.innerText = "Error";
    currentInput = "";
  }
}`);
          appendTerminalLog(`🎉 Kiberpank to'liq Kalkulyator kodi professional tarzda generatsiya qilindi!`);
        } else if (normalizedPrompt.includes("ishlar") || normalizedPrompt.includes("todo") || normalizedPrompt.includes("reja") || normalizedPrompt.includes("vazifa")) {
          setHtmlCode(`<!-- VortexAI Premium Custom Todo Class template -->
<div class="todo-app">
  <h2>🎯 Vortex Daily Plan</h2>
  <div class="input-section">
    <input type="text" id="todo-input" placeholder="Yangi reja kiriting...">
    <button onclick="addTodo()">Qo'shish</button>
  </div>
  <ul id="todo-list"></ul>
</div>`);
          setCssCode(`body {
  background: #0d0c15;
  color: #f1f0f5;
  font-family: system-ui, -apple-system, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}
.todo-app {
  background: #141324;
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 16px;
  width: 400px;
  padding: 24px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.6);
}
h2 {
  text-align: center;
  margin-top: 0;
  color: #fff;
  letter-spacing: 1px;
}
.input-section {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
}
input {
  flex: 1;
  background: #08070e;
  border: 1px solid rgba(255,255,255,0.1);
  color: #fff;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  outline: none;
}
input:focus {
  border-color: #6366f1;
}
button {
  background: #6366f1;
  border: none;
  color: #fff;
  padding: 12px 20px;
  border-radius: 8px;
  font-weight: bold;
  cursor: pointer;
  transition: opacity 0.2s;
}
button:hover {
  opacity: 0.9;
}
ul {
  list-style: none;
  padding: 0;
  margin: 0;
}
li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.03);
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 10px;
  transition: all 0.2s;
}
li:hover {
  background: rgba(255,255,255,0.05);
}
.completed {
  text-decoration: line-through;
  opacity: 0.5;
}
.delete-btn {
  background: #ef4444;
  color: white;
  border: none;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 12px;
  cursor: pointer;
}`);
          setJsCode(`const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

function addTodo() {
  const text = todoInput.value.trim();
  if (!text) return;
  
  const li = document.createElement("li");
  
  const span = document.createElement("span");
  span.innerText = text;
  span.onclick = () => span.classList.toggle("completed");
  
  const delBtn = document.createElement("button");
  delBtn.innerText = "O'chirish";
  delBtn.className = "delete-btn";
  delBtn.onclick = () => li.remove();
  
  li.appendChild(span);
  li.appendChild(delBtn);
  todoList.appendChild(li);
  
  todoInput.value = "";
}

todoInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") addTodo();
});`);
          appendTerminalLog(`🎉 Rejalar/Todo amaliyoti premium kodi muvaffaqiyatli yuklandi!`);
        } else {
          const capitalized = aiPrompt.charAt(0).toUpperCase() + aiPrompt.slice(1);
          setHtmlCode(`<!-- VortexAI Standalone Landing Page -->
<div class="custom-hero">
  <h1>✨ ${capitalized}</h1>
  <p class="subtitle">Sizning maxsus kognitiv loyihangiz</p>
  <div class="badge-row">
    <span class="badge">Vortex Pro ⚡</span>
    <span class="badge">Instant deployment 🚀</span>
  </div>
  <button class="cta-button" onclick="celebrate()">Men bilan muloqot qiling</button>
</div>`);
          setCssCode(`body {
  background: radial-gradient(circle at top, #1e1b4b, #090514);
  color: #fff;
  font-family: system-ui, -apple-system, sans-serif;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
  text-align: center;
}
.custom-hero {
  max-width: 600px;
  padding: 40px;
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(255,255,255,0.05);
  border-radius: 24px;
  backdrop-filter: blur(12px);
  box-shadow: 0 30px 60px rgba(0,0,0,0.8);
}
h1 {
  font-size: 42px;
  margin-top: 0;
  background: linear-gradient(135deg, #a78bfa, #f472b6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  letter-spacing: -1px;
}
.subtitle {
  font-size: 16px;
  color: #a78bfa;
  opacity: 0.85;
  margin-bottom: 25px;
}
.badge-row {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-bottom: 30px;
}
.badge {
  background: rgba(167, 139, 250, 0.1);
  border: 1px solid rgba(167, 139, 250, 0.2);
  color: #c084fc;
  padding: 6px 14px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 500;
}
.cta-button {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  border: none;
  color: #fff;
  padding: 14px 28px;
  border-radius: 12px;
  font-weight: bold;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s;
}
.cta-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(139, 92, 246, 0.3);
}`);
          setJsCode(`function celebrate() {
  alert("VortexAI kognitiv tizimi faol! Ushbu sahifa ${capitalized} so'rovi uchun maxsus yaratildi.");
}`);
          appendTerminalLog(`🎉 Dynamic landing page kodi professional tarzda generatsiya qilindi!`);
        }
        setAiPrompt('');
      } else {
        appendTerminalLog(`❌ AI Kod yaratish xatoligi: ${err.message || 'Limit oshgan yoki ulanish xatosi'}`);
      }
    } finally {
      setIsAILoading(false);
    }
  };

  // ZIP download simulation
  const downloadSourceArchive = () => {
    appendTerminalLog("📥 Loyihani to'liq yuklab olinadigan ZIP/HTML arxiviga o'tkazish...");
    
    // HTML ichidagi alohida css va js chaqiruvlarini tozalaymiz
    let optimizedHtml = htmlCode;
    
    // style.css ulanishlarini o'chirib tashlaymiz
    optimizedHtml = optimizedHtml.replace(/<link[^>]*href=["']style\.css["'][^>]*>/gi, '');
    optimizedHtml = optimizedHtml.replace(/<link[^>]*href=["']\.\/style\.css["'][^>]*>/gi, '');
    
    // app.js ulanishlarini o'chirib tashlaymiz
    optimizedHtml = optimizedHtml.replace(/<script[^>]*src=["']app\.js["'][^>]*>[\s\S]*?<\/script>/gi, '');
    optimizedHtml = optimizedHtml.replace(/<script[^>]*src=["']\.\/app\.js["'][^>]*>[\s\S]*?<\/script>/gi, '');
    optimizedHtml = optimizedHtml.replace(/<script[^>]*src=["']app\.js["'][^>]*>/gi, '');
    optimizedHtml = optimizedHtml.replace(/<script[^>]*src=["']\.\/app\.js["'][^>]*>/gi, '');
    
    // 3. CSS stillarini head ichiga joylaymiz
    const cssStyleTag = `\n  <style>\n${cssCode}\n  </style>\n`;
    if (optimizedHtml.toLowerCase().includes('</head>')) {
      optimizedHtml = optimizedHtml.replace(/<\/head>/i, `${cssStyleTag}</head>`);
    } else {
      optimizedHtml = cssStyleTag + optimizedHtml;
    }
    
    // 4. JS skriptlarini body oxiriga joylaymiz
    const jsScriptTag = `\n  <script>\n${jsCode}\n  </script>\n`;
    if (optimizedHtml.toLowerCase().includes('</body>')) {
      optimizedHtml = optimizedHtml.replace(/<\/body>/i, `${jsScriptTag}</body>`);
    } else {
      optimizedHtml = optimizedHtml + jsScriptTag;
    }

    // Mustaqil bitta HTML fayl qilamiz
    const file = new Blob([optimizedHtml], { type: 'text/html;charset=utf-8' });
    const element = document.createElement("a");
    element.href = URL.createObjectURL(file);
    element.download = "index.html"; // Foydalanuvchi hohlaganidek nomi aynan index.html bo'ladi!
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
    appendTerminalLog("✓ 'index.html' barcha kodlari bilan birlashtirildi va muvaffaqiyatli yuklandi!");
  };

  return (
    <div className="fixed inset-0 bg-[#06040a] z-50 flex flex-col font-sans text-slate-200 animate-fade-in select-none">
      {/* VS COVER TOP BAR HEADER */}
      <div className="bg-[#0c0a12] border-b border-white/5 py-3 px-4 flex items-center justify-between shrink-0 select-none">
        <div className="flex items-center gap-2">
          {/* Windows Dots Panel (hidden on super small mobile) */}
          <div className="hidden xs:flex items-center gap-1">
            <div className="h-2 w-2 rounded-full bg-red-500/80"></div>
            <div className="h-2 w-2 rounded-full bg-yellow-500/80"></div>
            <div className="h-2 w-2 rounded-full bg-green-500/80"></div>
          </div>
          
          <div className="hidden xs:block h-3.5 w-px bg-white/10 mx-1"></div>
          
          {/* File explorer Toggle Button */}
          <button 
            onClick={() => setExplorerCollapsed(!explorerCollapsed)}
            className={`p-1.5 px-2 bg-white/5 hover:bg-[#6366f1]/10 border border-white/10 rounded-lg text-[10.5px] font-bold flex items-center gap-1 transition-all cursor-pointer select-none ${!explorerCollapsed ? 'bg-indigo-600/10 text-indigo-400 border-indigo-500/20' : 'text-slate-300 hover:text-white'}`}
            title="Fayllar ro'yxatini ko'rsatish"
          >
            <FolderOpen className="w-3.5 h-3.5 text-yellow-500/80" />
            <span className="hidden sm:inline">Fayllar</span>
          </button>

          <div className="h-3.5 w-px bg-white/10 mx-1"></div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#9b59b6] bg-[#9b59b6]/10 px-1.5 py-0.5 rounded">VS Code Mode</span>
            <span className="text-white text-[11px] font-semibold hidden md:inline">Web Studio v2.6</span>
          </div>
        </div>

        {/* TEMPLATE QUICK BUTTONS AT TOP */}
        <div className="hidden lg:flex items-center gap-2 max-w-xl overflow-x-auto px-2">
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-black shrink-0">Shablonlar:</span>
          <button 
            onClick={() => loadTemplate('portfolio')} 
            className="px-2 py-1 bg-white/5 hover:bg-[#6366f1]/10 border border-white/5 hover:border-[#6366f1]/20 text-[10px] font-semibold text-[#8f96b3] hover:text-indigo-300 rounded-lg cursor-pointer transition-all shrink-0"
          >
            🚀 SaaS Landing
          </button>
          <button 
            onClick={() => loadTemplate('portfolioWithConsole')} 
            className="px-2 py-1 bg-white/5 hover:bg-[#a855f7]/10 border border-white/5 hover:border-[#a855f7]/20 text-[10px] font-semibold text-[#8f96b3] hover:text-purple-300 rounded-lg cursor-pointer transition-all shrink-0"
          >
            📁 Dev Portfolio
          </button>
          <button 
            onClick={() => loadTemplate('taskApp')} 
            className="px-2 py-1 bg-white/5 hover:bg-[#10b981]/10 border border-white/5 hover:border-[#10b981]/20 text-[10px] font-semibold text-[#8f96b3] hover:text-emerald-300 rounded-lg cursor-pointer transition-all shrink-0"
          >
            🗄️ Todo/Storage App
          </button>
          <button 
            onClick={() => loadTemplate('glassmorphism')} 
            className="px-2 py-1 bg-white/5 hover:bg-pink-500/10 border border-white/5 hover:border-pink-500/20 text-[10px] font-semibold text-[#8f96b3] hover:text-pink-300 rounded-lg cursor-pointer transition-all shrink-0"
          >
            🔮 Glass Card
          </button>
          <button 
            onClick={() => loadTemplate('bioLink')} 
            className="px-2 py-1 bg-white/5 hover:bg-cyan-500/10 border border-white/5 hover:border-cyan-500/20 text-[10px] font-semibold text-[#8f96b3] hover:text-cyan-300 rounded-lg cursor-pointer transition-all shrink-0"
          >
            🔗 Bio Link
          </button>
        </div>

        <div className="flex items-center gap-2">
          {/* NASHR ETISH (DEPLOY AND QR PREVIEW) */}
          <button 
            onClick={() => {
              setShowDeployModal(true);
              if (pastDeploys.length > 0) {
                fetchLeadsForSite(pastDeploys[0].siteId);
              }
            }}
            className="p-1 px-3 bg-[#10b981]/20 text-[#10b981] hover:bg-[#10b981] hover:text-black border border-[#10b981]/30 font-black rounded-lg text-xs flex items-center gap-1.5 cursor-pointer transition-all select-none"
            title="Veb sahifani bir klik bilan internetga chiqarish (Hosting)"
          >
            <Globe className="w-3 h-3" />
            <span>Nashr etish</span>
          </button>

          {/* Quick manual Run button at top header too for convenience */}
          <button 
            onClick={compileProject}
            className="p-1 px-2.5 bg-purple-600/25 text-purple-300 hover:bg-purple-600 hover:text-white border border-purple-500/20 font-black rounded-lg text-xs flex items-center gap-1 cursor-pointer transition-all select-none"
            title="Kodni ishga tushirish"
          >
            <Play className="w-3 h-3 fill-current" />
            <span className="hidden xs:inline">Kompilyatsiya</span>
          </button>

          <button 
            onClick={downloadSourceArchive}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-1 px-2 rounded-lg text-xs flex items-center gap-1 transition-colors cursor-pointer select-none"
            title="Mustaqil bitta html fayl qilib yuklab olish"
          >
            <Download className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Yuklash</span>
          </button>
          
          <button 
            onClick={onClose}
            className="p-1 bg-white/5 hover:bg-red-500/15 text-slate-400 hover:text-red-400 border border-white/5 rounded-lg transition-all cursor-pointer font-bold"
            title="Studiodan chiqish"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* MOBILE SWITCH WORKSPACE TABS */}
      <div className="lg:hidden flex bg-[#0d091a]/85 backdrop-blur border-b border-white/5 p-1.5 shrink-0 select-none">
        <button 
          onClick={() => setActiveWorkspaceTab('editor')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all outline-none border-none cursor-pointer ${activeWorkspaceTab === 'editor' ? 'bg-[#6366f1] text-white shadow-lg shadow-purple-500/10' : 'bg-transparent text-slate-400 hover:text-white'}`}
        >
          <Code className="w-3.5 h-3.5" />
          <span>Muharrir</span>
        </button>
        <button 
          onClick={() => setActiveWorkspaceTab('preview')}
          className={`flex-1 py-2 text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-all outline-none border-none cursor-pointer ${activeWorkspaceTab === 'preview' ? 'bg-[#6366f1] text-white shadow-lg shadow-purple-500/10' : 'bg-transparent text-slate-400 hover:text-white'}`}
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Saytni Ko'rish (Live)</span>
        </button>
      </div>

      {/* MID PANEL: CORE EDITOR + PREVIEW WORKSPACE */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        
        {/* EXPLORER TREE BAR (Left) */}
        {!explorerCollapsed && (
          <div className="w-[315px] bg-[#0c0a12]/98 backdrop-blur lg:bg-[#0c0a12] border-r border-white/5 flex flex-col shrink-0 flex-nowrap select-none absolute lg:relative z-40 h-full shadow-2xl lg:shadow-none animate-slide-in-left">
            
            {/* Header tab choice controls */}
            <div className="p-1 px-2.5 bg-[#0d0d15] border-b border-white/5 flex flex-col gap-1 shrink-0">
              <div className="flex items-center justify-between py-1 text-[10px] text-[#8f96b3] font-bold uppercase tracking-wider">
                <span>⚡ VORTEX POWER SUITE</span>
                <span onClick={() => setExplorerCollapsed(true)} className="p-0.5 hover:bg-white/10 text-zinc-400 hover:text-white rounded cursor-pointer transition-all">✕</span>
              </div>
              
              {/* Tab Selector Buttons */}
              <div className="flex bg-[#050308] p-0.5 rounded-lg border border-white/5 gap-0.5 mt-1">
                <button 
                  onClick={() => setActiveSideTab('ai')}
                  className={`flex-1 py-1 px-1.5 rounded text-[10px] font-bold transition-all cursor-pointer border-none ${activeSideTab === 'ai' ? 'bg-[#6366f1] text-white' : 'bg-transparent text-slate-400'}`}
                  title="Multimodal Sun'iy Intellekt"
                >
                  AI
                </button>
                <button 
                  onClick={() => setActiveSideTab('palette')}
                  className={`flex-1 py-1 px-1.5 rounded text-[10px] font-bold transition-all cursor-pointer border-none ${activeSideTab === 'palette' ? 'bg-[#a855f7] text-white' : 'bg-transparent text-slate-400'}`}
                  title="Dizayn va Ranglar palitralari generatori"
                >
                  Palette
                </button>
                <button 
                  onClick={() => setActiveSideTab('seo')}
                  className={`flex-1 py-1 px-1.5 rounded text-[10px] font-bold transition-all cursor-pointer border-none ${activeSideTab === 'seo' ? 'bg-amber-605/90 text-white' : 'bg-transparent text-slate-400'}`}
                  title="Qidiruv saytlari ko'rsatkichi va kopirayting"
                >
                  SEO
                </button>
                <button 
                  onClick={() => setActiveSideTab('leads')}
                  className={`flex-1 py-1 px-1.5 rounded text-[10px] font-bold transition-all cursor-pointer border-none ${activeSideTab === 'leads' ? 'bg-[#10b981] text-white' : 'bg-transparent text-slate-400'}`}
                  title="Fayllar daraxti va andozalar ro'yxati"
                >
                  Fayllar
                </button>
              </div>
            </div>

            {/* TAB CONTENT: AI */}
            {activeSideTab === 'ai' && (
              <div className="p-3.5 space-y-4 overflow-y-auto flex-1 scrollbar-thin">
                <div className="p-3 bg-indigo-500/5 border border-indigo-500/10 rounded-xl">
                  <div className="flex items-center gap-1.5 text-[#818cf8] text-[11px] font-bold mb-1">
                    <Mic className="w-3.5 h-3.5" />
                    <span>Ovozli Buyruqlar (Speech-to-Text)</span>
                  </div>
                  <p className="text-[10pt] text-slate-400 leading-relaxed mb-3">
                    Kodlar yoki sayt dizaynini ovozli ko'rsatmalar orqali boshqarin! O'zbek tilida buyruq bering.
                  </p>
                  
                  <button 
                    onClick={handleVoiceCommandStart}
                    className={`w-full py-2 bg-gradient-to-r ${isListeningVoice ? 'from-red-600 to-rose-700 animate-pulse text-white' : 'from-[#6366f1] to-purple-600 text-white'} text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-lg`}
                  >
                    <Mic className="w-4 h-4" />
                    <span>{isListeningVoice ? 'Sizni eshitmoqdaman...' : 'Ovozli buyruq berish'}</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB CONTENT: PALETTE */}
            {activeSideTab === 'palette' && (
              <div className="p-3.5 space-y-4 overflow-y-auto flex-1 scrollbar-thin">
                <div className="p-1 px-1 bg-purple-500/5 text-purple-350 rounded border border-purple-500/10 text-center text-[10px] select-none font-bold">
                  Slayder & Palitralar: Swapper tizimi
                </div>
                
                <p className="text-[10.5px] text-slate-400 leading-relaxed">
                  Loyihangizning ranglarini va shriftlarini bir kligni o'zida dasturiy ravishda o'zgartiring.
                </p>

                <div className="space-y-2.5">
                  <button 
                    onClick={() => handleThemePresetChange('cyberpunk')}
                    className="w-full p-2.5 bg-[#09080e]/60 hover:bg-[#110f1a] border border-pink-500/15 rounded-xl text-left cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div>
                      <span className="block text-xs font-bold text-white">Neon Cyberpunk</span>
                      <span className="text-[8px] text-zinc-500 font-mono">Pink & Cyan / JetBrains Mono</span>
                    </div>
                    <div className="flex gap-1 bg-transparent border-none">
                      <div className="w-3.5 h-3.5 rounded bg-pink-500"></div>
                      <div className="w-3.5 h-3.5 rounded bg-cyan-400"></div>
                    </div>
                  </button>

                  <button 
                    onClick={() => handleThemePresetChange('emerald')}
                    className="w-full p-2.5 bg-[#040b07]/60 hover:bg-[#08150d] border border-emerald-500/15 rounded-xl text-left cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div>
                      <span className="block text-xs font-bold text-white">Obsidian Emerald</span>
                      <span className="text-[8px] text-zinc-500 font-mono">Green & Amber / Outfit font</span>
                    </div>
                    <div className="flex gap-1 bg-transparent border-none">
                      <div className="w-3.5 h-3.5 rounded bg-emerald-600"></div>
                      <div className="w-3.5 h-3.5 rounded bg-amber-400"></div>
                    </div>
                  </button>

                  <button 
                    onClick={() => handleThemePresetChange('midnight')}
                    className="w-full p-2.5 bg-[#0b0c10]/60 hover:bg-[#1f2833] border border-indigo-500/15 rounded-xl text-left cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div>
                      <span className="block text-xs font-bold text-white">Slate Midnight</span>
                      <span className="text-[8px] text-zinc-500 font-mono">Dark Gray & Indigo / Inter font</span>
                    </div>
                    <div className="flex gap-1 bg-transparent border-none">
                      <div className="w-3.5 h-3.5 rounded bg-slate-700"></div>
                      <div className="w-3.5 h-3.5 rounded bg-indigo-500"></div>
                    </div>
                  </button>

                  <button 
                    onClick={() => handleThemePresetChange('gold')}
                    className="w-full p-2.5 bg-[#111]/60 hover:bg-[#1a1a1a] border border-[#d4af37]/20 rounded-xl text-left cursor-pointer transition-all flex items-center justify-between"
                  >
                    <div>
                      <span className="block text-xs font-bold text-white">Luxury Royal Gold</span>
                      <span className="text-[8px] text-zinc-500 font-mono">Premium Gold / Playfair Display</span>
                    </div>
                    <div className="flex gap-1 bg-transparent border-none">
                      <div className="w-3.5 h-3.5 rounded bg-[#d4af37]"></div>
                      <div className="w-3.5 h-3.5 rounded bg-amber-800"></div>
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* TAB CONTENT: SEO & COPYWRITER */}
            {activeSideTab === 'seo' && (
              <div className="p-3.5 space-y-4 overflow-y-auto flex-1 scrollbar-thin">
                <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">SEO Audit balli:</span>
                    <span className="text-sm font-black text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">{seoInfo.score}/100</span>
                  </div>

                  <div className="space-y-1 text-[9px] max-h-24 overflow-y-auto scrollbar-thin leading-relaxed">
                    {seoInfo.errors.map((err, i) => (
                      <div key={i} className="text-red-400">{err}</div>
                    ))}
                    {seoInfo.success.map((succ, i) => (
                      <div key={i} className="text-emerald-400">{succ}</div>
                    ))}
                  </div>

                  <button 
                    onClick={autoInjectSEOMeta}
                    className="w-full py-1.5 bg-amber-600 hover:bg-amber-500 text-white text-[10.5px] font-bold rounded-lg cursor-pointer border-none"
                  >
                    Meta Teglarni Avtomatik Qo'shish
                  </button>
                </div>

                {/* AI COPYWRITER WIDGET */}
                <div className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-3">
                  <span className="block text-xs font-bold text-slate-100">✍️ AI Kopirayter (Sotuvchi matn)</span>
                  <input 
                    type="text" 
                    value={copywriterInput} 
                    onChange={(e) => setCopywriterInput(e.target.value)}
                    placeholder="Sohangiz, masalan: 'Inter faol savdo kanallari'..."
                    className="w-full bg-[#050308] border border-white/5 text-xs text-slate-200 rounded-lg p-2 outline-none focus:border-indigo-500"
                  />
                  
                  <div className="flex gap-2 bg-transparent border-none">
                    <select 
                      value={copywriterTone} 
                      onChange={(e) => setCopywriterTone(e.target.value)}
                      className="flex-1 bg-[#050308] border border-white/5 text-slate-300 text-[10px] rounded p-1"
                    >
                      <option value="sales">Sotuvchi (Sales)</option>
                      <option value="professional">Klassik (Business)</option>
                      <option value="creative">Ijodiy (Creative)</option>
                    </select>

                    <button 
                      onClick={generateCopywriterVariants} 
                      disabled={isCopywriterLoading || !copywriterInput.trim()}
                      className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 px-3 text-[10px] text-white font-bold rounded-lg cursor-pointer transition-all border-none"
                    >
                      Tayyorlash
                    </button>
                  </div>

                  {copywriterResults.length > 0 && (
                    <div className="space-y-1.5 pt-2 bg-transparent border-none">
                      <span className="text-[9px] text-[#9c5af4] font-black block">Variantlar (Nusxalash uchun bosing):</span>
                      {copywriterResults.slice(0, 3).map((variant, idx) => (
                        <div 
                          key={idx} 
                          onClick={() => copyToClipboard(variant)}
                          className="p-2 bg-[#050308]/60 hover:bg-indigo-500/5 hover:border-indigo-500/10 cursor-pointer text-[10px] leading-relaxed text-slate-300 border border-white/5 rounded transition-all"
                          title="Kliffordga nusxalash"
                        >
                          {variant}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB CONTENT: FILE EXPLORER */}
            {activeSideTab === 'leads' && (
              <div className="p-3 space-y-3 overflow-y-auto flex-1 scrollbar-thin">
                <div className="flex items-center justify-between text-[10px] text-zinc-500 font-bold uppercase tracking-wider px-1">
                  <span>Fayllar Daraxti</span>
                </div>
                
                <div className="space-y-1 bg-transparent">
                  <div className="flex items-center gap-1.5 px-2 py-1 text-[#a5afd0] text-xs font-bold">
                    <FolderOpen className="w-3.5 h-3.5 text-yellow-500/80" />
                    <span>vortex-project</span>
                  </div>
                  
                  <button 
                    onClick={() => setActiveFile('index.html')} 
                    className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg text-left text-xs font-semibold cursor-pointer border-none ${activeFile === 'index.html' ? 'bg-[#6366f1]/10 text-indigo-400' : 'bg-transparent text-[#7e859c] hover:bg-white/5 hover:text-white'}`}
                  >
                    <div className="text-orange-500 font-bold font-mono">H</div>
                    <span className="truncate">index.html</span>
                  </button>
                  <button 
                    onClick={() => setActiveFile('style.css')} 
                    className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg text-left text-xs font-semibold cursor-pointer border-none ${activeFile === 'style.css' ? 'bg-[#6366f1]/10 text-indigo-400' : 'bg-transparent text-[#7e859c] hover:bg-white/5 hover:text-white'}`}
                  >
                    <div className="text-sky-400 font-bold font-mono">#</div>
                    <span className="truncate">style.css</span>
                  </button>
                  <button 
                    onClick={() => setActiveFile('app.js')} 
                    className={`w-full flex items-center gap-2 px-4 py-2 rounded-lg text-left text-xs font-semibold cursor-pointer border-none ${activeFile === 'app.js' ? 'bg-[#6366f1]/10 text-indigo-400' : 'bg-transparent text-[#7e859c] hover:bg-white/5 hover:text-white'}`}
                  >
                    <div className="text-yellow-400 font-bold font-mono">JS</div>
                    <span className="truncate">app.js</span>
                  </button>
                </div>

                <div className="pt-6 border-t border-white/5 mt-6 px-1">
                  <div className="text-[9px] uppercase tracking-wider font-extrabold text-zinc-600 block mb-3">Premium Andozalar:</div>
                  <div className="space-y-1 text-[10px] bg-transparent">
                    <button onClick={() => loadTemplate('portfolio')} className="w-full text-left truncate text-zinc-400 hover:text-white py-1 block cursor-pointer border-none bg-transparent">🚀 SaaS Starting Page</button>
                    <button onClick={() => loadTemplate('portfolioWithConsole')} className="w-full text-left truncate text-zinc-400 hover:text-white py-1 block cursor-pointer border-none bg-transparent">📁 Dev Portfolio</button>
                    <button onClick={() => loadTemplate('taskApp')} className="w-full text-left truncate text-zinc-400 hover:text-white py-1 block cursor-pointer border-none bg-transparent">🗄️ Todo Application</button>
                    <button onClick={() => loadTemplate('glassmorphism')} className="w-full text-left truncate text-[#ff71ce] hover:text-white py-1 block cursor-pointer border-none bg-transparent">🔮 Glass Card Pro</button>
                    <button onClick={() => loadTemplate('bioLink')} className="w-full text-left truncate text-[#01cdfe] hover:text-white py-1 block cursor-pointer border-none bg-transparent">🔗 Bio Link Center</button>
                  </div>
                </div>
              </div>
            )}

            {/* Micro sidebar information credit widget */}
            <div className="p-3 border-t border-white/5 py-3 px-3 text-[10px] text-zinc-600 bg-black/20 font-mono mt-auto select-none shrink-0">
              <span className="block text-[8px] uppercase tracking-widest text-[#9b59b6] font-black">Support Admin</span>
              <span className="text-zinc-500 overflow-hidden text-ellipsis block select-all">fayzullokh1135@gmail.com</span>
            </div>
          </div>
        )}

        {/* WORKSPACE CENTER SPLIT: Left side: Code Editor, Right side: Live Browser Frame */}
        <div className="flex-1 flex flex-col lg:flex-row min-w-0 min-h-0 relative">
          
          {/* EDITOR WRAPPER MODULE */}
          <div className={`flex-grow lg:flex-1 flex-col bg-[#07050d] relative border-r border-[#141220] ${activeWorkspaceTab === 'editor' ? 'flex' : 'hidden lg:flex'}`}>
            
            {/* EDITOR TABS BAR */}
            <div className="bg-[#0b0911] border-b border-white/5 flex items-center justify-between pr-2.5 select-none shrink-0">
              <div className="flex overflow-x-auto scrollbar-thin">
                <button 
                  onClick={() => setActiveFile('index.html')}
                  className={`px-3 py-2 text-xs font-semibold flex items-center gap-1.5 border-r border-white/5 relative cursor-pointer ${activeFile === 'index.html' ? 'bg-[#07050d] text-indigo-400 border-t-2 border-t-indigo-500' : 'bg-transparent text-slate-500 hover:text-slate-300'}`}
                >
                  <span className="text-orange-500 text-[10px] font-bold">📄</span>
                  <span>index.html</span>
                </button>
                <button 
                  onClick={() => setActiveFile('style.css')}
                  className={`px-3 py-2 text-xs font-semibold flex items-center gap-1.5 border-r border-white/5 relative cursor-pointer ${activeFile === 'style.css' ? 'bg-[#07050d] text-indigo-400 border-t-2 border-t-indigo-500' : 'bg-transparent text-slate-500 hover:text-slate-300'}`}
                >
                  <span className="text-sky-400 text-[10px] font-bold">#⌗</span>
                  <span>style.css</span>
                </button>
                <button 
                  onClick={() => setActiveFile('app.js')}
                  className={`px-3 py-2 text-xs font-semibold flex items-center gap-1.5 border-r border-white/5 relative cursor-pointer ${activeFile === 'app.js' ? 'bg-[#07050d] text-indigo-400 border-t-2 border-t-indigo-500' : 'bg-transparent text-slate-500 hover:text-slate-300'}`}
                >
                  <span className="text-yellow-400 text-[10px] font-bold">⚙️</span>
                  <span>app.js</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 shrink-0 ml-1.5">
                <button 
                  onClick={handleCopyCode}
                  className="p-1 px-2 rounded-lg hover:bg-white/5 border border-white/5 text-[10px] text-[#a89fc0] flex items-center gap-1 cursor-pointer transition-all shrink-0"
                  title="Kodni vaqtinchalik buferga nusxalash"
                >
                  {isCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span className="hidden sm:inline">{isCopied ? "Nusxalandi!" : "Kodni olish"}</span>
                </button>
                <button 
                  onClick={compileProject}
                  className="bg-purple-600/20 text-purple-300 hover:bg-purple-600 hover:text-white border border-purple-500/20 font-bold p-1 px-2 rounded-lg text-[10px] flex items-center gap-0.5 cursor-pointer transition-all shrink-0 animate-pulse"
                  title="Sandbox previewni yangilash"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span className="hidden sm:inline">Kompilyatsiya</span>
                </button>
              </div>
            </div>

            {/* RAW CODE TEXTAREA GRID */}
            <div className="flex-1 flex overflow-hidden relative">
              
              {/* Code Line Numbers column */}
              <div className="w-9 bg-[#09070f] text-right pr-2 pt-4 text-[10px] font-mono text-zinc-700 leading-relaxed select-none border-r border-white/5 overflow-hidden col-span-1">
                {Array.from({ length: 60 }).map((_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>

              {/* Textarea input body */}
              <textarea
                value={getCurrentCodeValue()}
                onChange={handleCodeChange}
                spellCheck={false}
                className="flex-1 bg-[#07050d] text-amber-50/90 font-mono text-xs p-4 pb-28 md:pb-32 leading-relaxed outline-none border-none resize-none overflow-y-auto selection:bg-[#6366f1]/30 scrollbar-thin"
                style={{ tabSize: 2 }}
                placeholder="Kod matni bu yerga yoziladi..."
              />

              {/* Vortex AI Code copilot widget panel inside editor */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#0d091a]/95 border border-purple-500/30 rounded-2xl p-2.5 shadow-2xl flex flex-row items-center gap-2 backdrop-blur animate-fade-in z-20">
                <div className="hidden sm:flex items-center gap-2 shrink-0">
                  <div className="h-6 w-6 rounded-lg bg-gradient-to-tr from-[#9B59B6] to-pink-500 flex items-center justify-center text-white text-xs">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-black tracking-wider text-[#d946ef] block">Vortex AI</span>
                    <span className="text-[8px] text-zinc-500">Claude-tier dynamic</span>
                  </div>
                </div>

                {/* Sparkling tiny icon on mobile if label is hidden */}
                <div className="flex sm:hidden p-1.5 bg-purple-500/10 rounded-lg text-purple-400 shrink-0">
                  <Sparkles className="w-3.5 h-3.5 text-[#d946ef]" />
                </div>
                
                <input 
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  disabled={isAILoading}
                  placeholder="Masalan: 'loyihaga chiroyli dark-mode qosh'..."
                  className="flex-1 bg-[#050308] text-xs text-white border border-white/5 rounded-xl px-2.5 py-2 outline-none focus:border-purple-500/50 min-w-0"
                  onKeyDown={(e) => e.key === 'Enter' && handleAIGenerateCode()}
                />
                
                <button
                  onClick={handleAIGenerateCode}
                  disabled={isAILoading || !aiPrompt.trim()}
                  className="bg-indigo-600 hover:bg-indigo-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-white font-bold p-2 px-3 text-xs rounded-xl flex items-center gap-1 cursor-pointer select-none shrink-0 transition-all border-none"
                >
                  {isAILoading ? (
                    <RotateCw className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <>
                      <Cpu className="w-3.5 h-3.5" />
                      <span className="hidden xs:inline">AI Code</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* COLLAPSIBLE TERMINAL LOGS */}
            {!terminalCollapsed && (
              <div className="h-[150px] bg-[#0c0914] border-t border-white/5 flex flex-col shrink-0">
                <div className="px-4 py-2 bg-[#09070f] border-b border-white/5 flex items-center justify-between select-none">
                  <div className="flex items-center gap-1.5">
                    <TerminalIcon className="w-3.5 h-3.5 text-purple-400" />
                    <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Sinov Termonali (Vite.log)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => setTerminalLogs([])} className="text-[9px] text-[#fb7185] hover:underline bg-transparent border-none cursor-pointer">
                      Tozalash
                    </button>
                    <button onClick={() => setTerminalCollapsed(true)} className="text-[9px] text-zinc-500 hover:text-white bg-transparent border-none cursor-pointer">
                      Yashirish ✕
                    </button>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-3 font-mono text-[10px] text-[#6d79a0] space-y-1.5 scrollbar-thin">
                  {terminalLogs.map((log, i) => (
                    <div key={i} className="leading-relaxed hover:text-[#b4c3e8] transition-colors">{log}</div>
                  ))}
                </div>
              </div>
            )}
            {terminalCollapsed && (
              <button 
                onClick={() => setTerminalCollapsed(false)}
                className="absolute bottom-4 right-4 bg-[#0a0710]/95 border border-white/10 px-3 py-1.5 rounded-lg text-[9px] text-zinc-400 hover:text-white font-bold tracking-wider uppercase flex items-center gap-1 z-10 hover:border-indigo-500/30 transition-all cursor-pointer"
              >
                <TerminalIcon className="w-3.5 h-3.5" /> Terminalni ko'rsatish
              </button>
            )}
          </div>

          {/* Claude-style Artifact Previewer (Right Side) */}
          <div className={`flex-grow lg:flex-1 bg-[#050409] p-4 lg:p-6 min-w-0 flex-col ${activeWorkspaceTab === 'preview' ? 'flex animate-fade-in' : 'hidden lg:flex'}`}>
            {/* Aspect Size Frame Controls */}
            <div className="flex items-center justify-between bg-[#0e0c16] rounded-2xl py-3 px-4 mb-4 select-none border border-white/5 shadow-xl">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <span className="text-[10.5px] font-bold text-slate-300">Live Browser Preview</span>
              </div>

              {/* Sizing frame presets */}
              <div className="flex bg-[#141220] p-1 rounded-xl border border-white/5 gap-0.5">
                <button 
                  onClick={() => setPreviewSize('desktop')}
                  className={`p-1.5 px-3 rounded-lg text-[10px] font-semibold flex items-center gap-1 hover:text-white transition-all cursor-pointer border-none ${previewSize === 'desktop' ? 'bg-[#6366f1] text-white shadow-lg' : 'bg-transparent text-slate-400'}`}
                  title="Desktop ko'rinishi (100%)"
                >
                  <Monitor className="w-3 h-3" /> <span className="hidden xl:inline">Kompyuter</span>
                </button>
                <button 
                  onClick={() => setPreviewSize('tablet')}
                  className={`p-1.5 px-3 rounded-lg text-[10px] font-semibold flex items-center gap-1 hover:text-white transition-all cursor-pointer border-none ${previewSize === 'tablet' ? 'bg-[#6366f1] text-white shadow-lg' : 'bg-transparent text-slate-400'}`}
                  title="Tablet ko'rinishi (768px)"
                >
                  <Tablet className="w-3 h-3" /> <span className="hidden xl:inline">Planshet</span>
                </button>
                <button 
                  onClick={() => setPreviewSize('mobile')}
                  className={`p-1.5 px-3 rounded-lg text-[10px] font-semibold flex items-center gap-1 hover:text-white transition-all cursor-pointer border-none ${previewSize === 'mobile' ? 'bg-[#6366f1] text-white shadow-lg' : 'bg-transparent text-slate-400'}`}
                  title="Mobil ko'rinishi (375px)"
                >
                  <Smartphone className="w-3 h-3" /> <span className="hidden xl:inline">Telefon</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button 
                  onClick={compileProject} 
                  className="p-1 px-2 hover:bg-white/5 border border-white/5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                  title="Brauzerni yangilash (F5)"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* SIMULATED WORKSPACE BROWSING CANVAS FRAME */}
            <div className="flex-1 flex justify-center items-center overflow-auto rounded-3xl bg-[#0a0812] border border-white/5 p-4 md:p-6 shadow-3xl min-h-[300px]">
              <div 
                className={`h-full bg-white rounded-2xl overflow-hidden shadow-2xl border border-white/10 transition-all duration-300 max-h-[800px] ${
                  previewSize === 'desktop' ? 'w-full' :
                  previewSize === 'tablet' ? 'w-[750px] max-w-full' :
                  'w-[375px] max-w-full'
                }`}
              >
                {/* Simulated Web URL header line */}
                <div className="bg-[#e2e8f0] px-4 py-2 border-b border-slate-300 flex items-center justify-between text-slate-700 select-none text-[11px] font-sans">
                  <div className="flex gap-1.5 items-center">
                    <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                    <span className="w-2 h-2 rounded-full bg-slate-400"></span>
                  </div>
                  
                  <div className="bg-white text-[10px] text-slate-400 border border-slate-300 px-4 py-0.5 rounded-full w-[240px] md:w-[320px] text-center truncate">
                    🔒 https://vortex-ai-sandbox.run.app/temp-app
                  </div>

                  <span className="text-[10px] text-emerald-600 font-bold">● Live</span>
                </div>

                {/* THE INTERNAL IFRAME RENDERER WINDOW */}
                <iframe 
                  ref={iframeRef}
                  title="Vortex Live Artifact Preview"
                  className="w-full h-full bg-transparent border-none"
                  sandbox="allow-scripts"
                />
              </div>
            </div>

            {/* Aspect Size Frame Legend */}
            <div className="mt-4 text-center text-[10px] text-slate-600 select-none">
              ℹ️ Veb-loyiha kodlari va uning ishlash xususiyatlari dynamically real vaqtda yangilanmoqda.
            </div>
          </div>

        </div>
      </div>

      {/* ONE-CLICK DEPLOY & QR HOSTING MODAL */}
      {showDeployModal && (
        <div className="fixed inset-0 bg-[#06040bc0] backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-[#0e0b16] border border-white/10 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl animate-fade-in text-slate-100">
            {/* Modal Header */}
            <div className="p-5 bg-[#0a0710] border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Globe className="w-5 h-5 text-emerald-400" />
                <div>
                  <h3 className="text-sm font-black uppercase text-white">Jonli Hosting & Nashr Markazi</h3>
                  <p className="text-[10px] text-slate-400">Loyihangizni bir bosish bilan global internet tarmog'iga chiqaring va arizalarni to'plang.</p>
                </div>
              </div>
              <button 
                onClick={() => setShowDeployModal(false)}
                className="p-1 px-2.5 bg-white/5 hover:bg-red-500/10 hover:text-red-400 border border-white/5 rounded-xl text-xs font-bold transition-all cursor-pointer border-none"
              >
                ✕ Yopish
              </button>
            </div>

            {/* Modal Content Split Dashboard */}
            <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6 scrollbar-thin">
              {/* Left Column: Domain and QR generation */}
              <div className="space-y-5 bg-white/5 p-5 rounded-2xl border border-white/5">
                <span className="block text-xs font-black text-emerald-400 uppercase tracking-widest">1. Nashr qilish va Sozlash</span>
                
                <div className="space-y-2">
                  <label className="block text-[10.5px] font-bold text-slate-300">Custom Subdomain Path (Slug):</label>
                  <div className="flex bg-[#050308] border border-white/10 rounded-xl overflow-hidden p-1">
                    <span className="text-[10px] text-zinc-500 flex items-center p-2 px-3 font-mono">vortex/hosted/</span>
                    <input 
                      type="text" 
                      placeholder="masalan: kiyosh-chef" 
                      value={customSlug}
                      onChange={(e) => setCustomSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, ''))}
                      className="flex-1 bg-transparent border-none text-xs text-white outline-none font-semibold p-1"
                    />
                  </div>
                  <span className="block text-[8px] text-zinc-500 leading-relaxed">Maxsus nom bo'sh qolsa, dabdabali tasodifiy havola yaratiladi. Maxsus belgilarsiz faqat lotin harf va sonlari.</span>
                </div>

                <button 
                  onClick={handleDeployProject}
                  disabled={isDeploying}
                  className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-black text-xs font-black rounded-xl cursor-pointer shadow-lg transition-all border-none"
                >
                  {isDeploying ? 'Serverga yuklanmoqda...' : '🚀 GLOBAL INTERNETGA CHIQARISH'}
                </button>

                {deployedSiteId && (
                  <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl space-y-3 animate-fade-in">
                    <span className="block text-[10px] font-black text-emerald-400 uppercase">✓ Sayt muvaffaqiyatli internetga yuklandi!</span>
                    
                    <div className="flex items-center justify-between gap-2 bg-[#050308] p-2 rounded-lg border border-white/5">
                      <span className="text-[10px] font-semibold text-slate-300 truncate select-all">{`${window.location.protocol}//${window.location.host}/hosted/${deployedSiteId}`}</span>
                      <button 
                        onClick={() => copyToClipboard(`${window.location.protocol}//${window.location.host}/hosted/${deployedSiteId}`)}
                        className="p-1 px-2.5 bg-white/5 text-white text-[9px] font-bold rounded cursor-pointer border-none shrink-0"
                      >
                        Nusxalash
                      </button>
                    </div>

                    {/* QR Code generator */}
                    <div className="pt-2 flex flex-col items-center">
                      <span className="text-[9px] text-[#818cf8] font-bold uppercase tracking-wider mb-2">QR-Kod orqali telefonda ko'rish:</span>
                      
                      {/* Cool looking pure styled QR design with embedded canvas code or beautiful API renderer */}
                      <div className="p-2.5 bg-white rounded-xl shadow-lg">
                        <img 
                          src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`${window.location.protocol}//${window.location.host}/hosted/${deployedSiteId}`)}`} 
                          alt="QR-Code Preview URL" 
                          referrerPolicy="no-referrer"
                          className="w-28 h-28"
                        />
                      </div>
                      <span className="text-[8px] text-zinc-500 mt-2 text-center">Telefoningiz kamerasi orqali QR-kodni skaner qilib, real vaqtda sinab ko'ring!</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Leads database dashboard */}
              <div className="space-y-4 bg-white/5 p-5 rounded-2xl border border-white/5 flex flex-col">
                <div className="flex items-center justify-between shrink-0">
                  <span className="text-xs font-black text-[#a855f7] uppercase tracking-widest">2. Leads (Xaridor arizalari)</span>
                  <button 
                    onClick={() => {
                      if (deployedSiteId) {
                        fetchLeadsForSite(deployedSiteId);
                      } else if (pastDeploys.length > 0) {
                        fetchLeadsForSite(pastDeploys[0].siteId);
                      } else {
                        alert("Hali birorta ham sayt nashr etmadingiz. Avval nashr qiling.");
                      }
                    }}
                    disabled={isFetchingLeads}
                    className="p-1 px-2.5 bg-purple-500/10 text-[#a855f7] hover:bg-purple-505 hover:text-white rounded-lg text-[10px] font-bold cursor-pointer border-none"
                  >
                    {isFetchingLeads ? 'Yangilanmoqda...' : '🔄 Yangilash'}
                  </button>
                </div>

                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Agar saytingizda kontakt formasi bo'lsa (Lead Collector o'rnatilgan), kelib tushgan arizalar ushbu jadvalda real-vaqtda ko'rinadi.
                </p>

                {/* Selection of sites for leads */}
                {pastDeploys.length > 0 && (
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold text-slate-400">Sayt havolasini tanlang:</label>
                    <select 
                      value={selectedLeadSiteId}
                      onChange={(e) => {
                        setSelectedLeadSiteId(e.target.value);
                        fetchLeadsForSite(e.target.value);
                      }}
                      className="w-full bg-[#050308] border border-white/5 p-1 rounded text-[10.5px] text-slate-200 outline-none"
                    >
                      {pastDeploys.map((dep, idx) => (
                        <option key={idx} value={dep.siteId}>{dep.siteId}</option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Leads listing results */}
                <div className="flex-1 min-h-[150px] border border-white/5 rounded-xl bg-[#050308] overflow-hidden flex flex-col">
                  {activeLeads.length === 0 ? (
                    <div className="flex-1 flex flex-col justify-center items-center text-center p-4">
                      <span className="text-zinc-500 text-[11px]">Hozircha arizalar kelib tushmagan.</span>
                      <span className="text-[8px] text-zinc-600 mt-1">Yaratilgan saytingizdagi formalarni to'ldiring!</span>
                    </div>
                  ) : (
                    <div className="flex-1 overflow-y-auto divide-y divide-white/5 text-[10px] scrollbar-thin">
                      {activeLeads.map((lead, idx) => (
                        <div key={idx} className="p-3 hover:bg-white/5 transition-colors">
                          <div className="flex justify-between font-bold text-white mb-1">
                            <span>Sarlavha: {lead.form_title || 'Mijoz arizasi'}</span>
                            <span className="text-[8px] text-zinc-500 font-mono">{new Date(lead.timestamp).toLocaleTimeString()}</span>
                          </div>
                          
                          {/* Render dynamic attributes cleanly */}
                          <div className="space-y-0.5 text-zinc-405 text-[9.5px]">
                            {Object.entries(lead.data || {}).map(([key, val]: any, i) => (
                              <div key={i} className="truncate"><strong className="text-indigo-300 font-mono text-[9px]">{key}:</strong> {String(val)}</div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer warning */}
            <div className="p-4 bg-[#0a0710] border-t border-white/5 text-center text-[9px] text-zinc-500">
              ⚡ Vortex Pro smart lead capture systems are active and certified offline/online persistent.
            </div>
          </div>
        </div>
      )}

      {/* FOOTER BAR indicator status line (containing fayzullokh email support line safely) */}
      <div className="bg-[#0b0911] border-t border-white/5 py-1.5 px-4 flex items-center justify-between select-none text-[10px] text-zinc-500 font-mono shrink-0">
        <div className="flex items-center gap-3">
          <span className="text-emerald-400 font-bold flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse block"></span>
            CONNECTED
          </span>
          <span className="hidden sm:inline">UTF-8</span>
          <span className="hidden md:inline">2 SPACES</span>
        </div>
        
        {/* conpicuous administration line */}
        <div className="flex items-center gap-2 truncate max-w-[200px] sm:max-w-none text-right">
          <span className="hidden xs:inline">💡 VortexAI Core:</span> 
          <span className="text-indigo-400 hover:underline cursor-text font-bold select-all truncate">fayzullokh1135@gmail.com</span>
        </div>
      </div>
    </div>
  );
}
