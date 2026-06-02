import React, { useState } from 'react';
import { Language, translations } from '../translations';

interface LoginViewProps {
  onNavigate: (view: string, params?: any) => void;
  onLoginSuccess: (user: any) => void;
  lang: Language;
  setLang: (newLang: Language) => void;
}

export default function LoginView({ onNavigate, onLoginSuccess, lang, setLang }: LoginViewProps) {
  const t = translations[lang] || translations.uz;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email) {
      setErrorMsg("Email kiritishingiz shart");
      return;
    }
    if (!password) {
      setErrorMsg("Parol kiritishingiz shart");
      return;
    }

    setIsLoading(true);

    // Sync with server list first to make sure we have any registration done on other devices
    try {
      const localUsers = JSON.parse(localStorage.getItem('vortex_users') || '[]');
      const res = await fetch('/api/sync/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ users: localUsers })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.users) {
          localStorage.setItem('vortex_users', JSON.stringify(data.users));
        }
      }
    } catch (err) {
      console.warn("[VortexAI Sync] Pre-login user sync offline fallback:", err);
    }

    // Verify against localStorage vortex_users
    const usersStr = localStorage.getItem('vortex_users') || '[]';
    const users = JSON.parse(usersStr);

    // Initial check for hardcoded admin if not existent
    const ADMIN_EMAIL = 'fayzullokh1135@gmail.com';
    const ADMIN_PASS = 'fayzullokh1135';

    // btoa is used in the original auth.js to store passwords
    const encodedPassword = btoa(password);

    let loggedInUser = users.find((u: any) => u.email === email && (u.password === encodedPassword || u.password === password));

    // Fallback if users is empty but it is the admin credentials
    if (!loggedInUser && email === ADMIN_EMAIL && password === ADMIN_PASS) {
      loggedInUser = {
        id: 'admin_001',
        firstName: 'Fayzullokh',
        lastName: '',
        name: 'Fayzullokh',
        email: ADMIN_EMAIL,
        plan: 'premium',
        isAdmin: true,
        files: [],
        joinedAt: Date.now()
      };
      
      // Save user to lists
      const currentUsers = [loggedInUser, ...users];
      localStorage.setItem('vortex_users', JSON.stringify(currentUsers));
    }

    if (loggedInUser) {
      setSuccessMsg("Muvaffaqiyatli tizimga kirildi! Yo'naltirilmoqda...");
      setIsLoading(false);
      
      const payload = {
        id: loggedInUser.id,
        name: loggedInUser.name || `${loggedInUser.firstName} ${loggedInUser.lastName}`.trim(),
        email: loggedInUser.email,
        plan: loggedInUser.plan || 'free',
        isAdmin: loggedInUser.email === ADMIN_EMAIL
      };

      // Set cookie-like state
      localStorage.setItem('vortex_user', JSON.stringify(payload));
      
      setTimeout(() => {
        onLoginSuccess(payload);
        onNavigate('chat');
      }, 800);
    } else {
      setIsLoading(false);
      setErrorMsg("Email yoki parol noto'g'ri kiritildi");
    }
  };

  const handleGoogleLogin = () => {
    const googleUser = {
      id: 'g_' + Date.now(),
      name: 'Google Foydalanuvchi',
      email: 'demo@gmail.com',
      plan: 'free',
      isAdmin: false
    };
    localStorage.setItem('vortex_user', JSON.stringify(googleUser));
    setSuccessMsg("Google orqali kirdingiz! Yo'naltirilmoqda...");
    setTimeout(() => {
      onLoginSuccess(googleUser);
      onNavigate('chat');
    }, 800);
  };

  return (
    <div className="relative min-h-screen bg-[#0a090f] flex flex-col justify-between overflow-hidden font-sans">
      {/* Background radial orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-15%] w-[600px] h-[600px] rounded-full bg-[#4285F4]/10 blur-[100px]" />
        <div className="absolute bottom-[-15%] right-[-15%] w-[500px] h-[500px] rounded-full bg-[#9B59B6]/10 blur-[100px]" />
      </div>

      {/* Auth Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-white/5 md:px-12">
        <button onClick={() => onNavigate('landing')} className="flex items-center gap-2 tracking-tight border-none bg-transparent cursor-pointer">
          <svg viewBox="0 0 28 28" fill="none" width="28" height="28" className="shrink-0 drop-shadow-[0_4px_8px_rgba(155,89,182,0.45)] animate-[pulse_3s_infinite_ease-in-out]">
            <defs>
              <linearGradient id="vortex3dBaseLogin" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="50%" stopColor="#9B59B6" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
              <linearGradient id="facetHighlightLogin" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="facetSoftLogin" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="facetShadowLogin" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.0" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="facetDeepShadowLogin" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.7" />
              </linearGradient>
              <filter id="glowFilterLogin" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path d="M14 2 L15.5 12.5 L26 14 L15.5 15.5 L14 26 L12.5 15.5 L2 14 L12.5 12.5 Z" fill="url(#vortex3dBaseLogin)" opacity="0.45" filter="url(#glowFilterLogin)" />
            <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#vortex3dBaseLogin)" />
            <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#facetHighlightLogin)" />
            <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#vortex3dBaseLogin)" />
            <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#facetSoftLogin)" />
            <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#vortex3dBaseLogin)" />
            <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#facetShadowLogin)" />
            <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#vortex3dBaseLogin)" />
            <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#facetDeepShadowLogin)" />
            <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#vortex3dBaseLogin)" />
            <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#facetDeepShadowLogin)" />
            <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#vortex3dBaseLogin)" />
            <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#facetDeepShadowLogin)" />
            <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#vortex3dBaseLogin)" />
            <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#facetShadowLogin)" />
            <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#vortex3dBaseLogin)" />
            <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#facetHighlightLogin)" />
            <circle cx="14" cy="14" r="1.3" fill="#FFFFFF" opacity="0.95" filter="url(#glowFilterLogin)" />
          </svg>
          <span className="text-lg font-bold text-white">{t.logo}</span>
        </button>
        <div className="flex items-center gap-3">
          <select 
            value={lang} 
            onChange={(e) => setLang(e.target.value as Language)}
            className="px-3 py-1.5 text-xs text-[#a89fc0] bg-white/5 hover:bg-white/10 border border-white/10 rounded-full cursor-pointer transition-all outline-none"
          >
            <option value="uz" className="bg-[#141220] text-white">UZ</option>
            <option value="en" className="bg-[#141220] text-white">EN</option>
            <option value="ru" className="bg-[#141220] text-white">RU</option>
          </select>
          <button onClick={() => onNavigate('signup')} className="px-5 py-2 text-sm font-medium text-[#a89fc0] hover:text-[#ede8f5] border border-white/5 hover:border-white/15 rounded-full bg-white/5 transition-all cursor-pointer">
            {t.signup}
          </button>
        </div>
      </nav>

      {/* Main card panel */}
      <main className="relative z-10 shrink-0 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[420px] bg-[#141220]/80 border border-white/5 backdrop-blur-2xl rounded-3xl p-8 md:p-10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-14 h-14 bg-[#4285f4]/10 border border-[#4285f4]/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <svg viewBox="0 0 40 40" fill="none" width="40" height="40" className="w-8 h-8">
                <path d="M20 3 L22 17 L36 20 L22 23 L20 37 L18 23 L4 20 L18 17 Z" fill="url(#logoGrad)" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-white tracking-tight">{t.auth.loginTitle}</h1>
            <p className="text-xs text-[#a89fc0] mt-1.5">
              {lang === 'uz' ? 'VortexAI hisobingizga kiring' : lang === 'en' ? 'Sign in to your VortexAI account' : 'Войдите в личный кабинет VortexAI'}
            </p>
          </div>

          {/* Success / Error Banners */}
          {errorMsg && (
            <div className="mb-4 px-4 py-3 bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl text-xs flex items-center gap-2">
              <span className="grow">⚠️ {errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="mb-4 px-4 py-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 rounded-xl text-xs flex items-center gap-2">
              <span className="grow">✅ {successMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#a89fc0]">{t.auth.email}</label>
              <input 
                type="email" 
                placeholder="email@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-2 focus:ring-[#4285F4]/10 transition-all font-sans"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#a89fc0]">{t.auth.password}</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder={lang === 'uz' ? "Parolingizni kiriting" : lang === 'en' ? "Enter your password" : "Введите ваш пароль"} 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-4 pr-12 py-3 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-2 focus:ring-[#4285F4]/10 transition-all font-sans"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6b6480] hover:text-[#a89fc0] transition-colors bg-transparent border-none cursor-pointer"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" fill="currentColor" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-[#a89fc0] hover:text-white select-none">
                <input 
                  type="checkbox" 
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded bg-white/5 border-white/5 text-[#4285F4] focus:ring-[#4285F4]/20" 
                />
                {lang === 'uz' ? 'Eslab qolish' : lang === 'en' ? 'Remember me' : 'Запомнить меня'}
              </label>
              <button 
                type="button" 
                onClick={() => onNavigate('forgot')} 
                className="text-[#4285F4] hover:underline bg-transparent border-none cursor-pointer"
              >
                {t.auth.forgotPass}
              </button>
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-3.5 mt-2 bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white font-semibold text-sm rounded-xl hover:opacity-95 transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <div className="flex gap-1.5 justify-center items-center">
                  <span className="w-2 h-2 rounded-full bg-white animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:0.4s]" />
                </div>
              ) : (
                <span>{t.auth.loginBtn}</span>
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-6">
            <div className="h-px bg-white/5 flex-1" />
            <span className="text-[10px] text-[#6b6480] uppercase tracking-widest font-bold">
              {lang === 'uz' ? 'yoki' : lang === 'en' ? 'or' : 'или'}
            </span>
            <div className="h-px bg-white/5 flex-1" />
          </div>

          <button 
            type="button" 
            onClick={handleGoogleLogin} 
            className="w-full py-3 bg-white/5 border border-white/5 hover:border-white/15 rounded-xl text-white font-medium text-sm hover:bg-white/10 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" className="shrink-0">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            {lang === 'uz' ? 'Google orqali kirish' : lang === 'en' ? 'Sign in with Google' : 'Войти через Google'}
          </button>

          <p className="text-center text-xs text-[#a89fc0] mt-8">
            {t.auth.dontHaveAcc}
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative py-6 border-t border-white/5 text-center text-[10px] text-[#6b6480]">
        &copy; 2026 VortexAI. {lang === 'uz' ? 'Barcha huquqlar himoyalangan.' : lang === 'en' ? 'All rights reserved.' : 'Все права защищены.'}
      </footer>
    </div>
  );
}
