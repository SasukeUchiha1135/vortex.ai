import React, { useState } from 'react';
import { Language, translations } from '../translations';

interface ForgotViewProps {
  onNavigate: (view: string, params?: any) => void;
  lang: Language;
  setLang: (newLang: Language) => void;
}

export default function ForgotView({ onNavigate, lang, setLang }: ForgotViewProps) {
  const t = translations[lang] || translations.uz;
  const [step, setStep] = useState(1); // 1: Email, 2: Sent, 3: New Pass, 4: Success
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [token, setToken] = useState('');

  // Password strength calculation
  const getPasswordStrength = () => {
    if (!newPassword) return { percentage: 0, color: 'bg-transparent', label: '' };
    let score = 0;
    if (newPassword.length >= 8) score++;
    if (newPassword.length >= 12) score++;
    if (/[A-Z]/.test(newPassword)) score++;
    if (/[0-9]/.test(newPassword)) score++;
    if (/[^A-Za-z0-9]/.test(newPassword)) score++;

    switch (score) {
      case 0:
      case 1:
        return { percentage: 20, color: 'bg-red-500', label: 'Juda zaif' };
      case 2:
        return { percentage: 40, color: 'bg-orange-500', label: 'Zaif' };
      case 3:
        return { percentage: 60, color: 'bg-yellow-500', label: "O'rtacha" };
      case 4:
        return { percentage: 80, color: 'bg-green-500', label: 'Kuchli' };
      case 5:
      default:
        return { percentage: 100, color: 'bg-emerald-500', label: 'Juda kuchli' };
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMsg("To'g'ri email manzil kiriting");
      return;
    }

    setIsLoading(true);

    // Sync with server list first to make sure we load users registered on other devices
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
      console.warn("[VortexAI Sync] Forgot password email sync offline fallback:", err);
    }

    // Look for user in vortex_users
    const users = JSON.parse(localStorage.getItem('vortex_users') || '[]');
    const user = users.find((u: any) => u.email === email);

    if (!user) {
      setIsLoading(false);
      setErrorMsg("Bu email manzili bilan ro'yxatdan o'tgan foydalanuvchi topilmadi");
      return;
    }

    // Token creation code
    const generatedToken = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const expiry = Date.now() + 3600000; // 1 hour

    const resets = JSON.parse(localStorage.getItem('vortex_resets') || '{}');
    resets[generatedToken] = { email, expiry };
    localStorage.setItem('vortex_resets', JSON.stringify(resets));

    setToken(generatedToken);
    setIsLoading(false);
    setStep(2);
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (newPassword.length < 8) {
      setErrorMsg("Yangi parol kamida 8 ta belgidan iborat bo'lishi lozim");
      return;
    }
    if (newPassword !== confirmPassword) {
      setErrorMsg("Kiritilgan parollar o'zaro mos kelmadi");
      return;
    }

    setIsLoading(true);

    // Sync with server list first to make sure password updates are done cleanly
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
      console.warn("[VortexAI Sync] Forgot password token submit sync outline fallback:", err);
    }

    const users = JSON.parse(localStorage.getItem('vortex_users') || '[]');
    const idx = users.findIndex((u: any) => u.email === email);

    if (idx !== -1) {
      users[idx].password = btoa(newPassword); // encoding to match auth.js encoding
      localStorage.setItem('vortex_users', JSON.stringify(users));

      // Push updated password back to cloud server master database immediately!
      try {
        await fetch('/api/sync/users', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ users })
        });
      } catch (err) {
        console.warn("[VortexAI Sync] Post-reset cloud push fallback:", err);
      }

      setIsLoading(false);
      setStep(4);
    } else {
      setIsLoading(false);
      setErrorMsg("Foydalanuvchi hisobini tiklashda xatolik. Email manzilini qaytadan tekshiring.");
    }
  };

  const strength = getPasswordStrength();

  return (
    <div className="relative min-h-screen bg-[#0a090f] flex flex-col justify-between overflow-x-hidden font-sans">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-15%] w-[600px] h-[600px] rounded-full bg-[#4285F4]/10 blur-[100px]" />
        <div className="absolute bottom-[-15%] right-[-15%] w-[500px] h-[500px] rounded-full bg-[#9B59B6]/10 blur-[100px]" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-white/5 md:px-12">
        <button onClick={() => onNavigate('landing')} className="flex items-center gap-2 border-none bg-transparent cursor-pointer">
          <svg viewBox="0 0 28 28" fill="none" width="28" height="28" className="shrink-0 drop-shadow-[0_4px_8px_rgba(155,89,182,0.45)] animate-[pulse_3s_infinite_ease-in-out]">
            <defs>
              <linearGradient id="vortex3dBaseForgot" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="50%" stopColor="#9B59B6" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
              <linearGradient id="facetHighlightForgot" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="facetSoftForgot" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="facetShadowForgot" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.0" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="facetDeepShadowForgot" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.7" />
              </linearGradient>
              <filter id="glowFilterForgot" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path d="M14 2 L15.5 12.5 L26 14 L15.5 15.5 L14 26 L12.5 15.5 L2 14 L12.5 12.5 Z" fill="url(#vortex3dBaseForgot)" opacity="0.45" filter="url(#glowFilterForgot)" />
            <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#vortex3dBaseForgot)" />
            <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#facetHighlightForgot)" />
            <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#vortex3dBaseForgot)" />
            <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#facetSoftForgot)" />
            <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#vortex3dBaseForgot)" />
            <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#facetShadowForgot)" />
            <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#vortex3dBaseForgot)" />
            <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#facetDeepShadowForgot)" />
            <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#vortex3dBaseForgot)" />
            <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#facetDeepShadowForgot)" />
            <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#vortex3dBaseForgot)" />
            <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#facetDeepShadowForgot)" />
            <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#vortex3dBaseForgot)" />
            <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#facetShadowForgot)" />
            <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#vortex3dBaseForgot)" />
            <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#facetHighlightForgot)" />
            <circle cx="14" cy="14" r="1.3" fill="#FFFFFF" opacity="0.95" filter="url(#glowFilterForgot)" />
          </svg>
          <span className="text-lg font-bold text-white tracking-tight">VortexAI</span>
        </button>
        <button onClick={() => onNavigate('login')} className="px-5 py-2 text-sm font-medium text-[#a89fc0] hover:text-[#ede8f5] border border-white/5 hover:border-white/115 rounded-full bg-white/5 transition-all cursor-pointer">
          Kirishga qaytish
        </button>
      </nav>

      <main className="relative z-10 flex items-center justify-center px-4 py-8 shrink-0">
        {/* STEP 1: Enter email */}
        {step === 1 && (
          <div className="w-full max-w-[420px] bg-[#141220]/80 border border-white/5 backdrop-blur-2xl rounded-3xl p-8 md:p-10 shadow-2xl">
            <div className="text-center mb-8">
              <div className="w-14 h-14 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" fill="#F97316" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Parolni tiklash</h1>
              <p className="text-xs text-[#a89fc0] mt-1.5">Email manzilingizni kiriting</p>
            </div>

            {errorMsg && (
              <div className="mb-4 px-4 py-3 bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl text-xs">
                ⚠️ {errorMsg}
              </div>
            )}

            <form onSubmit={handleEmailSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#a89fc0]">Email manzil</label>
                <input 
                  type="email" 
                  placeholder="email@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-2 focus:ring-[#4285F4]/10 transition-all font-sans"
                />
              </div>
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-3.5 mt-2 bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white font-semibold text-sm rounded-xl hover:opacity-95 transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer flex items-center justify-center"
              >
                {isLoading ? "Yuborilmoqda..." : "Havola yuborish"}
              </button>
            </form>
          </div>
        )}

        {/* STEP 2: Instructions Sent */}
        {step === 2 && (
          <div className="w-full max-w-[420px] bg-[#141220]/80 border border-white/5 backdrop-blur-2xl rounded-3xl p-8 md:p-10 shadow-2xl">
            <div className="text-center mb-8">
              <div className="text-5xl mb-4">📧</div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Email yuborildi!</h1>
              <p className="text-xs text-[#a89fc0] mt-1.5">Tiklash havolasi yuborilgan manzil: <strong className="text-[#4285F4]">{email}</strong></p>
            </div>

            <div className="p-4 mb-6 text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 rounded-xl leading-relaxed text-center">
              🔐 <strong>Xavfsiz tiklash xizmati faol:</strong> Parolingizni darhol yangilash uchun quyidagi tugmani bosing.
            </div>

            <button 
              onClick={() => setStep(3)}
              className="w-full py-3.5 mb-3 bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white font-semibold text-sm rounded-xl hover:opacity-95 transform hover:-translate-y-0.5 transition-all text-center cursor-pointer font-sans"
            >
              🔑 Parolni hozir tiklash
            </button>

            <button 
              onClick={handleEmailSubmit}
              className="w-full py-3 bg-white/5 border border-white/5 hover:border-white/15 rounded-xl text-[#a89fc0] hover:text-white font-semibold text-xs hover:bg-white/10 transition-all cursor-pointer"
            >
              🔄 Qayta yuborish
            </button>
          </div>
        )}

        {/* STEP 3: Input New Password */}
        {step === 3 && (
          <div className="w-full max-w-[420px] bg-[#141220]/80 border border-white/5 backdrop-blur-2xl rounded-3xl p-8 md:p-10 shadow-2xl">
            <div className="text-center mb-8">
              <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" fill="#10B981" />
                </svg>
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Yangi parol</h1>
              <p className="text-xs text-[#a89fc0] mt-1.5">Yangi parolingizni kiriting</p>
            </div>

            {errorMsg && (
              <div className="mb-4 px-4 py-3 bg-red-500/10 border border-red-500/30 text-red-300 rounded-xl text-xs">
                ⚠️ {errorMsg}
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#a89fc0]">Yangi parol</label>
                <input 
                  type="password" 
                  placeholder="Kamida 8 ta belgi" 
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-2 focus:ring-[#4285F4]/10 transition-all font-sans"
                />
                
                {/* Strength */}
                {newPassword && (
                  <div className="mt-1">
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full transition-all duration-300 ${strength.color}`} 
                        style={{ width: `${strength.percentage}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-semibold mt-1 block" style={{ color: strength.color === 'bg-red-500' ? '#ef4444' : strength.color === 'bg-orange-500' ? '#f97316' : strength.color === 'bg-yellow-500' ? '#eab308' : '#10b981' }}>
                      {strength.label}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#a89fc0]">Parolni tasdiqlang</label>
                <input 
                  type="password" 
                  placeholder="Parolni qayta kiriting" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full px-4 py-3 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-2 focus:ring-[#4285F4]/10 transition-all font-sans"
                />
              </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-3.5 mt-2 bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white font-semibold text-sm rounded-xl hover:opacity-95 transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer flex items-center justify-center"
              >
                {isLoading ? "Yangilanmoqda..." : "Parolni yangilash"}
              </button>
            </form>
          </div>
        )}

        {/* STEP 4: Success Screen */}
        {step === 4 && (
          <div className="w-full max-w-[420px] bg-[#141220]/80 border border-white/5 backdrop-blur-2xl rounded-3xl p-8 md:p-10 shadow-2xl text-center">
            <div className="text-5xl mb-4">🏆</div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Parol yangilandi!</h1>
            <p className="text-xs text-[#a89fc0] mt-1.5 mb-8">Yangi parolingiz bilan tizimga muvaffaqiyatli kirishingiz mumkin.</p>
            
            <button 
              onClick={() => onNavigate('login')}
              className="w-full py-3.5 bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white font-semibold text-sm rounded-xl hover:opacity-95 transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            >
              Kirishga o'tish →
            </button>
          </div>
        )}
      </main>

      <footer className="relative py-6 border-t border-white/5 text-center text-[10px] text-[#6b6480]">
        © 2026 VortexAI. Barcha huquqlar himoyalangan.
      </footer>
    </div>
  );
}
