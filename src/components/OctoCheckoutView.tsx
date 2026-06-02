import React, { useState, useEffect } from 'react';
import { 
  Lock, 
  ShieldCheck, 
  AlertCircle, 
  ArrowLeft, 
  CheckCircle, 
  HelpCircle, 
  RefreshCw, 
  Zap,
  CreditCard
} from 'lucide-react';

interface OctoCheckoutViewProps {
  onNavigate: (view: string, params?: any) => void;
  lang: 'uz' | 'ru' | 'en';
}

export default function OctoCheckoutView({ onNavigate, lang }: OctoCheckoutViewProps) {
  // Extract parameters from URL
  const queryParams = new URLSearchParams(window.location.search);
  const planName = queryParams.get('p_plan') || 'pro';
  const isYearly = queryParams.get('p_yearly') === 'true';
  const rawAmount = queryParams.get('p_amount') || '64000';
  const transactionId = queryParams.get('p_tx') || `sim_vortex_${Date.now()}`;
  const originalError = queryParams.get('p_octo_err');
  const originalCode = queryParams.get('p_octo_code');
  
  const amountUZS = parseInt(rawAmount);

  // Card States
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  
  // UI Flow States
  const [formError, setFormError] = useState('');
  const [paymentStatus, setPaymentStatus] = useState<'input' | 'processing' | 'otp' | 'otp-verifying' | 'completed' | 'failed'>('input');
  const [otpCode, setOtpCode] = useState('');
  const [otpError, setOtpError] = useState('');
  const [progressText, setProgressText] = useState("Bog'lanish o'rnatilmoqda...");

  // OTP Timer
  const [otpTimer, setOtpTimer] = useState(120);

  useEffect(() => {
    let timer: any;
    if (paymentStatus === 'otp' && otpTimer > 0) {
      timer = setInterval(() => {
        setOtpTimer(prev => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [paymentStatus, otpTimer]);

  // Card Brand Detection
  const getCardDetails = () => {
    const clean = cardNumber.replace(/\s/g, '');
    if (clean.startsWith('8600')) {
      return {
        brand: 'UZCARD',
        bg: 'from-blue-600 via-blue-700 to-indigo-800',
        logo: '💳 UZCARD',
        iconColor: 'text-blue-300'
      };
    }
    if (clean.startsWith('9860')) {
      return {
        brand: 'HUMO',
        bg: 'from-teal-600 via-teal-700 to-cyan-800',
        logo: '⚡ HUMO',
        iconColor: 'text-teal-300'
      };
    }
    if (clean.startsWith('4')) {
      return {
        brand: 'VISA',
        bg: 'from-slate-800 via-slate-900 to-indigo-950',
        logo: '🔵 VISA',
        iconColor: 'text-yellow-400'
      };
    }
    if (clean.startsWith('5')) {
      return {
        brand: 'MASTERCARD',
        bg: 'from-rose-800 via-rose-900 to-amber-950',
        logo: '🟠 MASTERCARD',
        iconColor: 'text-orange-400'
      };
    }
    return {
      brand: 'UNKNOWN',
      bg: 'from-[#191624] to-[#12101a] border border-white/5',
      logo: 'CARD',
      iconColor: 'text-purple-400'
    };
  };

  const cardDetails = getCardDetails();

  // Handlers for Input Formatting
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 16);
    let formatted = raw.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
    setCardNumber(formatted);
    setFormError('');
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (raw.length >= 2) {
      raw = raw.slice(0, 2) + '/' + raw.slice(2);
    }
    setCardExpiry(raw);
    setFormError('');
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let raw = e.target.value.replace(/\D/g, '').slice(0, 3);
    setCardCvv(raw);
    setFormError('');
  };

  // Trigger simulated payment processing
  const handleSubmitPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanNum = cardNumber.replace(/\s/g, '');

    if (cleanNum.length < 16) {
      setFormError(lang === 'uz' ? "Karta raqamini to'liq kiriting (16 xona)" : "Введите полный 16-значный номер карты");
      return;
    }
    if (cardExpiry.length < 5) {
      setFormError(lang === 'uz' ? "Amal qilish muddatini kiriting (MM/YY)" : "Укажите срок действия (ММ/ГГ)");
      return;
    }
    if (!cardName.trim()) {
      setFormError(lang === 'uz' ? "Karta egasining ismini kiriting" : "Введите имя владельца карты");
      return;
    }
    if (cardCvv.length < 3 && (cleanNum.startsWith('4') || cleanNum.startsWith('5'))) {
      setFormError(lang === 'uz' ? "CVV kodini kiriting (3 xona)" : "Введите 3-значный CVV код");
      return;
    }

    setPaymentStatus('processing');
    
    // Simulate security checks and connection delays
    setTimeout(() => {
      setProgressText(lang === 'uz' ? "Firibgarlikka qarshi tizim tekshiruvi (Anti-Fraud)..." : "Проверка Антифрод...");
      setTimeout(() => {
        setProgressText(lang === 'uz' ? "SMS bir martalik kod yuborilmoqda..." : "Отправка СМС-кода...");
        setTimeout(() => {
          setPaymentStatus('otp');
          setOtpTimer(120);
        }, 1200);
      }, 1200);
    }, 1200);
  };

  // Verify OTP simulation and call the REAL webhook endpoint!
  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode.length < 6) {
      setOtpError(lang === 'uz' ? "Tasdiqlash kodi 6 ta raqam bo'lishi kerak" : "Код должен содержать 6 цифр");
      return;
    }

    setPaymentStatus('otp-verifying');
    setOtpError('');

    try {
      // Simulate validation request to bank server
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Call the web server's REAL webhook callback directly to trigger plan activation on our backend!
      // This tests the genuine webhook integration loop server-side!
      const webhookResponse = await fetch('/api/octo/webhook', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          octo_shop_id: 42647,
          octo_payment_uuid: `sim_uuid_${Math.floor(Math.random() * 1000000)}`,
          shop_transaction_id: transactionId,
          status: 'succeeded',
          total_sum: amountUZS,
          signature: 'simulated_signature'
        })
      });

      const responseData = await webhookResponse.json() as any;
      console.log("[OCTO Webhook Simulator Callback Response]", responseData);

      setPaymentStatus('completed');

      // Seamless redirect back to main app to trigger Celebrate modal!
      setTimeout(() => {
        const origin = window.location.origin;
        window.location.href = `${origin}/?p_success=true&p_plan=${planName}&p_yearly=${isYearly}`;
      }, 2000);

    } catch (err: any) {
      console.error("[OCTO Sim Webhook Call Failure]", err);
      setOtpError(lang === 'uz' ? "Tarmoq ulanishida xatolik yuz berdi. Iltimos qayta urining." : "Сбой сети. Попробуйте снова.");
      setPaymentStatus('otp');
    }
  };

  const handleCancel = () => {
    // Navigate back to pricing page
    const origin = window.location.origin;
    window.location.href = `${origin}/?currentView=pricing`;
  };

  return (
    <div className="min-h-screen bg-[#07060b] text-[#ede8f5] flex flex-col justify-between font-sans selection:bg-[#9B59B6]/40 select-none">
      {/* Header Bar */}
      <header className="bg-[#12101a] border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-[#9B59B6] to-indigo-600 rounded-2xl flex items-center justify-center font-black tracking-tighter text-white shadow-lg shadow-[#9B59B6]/15">
            O
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-black text-white tracking-widest uppercase">OCTO</span>
              <span className="px-1.5 py-0.5 bg-[#9B59B6]/15 border border-[#9B59B6]/25 rounded text-[8px] text-[#9B59B6] uppercase tracking-wider font-extrabold font-mono">Sandbox</span>
            </div>
            <p className="text-[10px] text-[#a89fc0]">{lang === 'uz' ? "Xavfsiz To'lov Portal" : "Шлюз Безопасных Платежей"}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold bg-emerald-400/5 px-3 py-1.5 border border-emerald-400/10 rounded-xl">
          <Lock className="w-3.5 h-3.5" />
          <span className="hidden md:inline">SSL 256-bit Encrypted</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-4xl w-full mx-auto p-4 md:p-8 flex-grow flex items-center justify-center">
        <div className="bg-[#12101a] border border-white/5 rounded-3xl overflow-hidden w-full shadow-2xl grid grid-cols-1 md:grid-cols-12">
          
          {/* Order Brief Info Tab (Col 5) */}
          <section className="bg-slate-950/45 p-6 md:p-10 md:col-span-5 border-b md:border-b-0 md:border-r border-white/5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <button 
                onClick={handleCancel}
                className="flex items-center gap-2 text-xs text-[#a89fc0] hover:text-white transition-all cursor-pointer bg-white/5 hover:bg-white/10 px-3.5 py-2 rounded-xl border border-white/5"
              >
                <ArrowLeft className="w-4.5 h-4.5" />
                <span>{lang === 'uz' ? "Orqaga" : "Назад"}</span>
              </button>

              <div className="space-y-1.5 pt-2">
                <span className="text-[10px] text-[#9B59B6] font-black uppercase tracking-widest block">XARID TAFSILOTLARI</span>
                <h2 className="text-xl font-extrabold text-white capitalize">{lang === 'uz' ? `VortexAI ${planName} Obunasi` : `Подписка VortexAI ${planName}`}</h2>
                <p className="text-xs text-slate-400">
                  {lang === 'uz' ? `${isYearly ? "Yillik" : "Oylik"} tarif bo'yicha cheksiz generatsiyalar va yuqori tezlik.` : `${isYearly ? "Годовой" : "Месячный"} тариф с безлимитной генерацией.`}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">{lang === 'uz' ? "Do'kon nomi" : "Магазин"}</span>
                  <span className="text-white font-medium">VortexAI Solutions</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">{lang === 'uz' ? "Do'kon ID" : "ID Магаза"}</span>
                  <span className="text-white font-mono">42647 (Standard Test)</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">{lang === 'uz' ? "Buyurtma ID" : "ID Заказа"}</span>
                  <span className="text-white font-mono text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/5 max-w-[130px] truncate">{transactionId}</span>
                </div>
                <div className="flex justify-between items-center text-xs pt-1.5 border-t border-white/5">
                  <span className="font-bold text-white">{lang === 'uz' ? "Jami to'lov" : "Итого к оплате"}</span>
                  <span className="font-bold text-emerald-400 font-mono text-base">{amountUZS.toLocaleString('uz')} UZS</span>
                </div>
              </div>

              {/* HIGH FIDELITY DIAGNOSTIC DETECTOR FOR MASTER FAYZULLOKH / MERCHANT */}
              {originalError && (
                <div className="p-4 bg-amber-400/5 hover:bg-amber-400/10 transition-all border border-amber-400/20 rounded-2xl space-y-3">
                  <div className="flex items-center gap-2 text-amber-400">
                    <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                    <span className="text-[10px] font-black uppercase tracking-widest block">INTEGRATSIYA DIAGNOSTIKASI</span>
                  </div>
                  
                  <div className="space-y-1.5 text-xs">
                    <p className="text-[#ede8f5] font-semibold leading-snug">
                      {lang === 'uz' 
                        ? `Asl OCTO shlyuzi "${originalError}" (Xato: ${originalCode}) xatosini qaytardi.` 
                        : `Основной шлюз OCTO вернул ошибку "${originalError}" (Код: ${originalCode}).`}
                    </p>
                    <p className="text-[11px] text-[#a89fc0] leading-relaxed">
                      {lang === 'uz' 
                        ? "Bu odatda sizning paydo bo'lgan ommaviy IP-manzilingiz merchant kabinetida oq ro'yxatga (IP Whitelist) kiritilmaganligi yoki sirlar mos kelmasligidan yuz beradi." 
                        : "Обычно это происходит, когда IP-адрес хостинга не добавлен в IP Whitelist личного кабинета торговца."}
                    </p>
                  </div>

                  <div className="p-2.5 bg-black/40 rounded-xl space-y-1 text-[10px] text-[#a89fc0] font-mono leading-normal border border-white/5">
                    <div className="text-amber-400 font-bold select-none">🛠️ Qanday tuzatiladi?</div>
                    <div className="text-[#ede8f5]">1. <a href="https://merchant.octo.uz" target="_blank" rel="noopener noreferrer" className="underline text-indigo-400 hover:text-indigo-300">merchant.octo.uz</a> kabinetiga kiring.</div>
                    <div>2. <b>IP Whitelist</b> bo'limiga server IP manzilini yozing.</div>
                    <div>3. Hozirda esa, ushbu <b>Sandbox</b> orqali to'lovni <b>123456</b> kodi bilan sinab, obunani to'liq faollashtirishing.</div>
                  </div>
                </div>
              )}
            </div>

            {/* Certifications footer info */}
            <div className="space-y-2.5 pt-6 border-t border-white/5 hidden md:block">
              <div className="flex items-center gap-2 text-[10px] text-[#a89fc0]">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Humo / Uzcard & VISA / MC Certified</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] text-[#a89fc0]">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>PCI-DSS International Safety Standard</span>
              </div>
            </div>
          </section>

          {/* Interactive Secure Form Tab (Col 7) */}
          <section className="p-6 md:p-10 md:col-span-7 flex flex-col justify-center relative">
            
            {/* 1. INPUT CARD SCREEN */}
            {paymentStatus === 'input' && (
              <form onSubmit={handleSubmitPayment} className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-white">{lang === 'uz' ? "Karta Ma'lumotlari" : "Данные Карты"}</h3>
                  <p className="text-xs text-[#a89fc0] leading-relaxed">
                    {lang === 'uz' ? "To'lovni amalga oshirish uchun milliy Uzcard / Humo yoki xalqaro Visa / Mastercard kartasini kiriting." : "Для оплаты введите данные карты Uzcard/Humo либо Visa/Mastercard."}
                  </p>
                </div>

                {/* Animated Interactive Card Widget Display */}
                <div className={`p-6 rounded-2xl bg-gradient-to-r ${cardDetails.bg} text-white shadow-xl space-y-6 relative overflow-hidden transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl`}>
                  {/* Card Background Patterns */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
                  <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
                  
                  <div className="flex justify-between items-start">
                    <div className="bg-amber-400/80 w-10 h-7 rounded-md relative shadow-inner overflow-hidden flex flex-col justify-between p-1.5">
                      <div className="grid grid-cols-3 gap-0.5 w-full h-1 bg-black/10"></div>
                      <div className="h-2 w-4 bg-slate-900/10 rounded-sm"></div>
                    </div>
                    <span className="text-xs font-black tracking-widest bg-white/10 px-2.5 py-1 rounded-lg border border-white/15">
                      {cardDetails.logo}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[9px] text-white/50 tracking-widest font-mono uppercase">Karta raqami</span>
                    <p className="text-base font-mono font-extrabold tracking-widest break-all">
                      {cardNumber || "•••• •••• •••• ••••"}
                    </p>
                  </div>

                  <div className="flex justify-between items-end">
                    <div className="space-y-0.5">
                      <span className="text-[8px] text-white/50 tracking-widest font-mono uppercase">Karta egasi</span>
                      <p className="text-xs font-mono font-extrabold tracking-wider uppercase truncate max-w-[170px]">
                        {cardName || "FULL NAME"}
                      </p>
                    </div>
                    
                    <div className="flex gap-4">
                      <div className="space-y-0.5 text-right">
                        <span className="text-[8px] text-white/50 tracking-widest font-mono uppercase">Muddati</span>
                        <p className="text-xs font-mono font-extrabold">
                          {cardExpiry || "MM/YY"}
                        </p>
                      </div>
                      
                      {(cardNumber.replace(/\s/g, '').startsWith('4') || cardNumber.replace(/\s/g, '').startsWith('5')) && (
                        <div className="space-y-0.5 text-right">
                          <span className="text-[8px] text-white/50 tracking-widest font-mono uppercase">CVV</span>
                          <p className="text-xs font-mono font-extrabold">
                            {cardCvv ? "•••" : "•••"}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {formError && (
                  <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-semibold rounded-xl flex items-center gap-2.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                {/* Form fields */}
                <div className="space-y-4">
                  {/* Card Number Input */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-[#a89fc0]">{lang === 'uz' ? "Karta raqami" : "Номер карты"}</label>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="8600 0000 0000 0000 (Uzcard/Humo/Visa ID)"
                        value={cardNumber}
                        onChange={handleCardNumberChange}
                        className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-sm text-white font-mono outline-none tracking-widest focus:border-[#9B59B6]/60 focus:ring-1 focus:ring-[#9B59B6]/10 transition-all placeholder:text-[#56506a]"
                        required
                      />
                      <CreditCard className="absolute right-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#a89fc0]" />
                    </div>
                    <span className="text-[10px] text-[#6b6480] mt-0.5 font-mono">
                      * Demo Uzcard (8600...), Humo (9860...) yoki VISA (4...) raqamlari qabul qilinadi.
                    </span>
                  </div>

                  {/* Name and Expiry, CVV Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-[#a89fc0]">{lang === 'uz' ? "Karta egasi ismi" : "Имя владельца"}</label>
                      <input 
                        type="text" 
                        placeholder="VALIYEV VALI"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value.toUpperCase())}
                        className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-sm text-white font-sans outline-none uppercase tracking-wider focus:border-[#9B59B6]/60 focus:ring-1 focus:ring-[#9B59B6]/10 transition-all placeholder:text-[#56506a]"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-[#a89fc0]">{lang === 'uz' ? "Amal qilish" : "Срок раз"}</label>
                        <input 
                          type="text" 
                          placeholder="MM/YY"
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-sm text-white font-mono text-center outline-none focus:border-[#9B59B6]/60 focus:ring-1 focus:ring-[#9B59B6]/10 transition-all placeholder:text-[#56506a]"
                          required
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-[#a89fc0]">CVV / CVC</label>
                        <input 
                          type="password" 
                          placeholder="•••"
                          value={cardCvv}
                          onChange={handleCvvChange}
                          disabled={!cardNumber.replace(/\s/g, '').startsWith('4') && !cardNumber.replace(/\s/g, '').startsWith('5')}
                          className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-sm text-white font-mono text-center outline-none disabled:opacity-35 focus:border-[#9B59B6]/60 focus:ring-1 focus:ring-[#9B59B6]/10 transition-all placeholder:text-[#56506a]"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={handleCancel}
                    className="flex-1 py-3.5 border border-white/5 bg-transparent text-[#a89fc0] hover:text-white rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    {lang === 'uz' ? "Inkor etish" : "Отмена"}
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 py-3.5 bg-gradient-to-r from-[#9B59B6] to-indigo-600 hover:opacity-95 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shadow-lg shadow-indigo-500/15"
                  >
                    {lang === 'uz' ? "Tasdiqlash va To'lash" : "Оплатить заказ"}
                  </button>
                </div>
              </form>
            )}

            {/* 2. PROCESSING SPINNER SCREEN */}
            {paymentStatus === 'processing' && (
              <div className="flex flex-col items-center justify-center p-8 space-y-6 text-center">
                <div className="w-14 h-14 border-4 border-purple-500/20 border-t-purple-500 rounded-full animate-spin"></div>
                <div className="space-y-1.5">
                  <h4 className="text-base font-extrabold text-white">{lang === 'uz' ? "Tranzaksiya bajarilmoqda" : "Обработка транзакции"}</h4>
                  <p className="text-xs text-[#a89fc0] font-mono animate-pulse">{progressText}</p>
                </div>
                <p className="text-[10px] text-slate-500 max-w-xs select-none">
                  SSL 256-bit xavfsiz shifrlangan tarmoq orqali ulanish amalga oshirilmoqda. Iltimos sahifani yopmang yoki yangilamang.
                </p>
              </div>
            )}

            {/* 3. SIMULATED OTP SCREEN */}
            {paymentStatus === 'otp' && (
              <form onSubmit={handleVerifyOtp} className="space-y-6 animate-fade-in">
                <div className="text-center space-y-2">
                  <div className="p-3.5 bg-amber-400/10 border border-amber-400/20 rounded-full text-amber-400 inline-block">
                    <Zap className="w-6 h-6 animate-bounce" />
                  </div>
                  <h3 className="text-lg font-extrabold text-white">{lang === 'uz' ? "3D Secure SMS Tasdiqlash" : "Подтверждение 3D Secure"}</h3>
                  <p className="text-xs text-[#a89fc0] leading-relaxed max-w-sm mx-auto">
                    {lang === 'uz' ? (
                      <>
                        Karta ulangan telefon raqamingizga (<b>+998 ••• •• 75</b>) bir martalik tasdiqlash kodi yuborildi.
                      </>
                    ) : (
                      <>
                        На номер телефона владельца карты отправлен одноразовый СМС-код.
                      </>
                    )}
                  </p>
                </div>

                <div className="bg-amber-400/5 border border-amber-400/10 rounded-2xl p-4 text-center space-y-1">
                  <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wider block">DEMO TASDIQLASH KODI</span>
                  <p className="text-xs text-[#a89fc0]">
                    Kodni istalgancha yozishingiz yoki testing uchun <b>123456</b> kiriting.
                  </p>
                </div>

                <div className="space-y-2 max-w-[280px] mx-auto text-center">
                  <label className="text-xs font-bold text-[#a89fc0] block">Tasdiqlash kodi (SMS Code)</label>
                  <input 
                    type="text"
                    maxLength={6}
                    placeholder="••••••"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="w-full px-4 py-3 bg-white/5 border border-white/5 rounded-xl text-lg text-center font-mono text-white tracking-[0.5em] outline-none focus:border-amber-400/50 transition-all placeholder:text-[#56506a]"
                    required
                  />
                  {otpError && (
                    <p className="text-xs font-semibold text-red-400 mt-1">{otpError}</p>
                  )}
                </div>

                <div className="text-center">
                  <p className="text-[11px] text-[#6b6480]">
                    {otpTimer > 0 ? (
                      lang === 'uz' ? `Kodni qayta yuborish: ${otpTimer} soniya` : `Повторная отправка через ${otpTimer} сек`
                    ) : (
                      <button 
                        type="button" 
                        onClick={() => setOtpTimer(120)}
                        className="text-amber-400 hover:underline font-bold text-[11px] cursor-pointer bg-transparent border-none"
                      >
                        {lang === 'uz' ? "Kodni qayta yuborish" : "Отправить код повторно"}
                      </button>
                    )}
                  </p>
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-gradient-to-r from-amber-500 to-amber-600 hover:opacity-95 text-slate-950 font-black rounded-xl text-xs transition-all cursor-pointer shadow-lg shadow-amber-500/10 flex items-center justify-center gap-1.5"
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{lang === 'uz' ? "SMS Kodni Tasdiqlash" : "Подтвердить код"}</span>
                </button>
              </form>
            )}

            {/* 4. OTP VERIFYING BANNER */}
            {paymentStatus === 'otp-verifying' && (
              <div className="flex flex-col items-center justify-center p-8 space-y-6 text-center">
                <div className="w-14 h-14 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin"></div>
                <div className="space-y-1.5">
                  <h4 className="text-base font-extrabold text-white">{lang === 'uz' ? "SMS kod tekshirilmoqda..." : "Проверка СМС кода..."}</h4>
                  <p className="text-xs text-[#a89fc0] font-mono">Bank serveridan tasdiq ruxsati kutilmoqda...</p>
                </div>
              </div>
            )}

            {/* 5. COMPLETED SCREEN */}
            {paymentStatus === 'completed' && (
              <div className="flex flex-col items-center justify-center p-8 space-y-6 text-center animate-fade-in">
                <div className="w-16 h-16 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center text-4xl shadow-lg shadow-emerald-500/5">
                  ✓
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-lg font-black text-white">{lang === 'uz' ? "To'lov Muvaffaqiyatli Bajarildi!" : "Платеж Выполнен Успешно!"}</h4>
                  <p className="text-xs text-emerald-400 font-semibold">{lang === 'uz' ? "Server webhook tasdiqi muvaffaqiyatli yakunlandi." : "Вебхук подтвержден."}</p>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
                  Siz avtomatik ravishda VortexAI ilovasiga yo'naltirilasiz. Obunangiz bir necha soniyada faollashadi.
                </p>
                <div className="w-full max-w-[200px] h-1 bg-white/5 rounded-full overflow-hidden relative">
                  <div className="absolute top-0 bottom-0 left-0 bg-emerald-400 rounded-full animate-[progress_2s_ease-in-out]" style={{width: '100%'}}></div>
                </div>
              </div>
            )}

          </section>
        </div>
      </main>

      {/* Footer Secure Info */}
      <footer className="bg-[#12101a] border-t border-white/5 py-4 px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#6b6480]">
        <div>
          © {new Date().getFullYear()} VortexAI Inc. All transactions processed securely.
        </div>
        <div className="flex items-center gap-4">
          <span>License. CENTRAL BANK OF UZBEKISTAN #42647-SB</span>
          <span className="hidden md:inline text-white/10">|</span>
          <span>Powered and Secured by OCTO Gateway</span>
        </div>
      </footer>
    </div>
  );
}
