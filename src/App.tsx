import React, { useState, useEffect } from 'react';
import LandingView from './components/LandingView';
import LoginView from './components/LoginView';
import SignupView from './components/SignupView';
import ForgotView from './components/ForgotView';
import PricingView from './components/PricingView';
import ChatView from './components/ChatView';
import AdminView from './components/AdminView';
import OctoCheckoutView from './components/OctoCheckoutView';
import { Language } from './translations';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('landing');
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [viewParams, setViewParams] = useState<any>(null);
  const [lang, setLang] = useState<Language>(() => (localStorage.getItem('vortex_lang') as Language) || 'uz');
  const [showPaymentSuccess, setShowPaymentSuccess] = useState<string | null>(null);

  const handleSetLang = (newLang: Language) => {
    setLang(newLang);
    localStorage.setItem('vortex_lang', newLang);
  };

  // Sync local users database with server master database
  const syncUsersWithServer = async (customUsersList?: any[]) => {
    try {
      const localUsers = customUsersList || JSON.parse(localStorage.getItem('vortex_users') || '[]');
      const res = await fetch('/api/sync/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ users: localUsers })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.users) {
          localStorage.setItem('vortex_users', JSON.stringify(data.users));
          
          // Refresh logged-in user profile with server changes
          const cachedUserStr = localStorage.getItem('vortex_user');
          if (cachedUserStr) {
            const cachedUser = JSON.parse(cachedUserStr);
            const serverMatched = data.users.find((u: any) => u.email.toLowerCase() === cachedUser.email.toLowerCase());
            if (serverMatched) {
              const updatedPayload = {
                ...cachedUser,
                id: serverMatched.id,
                name: serverMatched.name || `${serverMatched.firstName} ${serverMatched.lastName}`.trim(),
                plan: serverMatched.plan || 'free',
                isAdmin: serverMatched.isAdmin || serverMatched.email === 'fayzullokh1135@gmail.com',
                subscriptionExpiresAt: serverMatched.subscriptionExpiresAt,
                subscriptionType: serverMatched.subscriptionType
              };
              localStorage.setItem('vortex_user', JSON.stringify(updatedPayload));
              setCurrentUser(updatedPayload);
            }
          }
        }
      }
    } catch (err) {
      console.warn("[VortexAI Sync] Global users sync offline fallback:", err);
    }
  };

  useEffect(() => {
    // Ensure light mode classes are removed
    document.documentElement.classList.remove('light');
    localStorage.removeItem('vortex_theme');

    // Background cloud sync master users list right away on mount
    syncUsersWithServer();
  }, []);

  useEffect(() => {
    // Check if user is logged in
    const cachedUser = localStorage.getItem('vortex_user');
    let parsedUser: any = null;
    if (cachedUser) {
      try {
        parsedUser = JSON.parse(cachedUser);
        
        // Subscription auto-downgrade check on mount
        if (parsedUser && parsedUser.plan !== 'free' && parsedUser.subscriptionExpiresAt && Date.now() > parsedUser.subscriptionExpiresAt) {
          parsedUser.plan = 'free';
          delete parsedUser.subscriptionExpiresAt;
          delete parsedUser.subscriptionType;
          localStorage.setItem('vortex_user', JSON.stringify(parsedUser));
          
          // Update in user list vortex_users
          const users = JSON.parse(localStorage.getItem('vortex_users') || '[]');
          const idx = users.findIndex((u: any) => u.id === parsedUser.id);
          if (idx !== -1) {
            users[idx].plan = 'free';
            delete users[idx].subscriptionExpiresAt;
            delete users[idx].subscriptionType;
            localStorage.setItem('vortex_users', JSON.stringify(users));
          }
        }
      } catch (e) {
        console.error(e);
      }
    }

    // Process redirect parameter from secure payment gateway (Octo / Payme / Paynet / Visa)
    const urlParams = new URLSearchParams(window.location.search);
    const pSuccess = urlParams.get('p_success');
    const pPlan = urlParams.get('p_plan');
    
    if (pSuccess === 'true' && pPlan && parsedUser) {
      const planLower = pPlan.toLowerCase();
      if (planLower === 'pro' || planLower === 'premium') {
        parsedUser.plan = planLower;
        const isYearly = urlParams.get('p_yearly') === 'true' || urlParams.get('isYearly') === 'true';
        const durationMs = isYearly ? 365 * 24 * 60 * 60 * 1000 : 30 * 24 * 60 * 60 * 1000;
        parsedUser.subscriptionExpiresAt = Date.now() + durationMs;
        parsedUser.subscriptionType = isYearly ? 'yearly' : 'monthly';

        // Save local state
        localStorage.setItem('vortex_user', JSON.stringify(parsedUser));

        // Update in central list vortex_users
        const users = JSON.parse(localStorage.getItem('vortex_users') || '[]');
        const idx = users.findIndex((u: any) => u.id === parsedUser.id);
        if (idx !== -1) {
          users[idx].plan = planLower;
          users[idx].subscriptionExpiresAt = parsedUser.subscriptionExpiresAt;
          users[idx].subscriptionType = parsedUser.subscriptionType;
          localStorage.setItem('vortex_users', JSON.stringify(users));
        }

        // Set payment success banner state
        setShowPaymentSuccess(planLower === 'premium' ? 'Premium' : 'Pro');

        // Clean up URL query parameters to avoid re-triggering and look clean
        const newUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, document.title, newUrl);
      }
    }

    if (parsedUser) {
      setCurrentUser(parsedUser);
      if (urlParams.get('p_octo_checkout') === 'true') {
        setCurrentView('octo_checkout');
      } else {
        setCurrentView('chat');
      }
    } else {
      if (urlParams.get('p_octo_checkout') === 'true') {
        setCurrentView('octo_checkout');
      }
    }

    // Default admin check
    const ADMIN_EMAIL = 'fayzullokh1135@gmail.com';
    const ADMIN_PASS = 'fayzullokh1135';
    const users = JSON.parse(localStorage.getItem('vortex_users') || '[]');
    
    // Ensure admin user exists in list
    if (!users.find((u: any) => u.email === ADMIN_EMAIL)) {
      users.unshift({
        id: 'admin_001',
        firstName: 'Fayzullokh',
        lastName: '',
        name: 'Fayzullokh',
        email: ADMIN_EMAIL,
        password: btoa(ADMIN_PASS), // encoded password format matching auth.js
        plan: 'premium',
        isAdmin: true,
        files: [],
        joinedAt: Date.now()
      });
      localStorage.setItem('vortex_users', JSON.stringify(users));
    }
  }, []);

  // Periodic active check to auto-downgrade expired plan
  useEffect(() => {
    if (currentUser && currentUser.plan !== 'free' && currentUser.subscriptionExpiresAt) {
      const checkAndDowngrade = () => {
        if (Date.now() > currentUser.subscriptionExpiresAt) {
          const updated = { ...currentUser, plan: 'free' };
          delete updated.subscriptionExpiresAt;
          delete updated.subscriptionType;
          setCurrentUser(updated);
          localStorage.setItem('vortex_user', JSON.stringify(updated));

          // Update in user list vortex_users
          const users = JSON.parse(localStorage.getItem('vortex_users') || '[]');
          const idx = users.findIndex((u: any) => u.id === currentUser.id);
          if (idx !== -1) {
            users[idx].plan = 'free';
            delete users[idx].subscriptionExpiresAt;
            delete users[idx].subscriptionType;
            localStorage.setItem('vortex_users', JSON.stringify(users));
          }
        }
      };

      // Check immediately
      checkAndDowngrade();

      // Check every 30 seconds
      const interval = setInterval(checkAndDowngrade, 30000);
      return () => clearInterval(interval);
    }
  }, [currentUser]);

  const handleNavigate = (view: string, params: any = null) => {
    setCurrentView(view);
    setViewParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoginSuccess = (user: any) => {
    setCurrentUser(user);
  };

  const handleUpdatePlan = (newPlan: 'free' | 'pro' | 'premium', isYearly?: boolean) => {
    if (currentUser) {
      const updated = { ...currentUser, plan: newPlan };
      
      if (newPlan !== 'free') {
        const durationMs = isYearly ? 365 * 24 * 60 * 60 * 1000 : 30 * 24 * 60 * 60 * 1000;
        updated.subscriptionExpiresAt = Date.now() + durationMs;
        updated.subscriptionType = isYearly ? 'yearly' : 'monthly';
      } else {
        delete updated.subscriptionExpiresAt;
        delete updated.subscriptionType;
      }

      setCurrentUser(updated);
      localStorage.setItem('vortex_user', JSON.stringify(updated));

      // Update in user list vortex_users
      const users = JSON.parse(localStorage.getItem('vortex_users') || '[]');
      const idx = users.findIndex((u: any) => u.id === currentUser.id);
      if (idx !== -1) {
        users[idx].plan = newPlan;
        if (newPlan !== 'free') {
          users[idx].subscriptionExpiresAt = updated.subscriptionExpiresAt;
          users[idx].subscriptionType = updated.subscriptionType;
        } else {
          delete users[idx].subscriptionExpiresAt;
          delete users[idx].subscriptionType;
        }
        localStorage.setItem('vortex_users', JSON.stringify(users));
      }
      
      // Sync plan updates right away to server db
      syncUsersWithServer(users);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('vortex_user');
    setCurrentUser(null);
    setCurrentView('landing');
  };

  return (
    <div className="font-sans antialiased text-[#ede8f5] bg-[#0a090f] min-h-screen">
      {currentView === 'landing' && (
        <LandingView onNavigate={handleNavigate} lang={lang} setLang={handleSetLang} />
      )}
      {currentView === 'login' && (
        <LoginView onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} lang={lang} setLang={handleSetLang} />
      )}
      {currentView === 'signup' && (
        <SignupView onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} lang={lang} setLang={handleSetLang} />
      )}
      {currentView === 'forgot' && (
        <ForgotView onNavigate={handleNavigate} lang={lang} setLang={handleSetLang} />
      )}
      {currentView === 'pricing' && (
        <PricingView 
          onNavigate={handleNavigate} 
          currentUser={currentUser} 
          onUpdatePlan={handleUpdatePlan} 
          selectedPlanParam={viewParams?.plan} 
          isYearlyParam={viewParams?.isYearly}
          lang={lang}
          setLang={handleSetLang}
        />
      )}
      {currentView === 'chat' && (
        <ChatView onNavigate={handleNavigate} currentUser={currentUser} onLogout={handleLogout} lang={lang} setLang={handleSetLang} />
      )}
      {currentView === 'admin' && (
        <AdminView onNavigate={handleNavigate} currentUser={currentUser} lang={lang} setLang={handleSetLang} />
      )}
      {currentView === 'octo_checkout' && (
        <OctoCheckoutView onNavigate={handleNavigate} lang={lang} />
      )}

      {/* Modern custom toast / celebration dialog for real payment success */}
      {showPaymentSuccess && (
        <div className="fixed inset-0 bg-[#07060b]/90 z-[9999] flex items-center justify-center p-4 backdrop-blur-xl animate-fade-in">
          <div className="bg-[#12101a] border border-[#9B59B6]/30 rounded-3xl p-8 max-w-md w-full text-center relative shadow-[0_0_50px_rgba(155,89,182,0.15)] overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#9B59B6] via-indigo-500 to-[#3498DB]" />
            
            {/* Visual celebration particles/icon */}
            <div className="w-20 h-20 bg-gradient-to-tr from-[#9B59B6]/20 to-indigo-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-[#9B59B6]/40 relative">
              <div className="absolute inset-0 bg-[#9B59B6]/10 rounded-full blur-xl animate-pulse" />
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-[#9B59B6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
              </svg>
            </div>

            <h3 className="text-2xl font-black text-white mb-2 tracking-tight">
              {lang === 'uz' ? 'Xarid muvaffaqiyatli yakunlandi!' : 'Payment Completed Successfully!'}
            </h3>
            
            <p className="text-sm text-slate-300 mb-6 leading-relaxed">
              {lang === 'uz' ? (
                <>
                  Tabriklaymiz! Sizning obunangiz muvaffaqiyatli ravishda <span className="font-extrabold text-[#9B59B6] uppercase">{showPaymentSuccess}</span> tarifiga yangilandi. Endi VortexAI ning barcha premium imkoniyatlari siz uchun to'liq ochiq!
                </>
              ) : (
                <>
                  Congratulations! Your account has been successfully upgraded to <span className="font-extrabold text-[#9B59B6] uppercase">{showPaymentSuccess}</span>. All premium capabilities of VortexAI are now fully unlocked!
                </>
              )}
            </p>

            <div className="bg-[#191624] border border-white/5 rounded-2xl p-4 mb-6 flex items-center justify-between text-left">
              <div>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">{lang === 'uz' ? 'Faol Tarif' : 'Active Plan'}</p>
                <p className="text-sm font-bold text-white uppercase">{showPaymentSuccess}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 uppercase tracking-wider">{lang === 'uz' ? "Status" : "Status"}</p>
                <p className="text-sm font-bold text-green-400 flex items-center gap-1">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-ping" />
                  {lang === 'uz' ? "Faol" : "Active"}
                </p>
              </div>
            </div>

            <button 
              onClick={() => {
                setShowPaymentSuccess(null);
                setCurrentView('chat');
              }}
              className="w-full bg-[#9B59B6] hover:bg-[#8e44ad] text-white text-sm font-bold py-3.5 px-6 rounded-2xl transition-all cursor-pointer shadow-lg shadow-[#9B59B6]/10 hover:shadow-[#9B59B6]/20 active:scale-95"
            >
              {lang === 'uz' ? "Suhbatni Boshlash" : "Start Chatting"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
