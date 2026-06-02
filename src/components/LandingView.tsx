import React, { useState } from 'react';
import { Language, translations } from '../translations';

interface LandingViewProps {
  onNavigate: (view: string, params?: any) => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

export default function LandingView({ onNavigate, lang, setLang }: LandingViewProps) {
  const [isYearly, setIsYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const t = translations[lang];

  const proPrice = isYearly ? "59.99" : "4.99";
  const premiumPrice = isYearly ? "119.99" : "9.99";
  const intervalSuffix = isYearly 
    ? (lang === 'uz' ? '/yil' : lang === 'ru' ? '/год' : '/yr') 
    : (lang === 'uz' ? '/oy' : lang === 'ru' ? '/mo' : '/mo');

  return (
    <div id="landing-page" className="min-h-screen bg-[#0a090f] text-[#ede8f5] overflow-x-hidden">
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-[#0a090f]/80 backdrop-blur-md border-b border-white/5 md:px-12">
        <button onClick={() => onNavigate('landing')} className="flex items-center gap-2 cursor-pointer border-none bg-transparent">
          <svg viewBox="0 0 28 28" fill="none" width="28" height="28" className="shrink-0 drop-shadow-[0_4px_8px_rgba(155,89,182,0.45)] animate-[pulse_3s_infinite_ease-in-out]">
            <defs>
              <linearGradient id="vortex3dBaseLanding" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#4285F4" />
                <stop offset="50%" stopColor="#9B59B6" />
                <stop offset="100%" stopColor="#F97316" />
              </linearGradient>
              <linearGradient id="facetHighlightLanding" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="facetSoftLanding" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
              </linearGradient>
              <linearGradient id="facetShadowLanding" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.0" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
              </linearGradient>
              <linearGradient id="facetDeepShadowLanding" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#000000" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#000000" stopOpacity="0.7" />
              </linearGradient>
              <filter id="glowFilterLanding" x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <path d="M14 2 L15.5 12.5 L26 14 L15.5 15.5 L14 26 L12.5 15.5 L2 14 L12.5 12.5 Z" fill="url(#vortex3dBaseLanding)" opacity="0.45" filter="url(#glowFilterLanding)" />
            <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#vortex3dBaseLanding)" />
            <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#facetHighlightLanding)" />
            <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#vortex3dBaseLanding)" />
            <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#facetSoftLanding)" />
            <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#vortex3dBaseLanding)" />
            <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#facetShadowLanding)" />
            <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#vortex3dBaseLanding)" />
            <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#facetDeepShadowLanding)" />
            <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#vortex3dBaseLanding)" />
            <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#facetDeepShadowLanding)" />
            <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#vortex3dBaseLanding)" />
            <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#facetDeepShadowLanding)" />
            <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#vortex3dBaseLanding)" />
            <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#facetShadowLanding)" />
            <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#vortex3dBaseLanding)" />
            <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#facetHighlightLanding)" />
            <circle cx="14" cy="14" r="1.3" fill="#FFFFFF" opacity="0.95" filter="url(#glowFilterLanding)" />
          </svg>
          <span className="text-lg font-bold text-white tracking-tight">{t.logo}</span>
        </button>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-medium text-[#a89fc0] hover:text-[#ede8f5] transition-colors">{t.features}</a>
          <a href="#pricing" className="text-sm font-medium text-[#a89fc0] hover:text-[#ede8f5] transition-colors">{t.pricing}</a>
          <a href="#faq" className="text-sm font-medium text-[#a89fc0] hover:text-[#ede8f5] transition-colors">{t.faq}</a>
        </div>
        <div className="flex items-center gap-3">
          {/* Global Language Selector Capsule */}
          <div className="flex bg-white/5 border border-white/10 rounded-full p-0.5 select-none">
            {(['uz', 'en', 'ru'] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-2 md:px-3 py-1 text-[10px] font-bold rounded-full transition-all border-none cursor-pointer ${
                  lang === l
                    ? 'bg-gradient-to-r from-[#4285F4] to-[#9B59B6] text-white'
                    : 'bg-transparent text-[#a89fc0] hover:text-white'
                }`}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <button onClick={() => onNavigate('login')} className="px-3.5 py-1.5 md:px-5 md:py-2 text-xs md:text-sm font-medium text-[#ede9fe] hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-all border border-white/10 cursor-pointer">
            {t.login}
          </button>
          <button onClick={() => onNavigate('signup')} className="hidden sm:block px-5 py-2 text-sm font-semibold text-white bg-gradient-to-r from-[#4285F4] to-[#9B59B6] rounded-full hover:opacity-90 transform hover:-translate-y-0.5 transition-all cursor-pointer">
            {t.signup}
          </button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="relative min-h-screen flex flex-col justify-center items-center px-6 pt-32 pb-20 md:px-12 text-center overflow-hidden">
        {/* Ambient Blur Orbs */}
        <div className="absolute top-0 left-[-10%] w-[500px] h-[500px] bg-[#4285f4]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-[#9b59b6]/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-[30%] left-[30%] w-[350px] h-[350px] bg-[#f97316]/6 rounded-full blur-[100px] pointer-events-none" />
        
        {/* Dot Grid Layout */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black_0%,transparent_100%)] pointer-events-none" />

        <div className="relative z-10 max-w-4xl flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-xs font-semibold text-[#93bbfd] bg-[#4285f4]/10 border border-[#4285f4]/20 rounded-full">
            <span className="w-2 h-2 rounded-full bg-[#4285F4] animate-pulse" />
            {t.landing.badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight text-white mb-6">
            {t.landing.title1} <br />
            <span className="bg-gradient-to-r from-[#4285F4] via-[#9B59B6] to-[#F97316] bg-clip-text text-transparent">{t.landing.title2}</span>
          </h1>
          <p className="text-sm md:text-base text-[#a89fc0] leading-relaxed max-w-2xl mb-12">
            {t.landing.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button onClick={() => onNavigate('signup')} className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold text-white bg-gradient-to-r from-[#4285F4] to-[#9B59B6] rounded-xl hover:opacity-95 transform hover:-translate-y-0.5 transition-all shadow-lg cursor-pointer">
              {t.landing.getStarted}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0">
                <path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z" fill="currentColor" />
              </svg>
            </button>
            <a href="#features" className="inline-flex items-center justify-center px-8 py-4 text-sm font-medium text-[#ede8f5] border border-white/10 rounded-xl bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer">
              {t.landing.learnMore}
            </a>
          </div>

          <div className="flex justify-center items-center gap-6 md:gap-12 flex-wrap pb-10">
            <div className="text-center">
              <span className="block text-xl md:text-3xl font-extrabold text-white">10M+</span>
              <span className="text-[10px] text-[#6b6480] uppercase tracking-wider">{t.landing.users}</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <span className="block text-xl md:text-3xl font-extrabold text-white">99.9%</span>
              <span className="text-[10px] text-[#6b6480] uppercase tracking-wider">{t.landing.reliability}</span>
            </div>
            <div className="w-px h-8 bg-white/10" />
            <div className="text-center">
              <span className="block text-xl md:text-3xl font-extrabold text-white">3 / Multi</span>
              <span className="text-[10px] text-[#6b6480] uppercase tracking-wider">{t.landing.languages}</span>
            </div>
          </div>
        </div>
      </header>

      {/* IMKONYATLAR (FEATURES) */}
      <section id="features" className="py-24 bg-[#0f0e16]/60 border-y border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold text-[#93bbfd] bg-[#4285f4]/10 border border-[#4285f4]/20 rounded-full uppercase tracking-widest">
              {t.features}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">{t.landing.whatCanYouDo}</h2>
            <p className="text-sm md:text-base text-[#a89fc0]">
              {t.landing.whatCanYouDoSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="p-8 bg-[#141220] border border-white/5 rounded-2xl hover:border-white/10 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl mb-6 bg-gradient-to-r from-[#4285f4] to-[#1a56db]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="white" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{t.landing.feature1Title}</h3>
              <p className="text-sm text-[#a89fc0] leading-relaxed">
                {t.landing.feature1Desc}
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-8 bg-[#141220] border border-white/5 rounded-2xl hover:border-white/10 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl mb-6 bg-gradient-to-r from-[#9B59B6] to-[#6c3483]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" fill="white" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{t.landing.feature2Title}</h3>
              <p className="text-sm text-[#a89fc0] leading-relaxed">
                {t.landing.feature2Desc}
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-8 bg-[#141220] border border-white/5 rounded-2xl hover:border-white/10 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl mb-6 bg-gradient-to-r from-[#F97316] to-[#c2410c]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zM6 20V4h7v5h5v11H6z" fill="white" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{t.landing.feature3Title}</h3>
              <p className="text-sm text-[#a89fc0] leading-relaxed">
                {t.landing.feature3Desc}
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-8 bg-[#141220] border border-white/5 rounded-2xl hover:border-white/10 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl mb-6 bg-gradient-to-r from-[#10b981] to-[#065f46]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="white" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{t.landing.feature4Title}</h3>
              <p className="text-sm text-[#a89fc0] leading-relaxed">
                {t.landing.feature4Desc}
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-8 bg-[#141220] border border-white/5 rounded-2xl hover:border-white/10 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl mb-6 bg-gradient-to-r from-[#f59e0b] to-[#92400e]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M21 3L3 10.53v.98l6.84 2.65L12.48 21h.98L21 3z" fill="white" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{t.landing.feature5Title}</h3>
              <p className="text-sm text-[#a89fc0] leading-relaxed">
                {t.landing.feature5Desc}
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-8 bg-[#141220] border border-white/5 rounded-2xl hover:border-white/10 hover:-translate-y-1 transition-all duration-300">
              <div className="w-12 h-12 flex items-center justify-center rounded-xl mb-6 bg-gradient-to-r from-[#ef4444] to-[#7f1d1d]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z" fill="white" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{t.landing.feature6Title}</h3>
              <p className="text-sm text-[#a89fc0] leading-relaxed">
                {t.landing.feature6Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="py-24 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold text-[#93bbfd] bg-[#4285f4]/10 border border-[#4285f4]/20 rounded-full uppercase tracking-widest">
              {t.pricing}
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
              {lang === 'uz' ? 'Sizga mos reja tanlang' : lang === 'en' ? 'Choose the right plan' : 'Выбирите подходящий план'}
            </h2>
            <p className="text-sm md:text-base text-[#a89fc0]">{t.landing.pricingSub}</p>
          </div>

          <div className="flex items-center justify-center gap-4 mb-16">
            <span className={`text-sm ${!isYearly ? 'text-white font-semibold' : 'text-[#a89fc0]'}`}>{t.monthly}</span>
            <button 
              onClick={() => setIsYearly(!isYearly)}
              className="relative w-12 h-6 rounded-full bg-slate-800 border border-white/10 cursor-pointer transition-colors duration-200"
              style={{ backgroundColor: isYearly ? '#4285F4' : '#1e293b' }}
            >
              <span 
                className="absolute top-0.5 left-0.5 w-4.5 h-4.5 rounded-full bg-white transition-transform duration-200"
                style={{ transform: isYearly ? 'translateX(24px)' : 'translateX(0)' }}
              />
            </button>
            <span className={`text-sm flex items-center gap-2 ${isYearly ? 'text-white font-semibold' : 'text-[#a89fc0]'}`}>
              {t.yearly}
              <span className="px-2 py-0.5 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-md">
                {t.save30}
              </span>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
            {/* FREE */}
            <div className="flex flex-col p-8 bg-[#141220] border border-white/5 rounded-3xl hover:border-white/10 transition-transform hover:-translate-y-1">
              <div className="mb-6">
                <span className="text-[#a89fc0] text-sm font-semibold uppercase tracking-wider">{t.plans.freeTitle}</span>
                <div className="flex items-baseline gap-1 mt-3">
                  <span className="text-4xl font-bold text-white">$0</span>
                  <span className="text-sm text-[#6b6480]">/{lang === 'uz' ? 'oy' : lang === 'en' ? 'mo' : 'мес'}</span>
                </div>
                <p className="text-xs text-[#6b6480] mt-2">{t.plans.freeTagline}</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-left">
                <li className="flex items-start gap-2 text-xs text-[#a89fc0] leading-relaxed">
                  <span className="text-[#4285f4] font-bold shrink-0">✓</span>
                  <span>{t.plans.freeItem1}</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-amber-500 leading-relaxed">
                  <span className="text-amber-500 font-bold shrink-0">!</span>
                  <span>{t.plans.freeItem2}</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-red-400 leading-relaxed">
                  <span className="text-red-400 font-bold shrink-0">✗</span>
                  <span>{t.plans.freeItem3}</span>
                </li>
              </ul>
              <button onClick={() => onNavigate('signup')} className="w-full py-3 text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-xl transition-all cursor-pointer mt-auto">
                {t.landing.getStarted}
              </button>
            </div>

            {/* PRO */}
            <div className="relative flex flex-col p-8 bg-gradient-to-b from-[#4285f4]/10 to-[#141220] border border-[#4285f4]/40 rounded-3xl hover:border-[#4285f4]/60 transition-transform hover:-translate-y-1">
              <span className="absolute top-0 -translate-y-1/2 left-1/2 -translateX-1/2 px-4 py-1.5 text-[10px] font-semibold text-white bg-gradient-to-r from-[#4285F4] to-[#9B59B6] rounded-full uppercase tracking-wider">
                {lang === 'uz' ? 'Eng mashhur' : lang === 'en' ? 'Most popular' : 'Популярный'}
              </span>
              <div className="mb-6">
                <span className="text-[#93bbfd] text-sm font-semibold uppercase tracking-wider">{t.plans.proTitle}</span>
                <div className="flex items-baseline gap-1 mt-3">
                  <span className="text-4xl font-bold text-white">${proPrice}</span>
                  <span className="text-sm text-[#a89fc0]">{intervalSuffix}</span>
                </div>
                <p className="text-xs text-[#6b6480] mt-2">{t.plans.proTagline}</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-left">
                <li className="flex items-start gap-2 text-xs text-[#93bbfd] leading-relaxed font-semibold">
                  <span className="text-emerald-400 font-bold shrink-0">★</span>
                  <span>{t.plans.proItem1}</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-[#a89fc0] leading-relaxed">
                  <span className="text-[#4285f4] font-bold shrink-0">✓</span>
                  <span>{t.plans.proItem2}</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-[#a89fc0] leading-relaxed">
                  <span className="text-[#4285f4] font-bold shrink-0">✓</span>
                  <span>{t.plans.proItem3}</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-[#a89fc0] leading-relaxed">
                  <span className="text-[#4285f4] font-bold shrink-0">✓</span>
                  <span>{t.plans.proItem4}</span>
                </li>
              </ul>
              <button 
                onClick={() => onNavigate('pricing', { plan: 'pro', isYearly })} 
                className="w-full py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#4285F4] to-[#1a56db] rounded-xl hover:opacity-90 transform active:scale-95 transition-all shadow-md cursor-pointer mt-auto"
              >
                {lang === 'uz' ? `Pro ga o'tish — $${proPrice}${intervalSuffix}` : lang === 'en' ? `Upgrade to Pro — $${proPrice}${intervalSuffix}` : `Перейти на Pro — $${proPrice}${intervalSuffix}`}
              </button>
            </div>

            {/* PREMIUM */}
            <div className="flex flex-col p-8 bg-gradient-to-b from-[#9B59B6]/10 to-[#141220] border border-[#9b59b6]/40 rounded-3xl hover:border-[#9b59b6]/60 transition-transform hover:-translate-y-1">
              <div className="mb-6">
                <span className="text-[#c084fc] text-sm font-semibold uppercase tracking-wider">{t.plans.premiumTitle}</span>
                <div className="flex items-baseline gap-1 mt-3">
                  <span className="text-4xl font-bold text-white">${premiumPrice}</span>
                  <span className="text-sm text-[#a89fc0]">{intervalSuffix}</span>
                </div>
                <p className="text-xs text-[#6b6480] mt-2">{t.plans.premiumTagline}</p>
              </div>
              <ul className="space-y-3 mb-8 flex-1 text-left">
                <li className="flex items-start gap-2 text-xs text-[#c084fc] leading-relaxed font-semibold">
                  <span className="text-emerald-400 font-bold shrink-0">💎</span>
                  <span>{t.plans.premiumItem1}</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-[#a89fc0] leading-relaxed font-semibold">
                  <span className="text-[#9B59B6] font-bold shrink-0">✓</span>
                  <span>{t.plans.premiumItem2}</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-[#a89fc0] leading-relaxed font-semibold text-emerald-400">
                  <span className="text-emerald-400 font-bold shrink-0">✓</span>
                  <span>{t.plans.premiumItem3}</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-[#a89fc0] leading-relaxed">
                  <span className="text-[#9B59B6] font-bold shrink-0">✓</span>
                  <span>{t.plans.premiumItem4}</span>
                </li>
              </ul>
              <button 
                onClick={() => onNavigate('pricing', { plan: 'premium', isYearly })} 
                className="w-full py-3 text-sm font-semibold text-white bg-gradient-to-r from-[#9B59B6] to-[#6c3483] rounded-xl hover:opacity-90 transform active:scale-95 transition-all shadow-md cursor-pointer mt-auto"
              >
                {lang === 'uz' ? `Premium — $${premiumPrice}${intervalSuffix}` : lang === 'en' ? `Premium — $${premiumPrice}${intervalSuffix}` : `Premium — $${premiumPrice}${intervalSuffix}`}
              </button>
            </div>
          </div>

          {/* Guarantee information panel */}
          <div className="max-w-3xl mx-auto mt-10 p-5 bg-card bg-[#141220]/60 border border-white/5 rounded-2xl text-center">
            <span className="block text-xs font-medium text-[#a89fc0] leading-relaxed">
              💡 <b>{t.landing.guaranteeTitle}</b> {t.landing.guaranteeDesc}
            </span>
          </div>
          <p className="text-center text-xs text-[#6b6480] mt-12">
            💳 {t.landing.cancelNote}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 bg-[#0f0e16]/60 border-y border-white/5 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 mb-4 text-xs font-semibold text-[#93bbfd] bg-[#4285f4]/10 border border-[#4285f4]/20 rounded-full uppercase tracking-widest">
              {lang === 'uz' ? 'Savol-Javob' : lang === 'en' ? 'FAQ' : 'Вопросы и ответы'}
            </span>
            <h2 className="text-3xl font-extrabold text-white">
              {lang === 'uz' ? "Ko'p so'raladigan savollar" : lang === 'en' ? 'Frequently Asked Questions' : 'Часто Задаваемые Вопросы'}
            </h2>
          </div>

          <div className="space-y-4">
            {(lang === 'uz' ? [
              { q: "VortexAI qanday ishlaydi?", a: "VortexAI eng ilg'or va xavfsiz Google Gemini sun'iy intellekti asosida ishlaydi. Siz yuborgan barcha savollar va loyiha variantlarini chuqur o'rganib chiqib, sekundlar ichida insonga xos aniqlikda tahliliy va to'liq javob tayyorlaydi." },
              { q: "Bepul tarifda qanday cheklovlar bor?", a: "Bepul tarifda siz asosiy modelimizdan foydalana olasiz, ammo fayllar yuklay olmaysiz va model javob tezligi standart ravishda ishlaydi. Pro yoki Premium darajaga o'tib, eng tezkor model, barcha turdagi PDF/Rasm tahlili hamda keng ustuvorliklarga ega bo'lasiz." },
              { q: "To'lovlarni qanday amalga oshirishim mumkin?", a: "VortexAI milliy Uzcard va Humo to'lov tizimlarini, hamda xalqaro Visa va Mastercard tizimlarini to'liq qo'llab-quvvatlaydi. Promokodlar burchagidan bevosita bepul chegirmalarni faollashtirishingiz ham mumkin." },
              { q: "O'zbek tilidagi javob berish sifati qanday?", a: "Juda yuqori darajada! VortexAI o'zbek tilidagi maqollar, tushunchalar va grammatik qoidalarni mantiqiy darajada tushunadi hamda kirill va lotin yozuvidan birdek beg'ubor va go'zal tarzlarda foydalanadi." }
            ] : lang === 'en' ? [
              { q: "How does VortexAI work?", a: "VortexAI runs on the latest, highly secure Google Gemini models. It processes your questions and commands in real-time, providing deep analysis and code structure within seconds." },
              { q: "What are the limitations of the free tier?", a: "On the Free tier, you can converse with the AI core, but local file uploads are blocked and response speed is throttled. Upgrading to Pro or Premium unlocks advanced reasoning, PDF/Image inputs, and maximum server speeds." },
              { q: "Which payment channels do you support?", a: "We support Uzbekistan national methods (Uzcard, Humo, Payme, Click) along with international cards (Visa, MasterCard, Stripe). You can also apply discount codes in your billing dashboard." },
              { q: "How robust is the Uzbek language support?", a: "Top-tier! VortexAI has been finely adjusted to grasp Uzbek grammatical syntax, phrases, and cultural idioms. It functions flawlessly in both Cyrillic and Latin scripts with natural prose." }
            ] : [
              { q: "Как работает VortexAI?", a: "VortexAI работает на базе передовых безопасных моделей Google Gemini. Он мгновенно анализирует ваши файлы, вопросы и задачи, подготавливая экспертные развернутые ответы." },
              { q: "Какие ограничения у бесплатного тарифа?", a: "На Бесплатном тарифе доступен лишь базовый чат ИИ без возможности загрузки файлов и с пониженным приоритетом скорости. Перейдя на Pro или Premium, вы разблокируете аналитику PDF/изображений и премиальный отклик." },
              { q: "Какие способы оплаты поддерживаются?", a: "Мы поддерживаем как национальные платежные шлюзы (Uzcard, Humo, Click, Payme), так и международные карты Visa, MasterCard и Stripe. Также вы можете использовать купоны в биллинге." },
              { q: "Каково качество работы на узбекском языке?", a: "На высшем уровне! VortexAI глубоко понимает узбекскую грамматику, идиомы, пословицы и контекст, одинаково превосходно поддерживая как латиницу, так и кириллицу." }
            ]).map((faqItem, idx) => (
              <div key={idx} className="bg-[#141220] border border-white/5 rounded-2xl overflow-hidden transition-all">
                <button onClick={() => toggleFaq(idx)} className="w-full flex items-center justify-between p-6 text-left font-semibold text-white hover:text-[#4285F4] transition-colors cursor-pointer bg-transparent border-none">
                  <span>{faqItem.q}</span>
                  <span className="text-xl font-light text-[#6b6480]">{openFaq === idx ? '−' : '+'}</span>
                </button>
                <div className={`transition-all duration-300 ease-in-out px-6 overflow-hidden ${openFaq === idx ? 'max-h-52 pb-6 text-sm text-[#a89fc0] leading-relaxed' : 'max-h-0'}`}>
                  {faqItem.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="relative p-12 md:p-16 bg-[#141220] border border-white/5 rounded-3xl overflow-hidden text-center">
            <div className="absolute top-[-50px] left-[-50px] w-64 h-64 bg-[#4285f4]/10 rounded-full blur-[50px] pointer-events-none" />
            <div className="absolute bottom-[-50px] right-[-50px] w-64 h-64 bg-[#9b59b6]/10 rounded-full blur-[50px] pointer-events-none" />
            
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4 relative z-10">
              {lang === 'uz' ? 'Bugunoq ishni boshlang' : lang === 'en' ? 'Start working with AI today' : 'Начните работу с ИИ уже сегодня'}
            </h2>
            <p className="text-[#a89fc0] max-w-xl mx-auto mb-10 text-sm md:text-base relative z-10">
              {lang === 'uz' 
                ? 'Ushbu platforma yordamida o\'z kundalik faoliyatingizni va qiyin topshiriqlaringizni sun\'iy intellekt kuchi bilan tezda hal qiling.' 
                : lang === 'en' 
                ? 'Unlock the full power of artificial intelligence to optimize your daily workflow and tasks instantly.' 
                : 'Раскройте весь потенциал ИИ для моментальной оптимизации рабочих задач и личных дел.'
              }
            </p>
            <button onClick={() => onNavigate('signup')} className="relative z-10 inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-[#4285F4] to-[#9B59B6] rounded-xl hover:opacity-95 transform hover:-translate-y-0.5 transition-all shadow-lg cursor-pointer">
              {t.landing.getStarted}
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 28 28" fill="none" width="22" height="22" className="shrink-0 drop-shadow-[0_2px_6px_rgba(155,89,182,0.45)]">
              <defs>
                <linearGradient id="vortex3dBaseFooter" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4285F4" />
                  <stop offset="50%" stopColor="#9B59B6" />
                  <stop offset="100%" stopColor="#F97316" />
                </linearGradient>
                <linearGradient id="facetHighlightFooter" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="facetSoftFooter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
                </linearGradient>
                <linearGradient id="facetShadowFooter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#000000" stopOpacity="0.0" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
                </linearGradient>
                <linearGradient id="facetDeepShadowFooter" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#000000" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.7" />
                </linearGradient>
                <filter id="glowFilterFooter" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="2.2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <path d="M14 2 L15.5 12.5 L26 14 L15.5 15.5 L14 26 L12.5 15.5 L2 14 L12.5 12.5 Z" fill="url(#vortex3dBaseFooter)" opacity="0.45" filter="url(#glowFilterFooter)" />
              <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#vortex3dBaseFooter)" />
              <path d="M14 14 L14 2 L12.5 12.5 Z" fill="url(#facetHighlightFooter)" />
              <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#vortex3dBaseFooter)" />
              <path d="M14 14 L14 2 L15.5 12.5 Z" fill="url(#facetSoftFooter)" />
              <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#vortex3dBaseFooter)" />
              <path d="M14 14 L15.5 12.5 L26 14 Z" fill="url(#facetShadowFooter)" />
              <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#vortex3dBaseFooter)" />
              <path d="M14 14 L15.5 15.5 L26 14 Z" fill="url(#facetDeepShadowFooter)" />
              <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#vortex3dBaseFooter)" />
              <path d="M14 14 L15.5 15.5 L14 26 Z" fill="url(#facetDeepShadowFooter)" />
              <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#vortex3dBaseFooter)" />
              <path d="M14 14 L12.5 15.5 L14 26 Z" fill="url(#facetDeepShadowFooter)" />
              <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#vortex3dBaseFooter)" />
              <path d="M14 14 L12.5 15.5 L2 14 Z" fill="url(#facetShadowFooter)" />
              <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#vortex3dBaseFooter)" />
              <path d="M14 14 L12.5 12.5 L2 14 Z" fill="url(#facetHighlightFooter)" />
              <circle cx="14" cy="14" r="1.3" fill="#FFFFFF" opacity="0.95" filter="url(#glowFilterFooter)" />
            </svg>
            <span className="text-base font-bold text-white">{t.logo}</span>
          </div>
          <div className="flex flex-col gap-1 items-center md:items-start text-center md:text-left">
            <p className="text-xs text-[#6b6480]">
              {lang === 'uz' 
                ? '© 2026 VortexAI. Barcha huquqlar himoyalangan. Sun\'iy intellektning yangi avlodi.' 
                : lang === 'en'
                ? '© 2026 VortexAI. All rights reserved. The next generation of Intelligence.'
                : '© 2026 VortexAI. Все права защищены. Новое поколение интеллекта.'
              }
            </p>
            <p className="text-[11px] text-[#9b59b6] font-mono mt-1">
              administration: <span className="hover:underline select-all text-[#ede8f5]">fayzullokh1135@gmail.com</span>
            </p>
          </div>
          <div className="flex gap-6 text-xs text-[#a89fc0]">
            <a href="#" className="hover:text-white transition-colors">
              {lang === 'uz' ? 'Maxfiylik siyosati' : lang === 'en' ? 'Privacy Policy' : 'Политика конфиденциальности'}
            </a>
            <a href="#" className="hover:text-white transition-colors">
              {lang === 'uz' ? 'Foydalanish shartlari' : lang === 'en' ? 'Terms of Service' : 'Условия использования'}
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
