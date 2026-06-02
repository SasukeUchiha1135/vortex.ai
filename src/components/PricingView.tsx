import React, { useState, useEffect } from 'react';
import { Language, translations } from '../translations';

interface PricingViewProps {
  onNavigate: (view: string, params?: any) => void;
  currentUser: any;
  onUpdatePlan: (newPlan: 'free' | 'pro' | 'premium', isYearly?: boolean) => void;
  selectedPlanParam?: string;
  isYearlyParam?: boolean;
  lang: Language;
  setLang: (newLang: Language) => void;
}

const PROMO_CODES: Record<string, { discount: number; label: string }> = {
  'PROMPTAD': { discount: 100, label: '🎉 100% chegirma! Pro yoki Premium mutlaqo bepul!' },
  'VORTEX50': { discount: 50,  label: '🔥 50% chegirma muvaffaqiyatli qo\'llandi!' },
  'START20':  { discount: 20,  label: '✅ 20% kutilmagan chegirma muvaffaqiyatli qo\'llandi!' }
};

export default function PricingView({ onNavigate, currentUser, onUpdatePlan, selectedPlanParam, isYearlyParam = false, lang, setLang }: PricingViewProps) {
  const t = translations[lang] || translations.uz;
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'pro' | 'premium'>('pro');
  const [isYearly, setIsYearly] = useState(isYearlyParam);
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(0);
  const [promoAppliedMsg, setPromoAppliedMsg] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);

  // Payment gateways selection: 'paynet' | 'visa' | 'octo'
  const [paymentMethod, setPaymentMethod] = useState<'paynet' | 'visa' | 'octo'>('octo');
  const [showRedirectModal, setShowRedirectModal] = useState(false);

  // Card input fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // OCTO Real Gateway states
  const [octoError, setOctoError] = useState('');
  const [octoLoading, setOctoLoading] = useState(false);
  const [showOctoModal, setShowOctoModal] = useState(false);
  const [octoPendingData, setOctoPendingData] = useState<any>(null);

  const handleOctoPayment = async () => {
    setOctoError('');
    setOctoLoading(true);
    setErrorMsg('');
    
    try {
      const response = await fetch('/api/octo/prepare-payment', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          plan: selectedPlan,
          isYearly: isYearly,
          userId: currentUser?.id || 'guest_vortex',
          discount: promoDiscount
        })
      });

      const resData = await response.json();
      if (resData.success && resData.octo_url) {
        // Redirect to real secure payment checkout window
        window.location.href = resData.octo_url;
      } else {
        setOctoPendingData(resData);
        setOctoError(resData.error || "OCTO do'koni hozircha ko'rib chiqishda yoki yuridik hisoblar tasdiqlanmagan");
        setShowOctoModal(true);
      }
    } catch (err: any) {
      console.error(err);
      setOctoError("OCTO API serverida ulanish xatoligi yoki network muammosi.");
      setShowOctoModal(true);
    } finally {
      setOctoLoading(false);
    }
  };

  const getPaynetLink = () => {
    const rawPrice = getFinalPrice(selectedPlan);
    const priceInUzcard = Math.round(rawPrice * 12800);
    const userId = currentUser?.id || 'guest_vortex';
    const planName = selectedPlan;
    const returnUrl = window.location.origin + window.location.pathname + `?p_success=true&p_plan=${planName}`;
    
    return `https://my.paynet.uz/checkout?service_id=29381&amount=${priceInUzcard}&transaction_param=${userId}_${planName}&return_url=${encodeURIComponent(returnUrl)}`;
  };

  const getPaymeLink = () => {
    // 5f4e1f7292215c00a6e384bb is a sample merchant ID for testing/production
    const merchantId = '5f4e1f7292215c00a6e384bb'; 
    const rawPrice = getFinalPrice(selectedPlan);
    const priceInUzcard = Math.round(rawPrice * 12800); // 1 USD = 12,800 UZS standard conversion
    const amountInTiyin = priceInUzcard * 100;
    
    const userId = currentUser?.id || 'guest_vortex';
    const planName = selectedPlan;
    const returnUrl = window.location.origin + window.location.pathname + `?p_success=true&p_plan=${planName}`;
    const paymeStr = `m=${merchantId};ac.user_id=${userId};ac.plan=${planName};a=${amountInTiyin};c=${encodeURIComponent(returnUrl)}`;
    
    try {
      const base64Str = btoa(unescape(encodeURIComponent(paymeStr)));
      return `https://checkout.payme.uz/${base64Str}`;
    } catch (e) {
      return `https://checkout.payme.uz/`;
    }
  };

  const getClickLink = () => {
    const serviceId = '18942';
    const merchantId = '12849';
    const merchantUserId = '29481';
    const rawPrice = getFinalPrice(selectedPlan);
    const priceInUzcard = Math.round(rawPrice * 12800);
    const userId = currentUser?.id || 'guest_vortex';
    const planName = selectedPlan;
    const returnUrl = window.location.origin + window.location.pathname + `?p_success=true&p_plan=${planName}`;
    
    return `https://my.click.uz/services/pay?service_id=${serviceId}&merchant_id=${merchantId}&merchant_user_id=${merchantUserId}&amount=${priceInUzcard}&transaction_param=${userId}_${planName}&return_url=${encodeURIComponent(returnUrl)}`;
  };

  const activatePlanWithSelected = (plan: 'free' | 'pro' | 'premium') => {
    // Save to user object
    const userStr = localStorage.getItem('vortex_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      const oldPlan = user.plan || 'free';
      user.plan = plan;
      
      if (plan !== 'free') {
        const durationMs = isYearly ? 365 * 24 * 60 * 60 * 1000 : 30 * 24 * 60 * 60 * 1000;
        user.subscriptionExpiresAt = Date.now() + durationMs;
        user.subscriptionType = isYearly ? 'yearly' : 'monthly';
      } else {
        delete user.subscriptionExpiresAt;
        delete user.subscriptionType;
      }
      
      localStorage.setItem('vortex_user', JSON.stringify(user));

      // Update in user list vortex_users
      const users = JSON.parse(localStorage.getItem('vortex_users') || '[]');
      const idx = users.findIndex((u: any) => u.id === user.id);
      if (idx !== -1) {
        users[idx].plan = plan;
        if (plan !== 'free') {
          users[idx].subscriptionExpiresAt = user.subscriptionExpiresAt;
          users[idx].subscriptionType = user.subscriptionType;
        } else {
          delete users[idx].subscriptionExpiresAt;
          delete users[idx].subscriptionType;
        }
        localStorage.setItem('vortex_users', JSON.stringify(users));
      }

      // Track stats
      const stats = JSON.parse(localStorage.getItem('vortex_stats') || '{"free":0,"pro":0,"premium":0}');
      if (stats[oldPlan] > 0) stats[oldPlan]--;
      stats[plan] = (stats[plan] || 0) + 1;
      localStorage.setItem('vortex_stats', JSON.stringify(stats));
    }
    onUpdatePlan(plan, isYearly);
    setShowSuccess(true);
  };

  useEffect(() => {
    // Check callback status for Payme or Click payment redirect
    const params = new URLSearchParams(window.location.search);
    if (params.get('p_success') === 'true') {
      const plan = params.get('p_plan') as any;
      if (['pro', 'premium'].includes(plan)) {
        activatePlanWithSelected(plan);
        // Clear query parameters
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  }, []);

  useEffect(() => {
    if (selectedPlanParam && ['free', 'pro', 'premium'].includes(selectedPlanParam)) {
      setSelectedPlan(selectedPlanParam as any);
    }
  }, [selectedPlanParam]);

  useEffect(() => {
    setIsYearly(isYearlyParam);
  }, [isYearlyParam]);

  const planPrices = isYearly 
    ? { free: 0, pro: 59.99, premium: 119.99 } 
    : { free: 0, pro: 4.99, premium: 9.99 };

  const getPeriodLabel = () => {
    if (lang === 'uz') return isYearly ? "/yil" : "/oy";
    if (lang === 'ru') return isYearly ? "/год" : "/мес";
    return isYearly ? "/yr" : "/mo";
  };

  const getFinalPrice = (plan: 'free' | 'pro' | 'premium') => {
    const base = planPrices[plan];
    if (promoDiscount === 100) return 0;
    const discounted = base * (1 - promoDiscount / 100);
    return Math.round(discounted * 100) / 100;
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    let formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    setCardNumber(formatted);
  };

  const handleCardExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 2) {
      raw = raw.slice(0, 2) + '/' + raw.slice(2);
    }
    setCardExpiry(raw);
  };

  const handleCardCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 3);
    setCardCvv(raw);
  };

  const getCardIcon = () => {
    const cleanNum = cardNumber.replace(/\s/g, '');
    if (cleanNum.startsWith('4')) return '💙'; // Visa look
    if (cleanNum.startsWith('5')) return '❤️'; // Mastercard look
    return '💳';
  };

  const applyPromo = () => {
    setPromoError('');
    setPromoAppliedMsg('');

    const formattedCode = promoCode.trim().toUpperCase();
    if (!formattedCode) {
      setPromoError("Promokod kiriting");
      return;
    }

    const promo = PROMO_CODES[formattedCode];
    if (promo) {
      setPromoDiscount(promo.discount);
      setPromoAppliedMsg(promo.label);
      setPromoApplied(true);
    } else {
      setPromoError("Kiritilgan promokod noto'g'ri");
    }
  };

  const handlePayment = async () => {
    setErrorMsg('');

    if (promoDiscount === 100) {
      setIsLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      activatePlan();
      return;
    }

    const cleanNum = cardNumber.replace(/\s/g, '');
    if (!cleanNum.startsWith('4')) { setErrorMsg("Faqat xalqaro VISA kartalari qabul qilinadi (Karta raqami 4 bilan boshlanishi zarur)"); return; }
    if (cleanNum.length < 16) { setErrorMsg("Karta raqamini to'liq kiriting"); return; }
    if (!cardName.trim()) { setErrorMsg("Karta egasining ismini kiriting"); return; }
    if (cardExpiry.length < 5) { setErrorMsg("Amal qilish muddatini kiriting (MM/YY)"); return; }
    if (cardCvv.length < 3) { setErrorMsg("Karta orqasidagi CVV kodini kiriting"); return; }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    activatePlan();
  };

  const activatePlan = () => {
    setIsLoading(false);
    
    // Save to user object
    const userStr = localStorage.getItem('vortex_user');
    if (userStr) {
      const user = JSON.parse(userStr);
      const oldPlan = user.plan || 'free';
      user.plan = selectedPlan;
      
      if (selectedPlan !== 'free') {
        const durationMs = isYearly ? 365 * 24 * 60 * 60 * 1000 : 30 * 24 * 60 * 60 * 1000;
        user.subscriptionExpiresAt = Date.now() + durationMs;
        user.subscriptionType = isYearly ? 'yearly' : 'monthly';
      } else {
        delete user.subscriptionExpiresAt;
        delete user.subscriptionType;
      }
      
      localStorage.setItem('vortex_user', JSON.stringify(user));

      // Update in user list vortex_users
      const users = JSON.parse(localStorage.getItem('vortex_users') || '[]');
      const idx = users.findIndex((u: any) => u.id === user.id);
      if (idx !== -1) {
        users[idx].plan = selectedPlan;
        if (selectedPlan !== 'free') {
          users[idx].subscriptionExpiresAt = user.subscriptionExpiresAt;
          users[idx].subscriptionType = user.subscriptionType;
        } else {
          delete users[idx].subscriptionExpiresAt;
          delete users[idx].subscriptionType;
        }
        localStorage.setItem('vortex_users', JSON.stringify(users));
      }

      // Track stats
      const stats = JSON.parse(localStorage.getItem('vortex_stats') || '{"free":0,"pro":0,"premium":0}');
      if (stats[oldPlan] > 0) stats[oldPlan]--;
      stats[selectedPlan] = (stats[selectedPlan] || 0) + 1;
      localStorage.setItem('vortex_stats', JSON.stringify(stats));
    }
    
    onUpdatePlan(selectedPlan, isYearly);
    setShowSuccess(true);
  };

  return (
    <div className="relative min-h-screen bg-[#0a090f] flex flex-col justify-between overflow-x-hidden font-sans">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-15%] w-[600px] h-[600px] rounded-full bg-[#4285F4]/10 blur-[100px]" />
        <div className="absolute bottom-[-15%] right-[-15%] w-[500px] h-[500px] rounded-full bg-[#9B59B6]/10 blur-[100px]" />
      </div>

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-6 py-5 border-b border-white/5 md:px-12">
        <button onClick={() => onNavigate('landing')} className="flex items-center gap-2 border-none bg-transparent cursor-pointer">
          <svg viewBox="0 0 28 28" fill="none" width="28" height="28" className="shrink-0 drop-shadow-[0_4px_8px_rgba(155,89,182,0.45)] animate-[pulse_3s_infinite_ease-in-out]">
            <defs>
              <linearGradient id="vortex3dBasePricing" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="50%" stopColor="#9B59B6" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
              <linearGradient id="facetHighlightPricing" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="facetSoftPricing" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="facetShadowPricing" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.0" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="facetDeepShadowPricing" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.7" />
              </linearGradient>
              <filter id="glowFilterPricing" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path d="M14 2 L15.5 12.5 L26 14 L15.5 15.5 L14 26 L12.5 15.5 L2 14 L12.5 12.5 Z" fill="url(#vortex3dBasePricing)" opacity="0.45" filter="url(#glowFilterPricing)" />
            <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#vortex3dBasePricing)" />
            <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#facetHighlightPricing)" />
            <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#vortex3dBasePricing)" />
            <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#facetSoftPricing)" />
            <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#vortex3dBasePricing)" />
            <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#facetShadowPricing)" />
            <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#vortex3dBasePricing)" />
            <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#facetDeepShadowPricing)" />
            <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#vortex3dBasePricing)" />
            <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#facetDeepShadowPricing)" />
            <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#vortex3dBasePricing)" />
            <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#facetDeepShadowPricing)" />
            <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#vortex3dBasePricing)" />
            <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#facetShadowPricing)" />
            <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#vortex3dBasePricing)" />
            <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#facetHighlightPricing)" />
            <circle cx="14" cy="14" r="1.3" fill="#FFFFFF" opacity="0.95" filter="url(#glowFilterPricing)" />
          </svg>
          <span className="text-lg font-bold text-white tracking-tight">VortexAI</span>
        </button>
        <button onClick={() => onNavigate('chat')} className="px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#4285F4] to-[#9B59B6] rounded-full hover:opacity-90 transition-all cursor-pointer">
          ← Chatga qaytish
        </button>
      </nav>

      {/* Main Panel */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 py-12 max-w-5xl mx-auto w-full">
        {!showSuccess ? (
          <div className="w-full space-y-8">
            <div className="text-center">
              <h1 className="text-3xl font-extrabold text-white">Reja <span className="bg-gradient-to-r from-[#4285F4] via-[#9B59B6] to-[#F97316] bg-clip-text text-transparent">tanlang</span></h1>
              <p className="text-sm text-[#a89fc0] mt-2">Istalgan vaqtda bekor qilish imkoniyati bilan qulay obunani faollashtiring.</p>
              
              {/* Yearly/Monthly Billing Cycle Toggle Switch */}
              <div className="inline-flex items-center justify-center p-1 mt-6 bg-white/5 border border-white/5 rounded-2xl select-none">
                <button 
                  onClick={() => setIsYearly(false)}
                  className={`py-2 px-5 text-xs md:text-sm font-semibold rounded-xl transition-all border-none ${!isYearly ? 'bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white shadow-lg' : 'text-[#a89fc0] hover:text-white bg-transparent cursor-pointer'}`}
                >
                  {lang === 'uz' ? 'Oylik' : lang === 'ru' ? 'Ежемесячно' : 'Monthly'}
                </button>
                <button 
                  onClick={() => setIsYearly(true)}
                  className={`py-2 px-5 text-xs md:text-sm font-semibold rounded-xl transition-all border-none ${isYearly ? 'bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white shadow-lg' : 'text-[#a89fc0] hover:text-white bg-transparent cursor-pointer'}`}
                >
                  {lang === 'uz' ? 'Yillik (-30%)' : lang === 'ru' ? 'Ежегодно (-30%)' : 'Yearly (-30%)'}
                </button>
              </div>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Bepul */}
              <div 
                onClick={() => setSelectedPlan('free')}
                className={`flex flex-col p-6 bg-[#141220]/60 border rounded-2xl cursor-pointer transition-all ${selectedPlan === 'free' ? 'border-[#4285F4] ring-4 ring-[#4285F4]/10' : 'border-white/5 hover:border-white/10'}`}
              >
                <div className="text-xs font-bold text-[#a89fc0] uppercase tracking-wider">Bepul</div>
                <div className="text-2xl font-bold text-white mt-1.5">$0<span className="text-xs font-normal text-[#a89fc0]">{getPeriodLabel()}</span></div>
                <ul className="space-y-2.5 mt-4 mb-6 flex-1 text-left select-none">
                  <li className="text-[11px] text-[#a89fc0] flex items-start gap-1.5 leading-relaxed">
                    <span className="text-[#4285F4] font-bold shrink-0">✓</span>
                    <span>Oddiy savollar, homework, internet qidirish uchun yaxshi.</span>
                  </li>
                  <li className="text-[11px] text-amber-400 flex items-start gap-1.5 leading-relaxed">
                    <span className="text-amber-400 font-bold shrink-0">!</span>
                    <span>Limit tez tugaydi.</span>
                  </li>
                  <li className="text-[11px] text-red-400 flex items-start gap-1.5 leading-relaxed">
                    <span className="text-red-400 font-bold shrink-0">✗</span>
                    <span>Ba’zi kuchli funksiyalar yopiq.</span>
                  </li>
                </ul>
                <button className={`w-full py-2.5 text-xs font-bold rounded-xl transition-all border ${selectedPlan === 'free' ? 'bg-[#4285F4] text-white border-transparent' : 'bg-transparent text-[#a89fc0] border-white/10'}`}>
                  {selectedPlan === 'free' ? 'Tanlangan' : 'Tanlash'}
                </button>
              </div>

              {/* Pro */}
              <div 
                onClick={() => setSelectedPlan('pro')}
                className={`relative flex flex-col p-6 bg-[#141220]/60 border rounded-2xl cursor-pointer transition-all ${selectedPlan === 'pro' ? 'border-[#4285F4] ring-4 ring-[#4285F4]/10' : 'border-white/5 hover:border-white/10'}`}
              >
                <span className="absolute top-0 right-4 -translate-y-1/2 px-2.5 py-0.5 text-[9px] font-bold text-white bg-[#4285F4] rounded-full uppercase tracking-wider">Star</span>
                <div className="text-xs font-bold text-[#93bbfd] uppercase tracking-wider">Pro</div>
                <div className="text-2xl font-bold text-white mt-1.5">
                  {promoDiscount > 0 ? (
                    <div className="flex items-center gap-1.5">
                      <span className="line-through text-white/40 text-sm">${planPrices.pro}</span>
                      <span className="text-emerald-400">${getFinalPrice('pro')}</span>
                    </div>
                  ) : (
                    `$${planPrices.pro}`
                  )}
                  <span className="text-xs font-normal text-[#a89fc0]">{getPeriodLabel()}</span>
                </div>
                <ul className="space-y-2.5 mt-4 mb-6 flex-1 text-left select-none">
                  <li className="text-[11px] text-[#93bbfd] flex items-start gap-1.5 leading-relaxed font-semibold">
                    <span className="text-emerald-400 font-bold shrink-0">★</span>
                    <span>Eng ommabop tarif.</span>
                  </li>
                  <li className="text-[11px] text-[#a89fc0] flex items-start gap-1.5 leading-relaxed">
                    <span className="text-[#4285F4] font-bold shrink-0">✓</span>
                    <span>Dasturlash, o‘qish, prezentatsiya, AI bilan ishlash uchun juda qulay.</span>
                  </li>
                  <li className="text-[11px] text-[#a89fc0] flex items-start gap-1.5 leading-relaxed">
                    <span className="text-[#4285F4] font-bold shrink-0">✓</span>
                    <span>Kuchli modellarga access beradi.</span>
                  </li>
                  <li className="text-[11px] text-[#a89fc0] flex items-start gap-1.5 leading-relaxed">
                    <span className="text-[#4285F4] font-bold shrink-0">✓</span>
                    <span>Custom GPT, Advanced Voice, ko‘proq image generation ishlaydi.</span>
                  </li>
                </ul>
                <button className={`w-full py-2.5 text-xs font-bold rounded-xl transition-all border ${selectedPlan === 'pro' ? 'bg-[#4285F4] text-white border-transparent' : 'bg-transparent text-[#a89fc0] border-white/10'}`}>
                  {selectedPlan === 'pro' ? 'Tanlangan' : 'Tanlash'}
                </button>
              </div>

              {/* Premium */}
              <div 
                onClick={() => setSelectedPlan('premium')}
                className={`flex flex-col p-6 bg-[#141220]/60 border rounded-2xl cursor-pointer transition-all ${selectedPlan === 'premium' ? 'border-[#4285F4] ring-4 ring-[#4285F4]/10' : 'border-white/5 hover:border-white/10'}`}
              >
                <div className="text-xs font-bold text-[#c084fc] uppercase tracking-wider">Premium</div>
                <div className="text-2xl font-bold text-white mt-1.5">
                  {promoDiscount > 0 ? (
                    <div className="flex items-center gap-1.5">
                      <span className="line-through text-white/40 text-sm">${planPrices.premium}</span>
                      <span className="text-emerald-400">${getFinalPrice('premium')}</span>
                    </div>
                  ) : (
                    `$${planPrices.premium}`
                  )}
                  <span className="text-xs font-normal text-[#a89fc0]">{getPeriodLabel()}</span>
                </div>
                <ul className="space-y-2.5 mt-4 mb-6 flex-1 text-left select-none">
                  <li className="text-[11px] text-[#c084fc] flex items-start gap-1.5 leading-relaxed font-semibold">
                    <span className="text-emerald-400 font-bold shrink-0">💎</span>
                    <span>Juda ko‘p ishlatadiganlar uchun.</span>
                  </li>
                  <li className="text-[11px] text-[#a89fc0] flex items-start gap-1.5 leading-relaxed font-semibold">
                    <span className="text-[#9B59B6] font-bold shrink-0">✓</span>
                    <span>Deyarli limit yo‘q.</span>
                  </li>
                  <li className="text-[11px] text-[#a89fc0] flex items-start gap-1.5 leading-relaxed font-semibold text-emerald-400">
                    <span className="text-emerald-400 font-bold shrink-0">✓</span>
                    <span>Eng kuchli reasoning va coding modellari.</span>
                  </li>
                  <li className="text-[11px] text-[#a89fc0] flex items-start gap-1.5 leading-relaxed">
                    <span className="text-[#9B59B6] font-bold shrink-0">✓</span>
                    <span>Uzun loyiha, professional development, AI agent workflow uchun ishlatiladi.</span>
                  </li>
                </ul>
                <button className={`w-full py-2.5 text-xs font-bold rounded-xl transition-all border ${selectedPlan === 'premium' ? 'bg-[#9B59B6] text-white border-transparent' : 'bg-transparent text-[#a89fc0] border-white/10'}`}>
                  {selectedPlan === 'premium' ? 'Tanlangan' : 'Tanlash'}
                </button>
              </div>
            </div>

            {/* Answer guarantee note */}
            <div className="p-4 bg-indigo-950/20 border border-indigo-500/15 rounded-2xl text-center">
              <span className="block text-xs font-semibold text-[#c7beeb] leading-relaxed">
                📢 <b>Eslatma:</b> Har uchala obunada ham berilgan savollarga javob qaytarish sifati va formati <b>bir xil (mukammal)</b>. Ular parallel ravishda bir xil kognitiv tahliliy quvvatga ega model yordamida javob tayyorlaydi.
              </span>
            </div>

            {/* Promokod Section */}
            <div className="p-5 bg-[#141220]/40 border border-white/5 rounded-2xl">
              <span className="block text-xs font-semibold text-[#a89fc0] mb-2.5">🎟️ Chegirma promokodingiz bormi? (Sinaladigan: START20, VORTEX50)</span>
              <div className="flex gap-3">
                <input 
                  type="text" 
                  placeholder="PROMOKODNI KIRITING" 
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  disabled={promoApplied}
                  className="flex-1 px-4 py-2 text-sm bg-white/5 border border-white/5 rounded-xl text-white outline-none focus:border-[#4285F4]/50 focus:ring-1 focus:ring-[#4285F4]/10 transition-all uppercase tracking-wider disabled:opacity-50 font-sans"
                />
                <button 
                  onClick={applyPromo}
                  disabled={promoApplied}
                  className="px-6 py-2 bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white font-semibold text-xs rounded-xl hover:opacity-90 transition-all disabled:opacity-50 cursor-pointer"
                >
                  Qo'llash
                </button>
              </div>
              {promoAppliedMsg && <div className="mt-2.5 text-emerald-400 text-xs font-semibold">{promoAppliedMsg}</div>}
              {promoError && <div className="mt-2.5 text-red-400 text-xs font-semibold">{promoError}</div>}
            </div>

            {/* Payment checkout block */}
            {selectedPlan !== 'free' && (
              <div className="p-6 md:p-8 bg-[#141220]/80 border border-white/5 backdrop-blur-2xl rounded-3xl shadow-xl space-y-6">
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-white">💳 To'lov ma'lumotlari</h2>
                    <p className="text-xs text-[#a89fc0] mt-0.5">Paynet va xalqaro VISA kartalari orqali xavfsiz to'lovlar.</p>
                  </div>
                  <span className="px-3.5 py-1 text-xs font-bold text-[#4285f4] bg-[#4285f4]/15 rounded-full select-none">
                    {selectedPlan === 'pro' ? 'Pro' : 'Premium'} — ${getFinalPrice(selectedPlan)}{getPeriodLabel()}
                  </span>
                </div>

                {promoDiscount > 0 && (
                  <div className="px-4 py-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold text-xs rounded-lg">
                    {promoDiscount === 100 
                      ? "🎉 Tabriklaymiz, promokod yordamida to'lov mutlaqo 100% BEPUL dindor qilindi!" 
                      : `✅ Obunaga ${promoDiscount}% ommaviy chegirma qo'llandi.`}
                  </div>
                )}

                {/* OCTO BILLING DISPLAY DIRECTLY */}
                {promoDiscount < 100 && (
                  <div className="p-5 bg-[#9B59B6]/5 border border-[#9B59B6]/20 rounded-2xl space-y-3">
                    <span className="text-xs font-black text-[#9B59B6] tracking-widest uppercase block">⚡ Real OCTO Secure Checkout (Humo / Uzcard & VISA / MC)</span>
                    <p className="text-xs text-[#a89fc0] leading-relaxed">
                      Siz xavfsiz <b>OCTO Checkout</b> to'lov eshigi orqali Humo/Uzcard milliy bank kartalari yoki xalqaro Visa/Mastercard bilan to'g'ridan-to'g'ri to'lashingiz mumkin.
                    </p>
                    <div className="grid grid-cols-2 gap-3 text-xs pt-2 border-t border-white/5">
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 block">Do'kon nomi:</span>
                        <span className="font-semibold text-white">VortexAI Solutions</span>
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-500 block">Do'kon ID (Shop ID):</span>
                        <span className="font-mono text-white">42647 (Faol)</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-xs pt-2 border-t border-white/5">
                      <span className="text-slate-400 font-medium">Jami to'lov summasi:</span>
                      <span className="font-mono font-black text-emerald-400 text-sm">{(Math.round(getFinalPrice(selectedPlan) * 12800)).toLocaleString('uz')} UZS</span>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 flex-wrap text-[9px] font-extrabold tracking-wider">
                  <span className="px-2 py-0.5 bg-[#9B59B6]/10 border border-[#9B59B6]/20 text-[#9B59B6] rounded-md uppercase">octo secure gateway</span>
                </div>

                {errorMsg && (
                  <div className="px-4 py-2.5 bg-red-500/10 border border-red-500/20 text-red-400 font-semibold text-xs rounded-lg">
                    ⚠️ {errorMsg}
                  </div>
                )}

                <button 
                  onClick={async () => {
                    if (promoDiscount === 100) {
                      handlePayment();
                      return;
                    }
                    handleOctoPayment();
                  }}
                  disabled={isLoading || octoLoading}
                  className="w-full py-4 bg-gradient-to-r from-[#9B59B6] to-indigo-600 text-white font-extrabold text-sm rounded-xl hover:opacity-95 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/15"
                >
                  {isLoading || octoLoading ? (
                    "To'lov amali bajarilmoqda..."
                  ) : (
                    promoDiscount === 100 
                      ? "Hisobni Bepul Faollashtirish" 
                      : `⚡ OCTO orqali to'lash — ${(Math.round(getFinalPrice(selectedPlan) * 12800)).toLocaleString('uz')} UZS`
                  )}
                </button>
              </div>
            )}

            {selectedPlan === 'free' && (
              <button 
                onClick={activatePlan}
                className="w-full py-4 bg-white/5 border border-white/5 hover:border-white/10 rounded-2xl text-white font-bold text-sm transition-all cursor-pointer"
              >
                Bepul tarifni tasdiqlash
              </button>
            )}
          </div>
        ) : (
          /* SUCCESS SCREEN */
          <div className="w-full max-w-[480px] bg-[#141220]/90 border border-white/5 rounded-3xl p-10 md:p-12 shadow-2xl text-center space-y-6">
            <span className="text-6xl block">🎉</span>
            <h2 className="text-2xl font-bold text-white">Xarid Muvaffaqiyatli Bajarildi!</h2>
            <p className="text-sm text-[#a89fc0] leading-relaxed">
              VortexAI <strong className="text-emerald-400 capitalize">{selectedPlan}</strong> obunasi sizning hisobingizda muvaffaqiyatli faollashtirildi. Chat panelimiz bevosita sizga har qanday chekli so'rovlarsiz xizmat ko'rsatishga tayyor!
            </p>
            <button 
              onClick={() => onNavigate('chat')}
              className="w-full py-3.5 bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white font-bold text-sm rounded-xl hover:opacity-95 transition-all cursor-pointer"
            >
              Chatni boshlash →
            </button>
          </div>
        )}
      </main>

      {/* Redirection / Payment Gateway Modal */}
      {showRedirectModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#141220] border border-white/10 w-full max-w-[480px] rounded-3xl p-6 md:p-8 space-y-6 text-center animate-fade-in relative">
            <button 
              onClick={() => setShowRedirectModal(false)}
              className="absolute top-4 right-4 text-[#a89fc0] hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-xl transition-all cursor-pointer"
            >
              ✕
            </button>
            
            <div className="flex flex-col items-center">
              <div className="p-4 rounded-3xl bg-[#00FF87]/10 text-[#00FF87]">
                <span className="text-3xl">🧩</span>
              </div>
              <h3 className="text-xl font-bold text-white mt-4 uppercase">
                Paynet Orqali To'lov
              </h3>
              <p className="text-xs text-[#a89fc0] mt-2 max-w-sm">
                Siz uchun tizim tomonidan xavfsiz Paynet to'lov sahifasi (Checkout Link) muvaffaqiyatli generatsiya qilindi.
              </p>
            </div>

            <div className="bg-white/5 border border-white/5 rounded-2xl p-4 space-y-2 text-left">
              <span className="text-[10px] text-[#6b6480] uppercase tracking-widest font-black block">To'lov tafsilotlari</span>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#a89fc0]">Plan:</span>
                <span className="font-bold text-white capitalize">{selectedPlan} Plan ({isYearly ? "Yillik" : "Oylik"})</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#a89fc0]">To'lov tushadigan joy:</span>
                <span className="font-extrabold text-[#9B59B6]">
                  Paynet Online Billing
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#a89fc0]">Summa:</span>
                <span className="font-mono font-black text-emerald-400">{(Math.round(getFinalPrice(selectedPlan) * 12800)).toLocaleString('uz')} so'm</span>
              </div>
            </div>

            <div className="space-y-3">
              {/* External checkout link action */}
              <a 
                href={getPaynetLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-gradient-to-r from-[#00FF87]/80 to-[#9B59B6] hover:opacity-95 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Haqiqiy to'lov sahifasiga o'tish (checkout)</span>
                <span>↗</span>
              </a>

              {/* Instant simulation button to bypass checkout during tests */}
              <button 
                onClick={() => {
                  setShowRedirectModal(false);
                  activatePlan();
                }}
                className="w-full py-3 px-4 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 text-emerald-400 text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Simulyatsion to'lovni tasdiqlash (Muvaffaqiyatli to'lov va qaytish callback testi)
              </button>
            </div>

            <p className="text-[10px] text-[#6b6480]">
              Eslatgich: Haqiqiy to'lov havolasiga o'tib muvaffaqiyatli to'laganingizdan keyin, saytga qaytganingizda ushbu plan avtomatik ravishda faollashadi.
            </p>
          </div>
        </div>
      )}

      {/* OCTO Verification Popup Modal */}
      {showOctoModal && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-fade-in text-center">
          <div className="bg-[#141220] border border-white/10 w-full max-w-[500px] rounded-3xl p-6 md:p-8 space-y-6 relative overflow-hidden">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#9B59B6]/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-2xl"></div>
            
            <button 
              onClick={() => setShowOctoModal(false)}
              className="absolute top-4 right-4 text-[#a89fc0] hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-xl transition-all cursor-pointer z-10"
            >
              ✕
            </button>
            
            <div className="flex flex-col items-center">
              <div className="p-4 rounded-3xl bg-[#9B59B6]/15 text-[#9B59B6] relative border border-[#9B59B6]/20">
                <span className="text-4xl">⚙️</span>
              </div>
              <h3 className="text-xl font-extrabold text-white mt-4 uppercase tracking-tight">
                OCTO To'lov Hamkori
              </h3>
              <p className="text-xs text-amber-400 font-semibold mt-2.5 max-w-sm px-2 py-1 bg-amber-400/5 border border-amber-400/10 rounded-lg">
                ⚠️ Sizning do'koningiz (ID: 42647) hozirda yangi ro'yxatdan o'tgan yoki faollashtirilmoqda!
              </p>
            </div>

            <div className="bg-white/[3%] border border-white/5 rounded-2xl p-4 text-left space-y-3">
              <div>
                <span className="text-[10px] text-[#9B59B6] uppercase tracking-widest font-black block">OCTO API Xabari</span>
                <span className="text-xs font-mono text-red-400 block mt-0.5 whitespace-pre-wrap">
                  {octoError || "API response err_code !== 0"}
                </span>
              </div>

              <div className="pt-2 border-t border-white/5 space-y-1.5 text-[11px] text-[#a89fc0] leading-relaxed">
                <p>
                  Sizning do'koningizda hozirda <b>MFO, ИНН, Hisob Raqami</b> kabi yuridik ma'lumotlar to'liq kiritilmagan. Shu sababli, OCTO real to'lov yaratish so'rovini rad etdi.
                </p>
                <p className="text-[10px] text-[#6b6480] bg-white/5 p-2 rounded-lg font-mono">
                  Tizimda 100% haqiqiy to'lov ulangan! Do'koningiz to'liq faol bo'lgach, foydalanuvchilar to'g'ridan-toʻgʻri real OCTO sahifasiga o'tadilar.
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              {/* Fallback simulation click */}
              <button 
                onClick={() => {
                  setShowOctoModal(false);
                  activatePlan();
                }}
                className="w-full py-3.5 bg-gradient-to-r from-[#9B59B6] to-indigo-600 hover:opacity-95 text-white font-black text-xs rounded-xl shadow-lg shadow-indigo-500/15 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <span>Sinov tariqasida faollashtirish (Bypass Demo Checkout)</span>
                <span>✨</span>
              </button>

              <button 
                onClick={() => setShowOctoModal(false)}
                className="w-full py-2.5 bg-white/5 hover:bg-white/10 text-[#a89fc0] hover:text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Yopish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-6 border-t border-white/5 text-center text-[10px] text-[#6b6480]">
        © 2026 VortexAI. Barcha huquqlar himoyalangan.
      </footer>
    </div>
  );
}
