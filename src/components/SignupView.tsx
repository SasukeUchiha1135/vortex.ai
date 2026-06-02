import React, { useState, useRef } from 'react';
import { Language, translations } from '../translations';

interface SignupViewProps {
  onNavigate: (view: string, params?: any) => void;
  onLoginSuccess: (user: any) => void;
  lang: Language;
  setLang: (newLang: Language) => void;
}

interface UploadedFile {
  name: string;
  size: number;
  type: string;
}

export default function SignupView({ onNavigate, onLoginSuccess, lang, setLang }: SignupViewProps) {
  const t = translations[lang] || translations.uz;
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [terms, setTerms] = useState(false);
  
  const [showPass, setShowPass] = useState(false);
  const [showPass2, setShowPass2] = useState(false);
  
  // File upload state
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Password strength calculation
  const getPasswordStrength = () => {
    if (!password) return { percentage: 0, color: 'bg-transparent', label: '' };
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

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

  const handleFileUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFiles = (incomingFiles: FileList | null) => {
    if (!incomingFiles) return;
    const array = Array.from(incomingFiles);
    
    const newFiles: UploadedFile[] = [];
    for (const f of array) {
      if (f.size > 50 * 1024 * 1024) {
        setErrorMsg(`Fayl 50MB dan oshmasligi kerak: ${f.name}`);
        return;
      }
      if (!files.find(existing => existing.name === f.name)) {
        newFiles.push({
          name: f.name,
          size: f.size,
          type: f.type
        });
      }
    }
    setFiles([...files, ...newFiles]);
  };

  const removeFile = (name: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFiles(files.filter(f => f.name !== name));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!firstName) { showErr("Ism kiritishingiz shart"); return; }
    if (!lastName) { showErr("Familiya kiritishingiz shart"); return; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showErr("To'g'ri email manzil kiriting"); return; }
    if (!password) { showErr("Parol kiritishingiz shart"); return; }
    if (password.length < 8) { showErr("Parol kamida 8 ta belgi bo'lishi kerak"); return; }
    if (password !== confirmPassword) { showErr("Parollar mos kelmadi"); return; }
    if (!terms) { showErr("Foydalanish shartlariga rozilik bildiring"); return; }

    setIsLoading(true);

    // Sync with server list first to fetch registrations from other client devices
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
      console.warn("[VortexAI Sync] Pre-registration user sync offline fallback:", err);
    }

    const usersStr = localStorage.getItem('vortex_users') || '[]';
    const users = JSON.parse(usersStr);

    if (users.find((u: any) => u.email === email)) {
      setIsLoading(false);
      showErr("Bu email orqali allaqachon ro'yxatdan o'tilgan");
      return;
    }

    const newUser = {
      id: 'u_' + Date.now(),
      firstName,
      lastName,
      name: `${firstName} ${lastName}`.trim(),
      email,
      password: btoa(password), // Base64 encoding password
      plan: 'free',
      isAdmin: false,
      files: files,
      joinedAt: Date.now()
    };

    users.push(newUser);
    localStorage.setItem('vortex_users', JSON.stringify(users));

    // Push new account immediately to cloud master DB
    try {
      await fetch('/api/sync/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ users })
      });
    } catch (err) {
      console.warn("[VortexAI Sync] Post-registration cloud push fallback:", err);
    }

    // Sign in immediately too
    const userPayload = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      plan: 'free',
      isAdmin: false
    };

    localStorage.setItem('vortex_user', JSON.stringify(userPayload));

    setSuccessMsg("Hisob muvaffaqiyatli tantana qilindi! Yo'naltirilmoqda...");
    setIsLoading(false);

    setTimeout(() => {
      onLoginSuccess(userPayload);
      onNavigate('chat');
    }, 800);
  };

  const showErr = (msg: string) => {
    setErrorMsg(msg);
  };

  const strength = getPasswordStrength();

  const handleGoogleLogin = () => {
    const googleUser = {
      id: 'g_' + Date.now(),
      name: 'Google Foydalanuvchi',
      email: 'demo@gmail.com',
      plan: 'free',
      isAdmin: false
    };
    localStorage.setItem('vortex_user', JSON.stringify(googleUser));
    setSuccessMsg("Google orqali ro'yxatdan o'tildi! Yo'naltirilmoqda...");
    setTimeout(() => {
      onLoginSuccess(googleUser);
      onNavigate('chat');
    }, 800);
  };

  return (
    <div className="relative min-h-screen bg-[#0a090f] flex flex-col justify-between overflow-x-hidden pt-4 font-sans">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-15%] w-[600px] h-[600px] rounded-full bg-[#4285F4]/10 blur-[100px]" />
        <div className="absolute bottom-[-15%] right-[-15%] w-[500px] h-[500px] rounded-full bg-[#9B59B6]/10 blur-[100px]" />
      </div>

      {/* Auth Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-4 border-b border-white/5 md:px-12">
        <button onClick={() => onNavigate('landing')} className="flex items-center gap-2 border-none bg-transparent cursor-pointer">
          <svg viewBox="0 0 28 28" fill="none" width="28" height="28" className="shrink-0 drop-shadow-[0_4px_8px_rgba(155,89,182,0.45)] animate-[pulse_3s_infinite_ease-in-out]">
            <defs>
              <linearGradient id="vortex3dBaseSignup" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="50%" stopColor="#9B59B6" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
              <linearGradient id="facetHighlightSignup" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="facetSoftSignup" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="facetShadowSignup" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.0" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="facetDeepShadowSignup" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.7" />
              </linearGradient>
              <filter id="glowFilterSignup" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path d="M14 2 L15.5 12.5 L26 14 L15.5 15.5 L14 26 L12.5 15.5 L2 14 L12.5 12.5 Z" fill="url(#vortex3dBaseSignup)" opacity="0.45" filter="url(#glowFilterSignup)" />
            <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#vortex3dBaseSignup)" />
            <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#facetHighlightSignup)" />
            <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#vortex3dBaseSignup)" />
            <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#facetSoftSignup)" />
            <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#vortex3dBaseSignup)" />
            <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#facetShadowSignup)" />
            <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#vortex3dBaseSignup)" />
            <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#facetDeepShadowSignup)" />
            <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#vortex3dBaseSignup)" />
            <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#facetDeepShadowSignup)" />
            <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#vortex3dBaseSignup)" />
            <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#facetDeepShadowSignup)" />
            <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#vortex3dBaseSignup)" />
            <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#facetShadowSignup)" />
            <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#vortex3dBaseSignup)" />
            <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#facetHighlightSignup)" />
            <circle cx="14" cy="14" r="1.3" fill="#FFFFFF" opacity="0.95" filter="url(#glowFilterSignup)" />
          </svg>
          <span className="text-lg font-bold text-white tracking-tight">VortexAI</span>
        </button>
        <button onClick={() => onNavigate('login')} className="px-5 py-2 text-sm font-medium text-[#a89fc0] hover:text-[#ede8f5] border border-white/5 hover:border-white/15 rounded-full bg-white/5 transition-all cursor-pointer">
          Kirish
        </button>
      </nav>

      {/* Main Container */}
      <main className="relative z-10 flex items-center justify-center px-4 py-8 shrink-0">
        <div className="w-full max-w-[480px] bg-[#141220]/80 border border-white/5 backdrop-blur-2xl rounded-3xl p-6 md:p-8 shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-12 h-12 bg-[#4285f4]/10 border border-[#4285f4]/20 rounded-2xl flex items-center justify-center mx-auto mb-3">
              <svg viewBox="0 0 40 40" fill="none" width="40" height="40" className="w-8 h-8">
                <path d="M20 3 L22 17 L36 20 L22 23 L20 37 L18 23 L4 20 L18 17 Z" fill="url(#logoGrad)" />
              </svg>
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">Hisob yaratish</h1>
            <p className="text-xs text-[#a89fc0] mt-1">VortexAI ga qo'shiling — bepul boshlang</p>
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
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#a89fc0]">Ism *</label>
                <input 
                  type="text" 
                  placeholder="Ismingiz" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-2 focus:ring-[#4285F4]/10 transition-all font-sans"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold text-[#a89fc0]">Familiya *</label>
                <input 
                  type="text" 
                  placeholder="Familiyangiz" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-2 focus:ring-[#4285F4]/10 transition-all font-sans"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#a89fc0]">Email *</label>
              <input 
                type="email" 
                placeholder="email@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-2 focus:ring-[#4285F4]/10 transition-all font-sans"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#a89fc0]">Parol *</label>
              <div className="relative">
                <input 
                  type={showPass ? "text" : "password"} 
                  placeholder="Kamida 8 ta belgi" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-3 pr-10 py-2.5 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-2 focus:ring-[#4285F4]/10 transition-all font-sans"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b6480] hover:text-[#a89fc0] bg-transparent border-none cursor-pointer"
                >
                  👁️
                </button>
              </div>
              
              {/* Strength indicator */}
              {password && (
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
              <label className="text-xs font-semibold text-[#a89fc0]">Parolni tasdiqlang *</label>
              <div className="relative">
                <input 
                  type={showPass2 ? "text" : "password"} 
                  placeholder="Parolni qayta kiriting" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-3 pr-10 py-2.5 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-2 focus:ring-[#4285F4]/10 transition-all font-sans"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPass2(!showPass2)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b6480] hover:text-[#a89fc0] bg-transparent border-none cursor-pointer"
                >
                  👁️
                </button>
              </div>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#a89fc0] cursor-pointer pt-1 hover:text-white select-none">
              <input 
                type="checkbox" 
                checked={terms}
                onChange={(e) => setTerms(e.target.checked)}
                className="mt-0.5 rounded bg-white/5 border-white/5 text-[#4285F4] focus:ring-[#4285F4]/20"
              />
              <span>
                Men <a href="#" onClick={(e) => e.preventDefault()} className="text-[#4285F4] hover:underline font-semibold">Foydalanish shartlari</a> va <a href="#" onClick={(e) => e.preventDefault()} className="text-[#4285F4] hover:underline font-semibold">Maxfiylik siyosati</a>ga roziman
              </span>
            </label>

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full py-3.5 mt-2 bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white font-semibold text-sm rounded-xl hover:opacity-95 transform hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer flex items-center justify-center"
            >
              {isLoading ? (
                <div className="flex gap-1.5 justify-center items-center">
                  <span className="w-2 h-2 rounded-full bg-white animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-white animate-bounce [animation-delay:0.4s]" />
                </div>
              ) : (
                "Hisob yaratish"
              )}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px bg-white/5 flex-1" />
            <span className="text-[10px] text-[#6b6480] uppercase tracking-widest font-bold">yoki</span>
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
            Google orqali ro'yxatdan o'tish
          </button>

          <p className="text-center text-xs text-[#a89fc0] mt-6">
            Hisobingiz bormi? <button onClick={() => onNavigate('login')} className="text-[#4285F4] hover:underline font-semibold bg-transparent border-none cursor-pointer">Kiring</button>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative py-6 border-t border-white/5 text-center text-[10px] text-[#6b6480]">
        © 2026 VortexAI. Barcha huquqlar himoyalangan.
      </footer>
    </div>
  );
}
