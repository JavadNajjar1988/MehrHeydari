import React, { useState } from 'react';
import { 
  DONATION_INTENTS, 
  ACTIVE_CAMPAIGNS, 
  FINANCIAL_BREAKDOWN, 
  PROVINCE_DISTRIBUTION 
} from '../data/charityData';
import { SOFREH_ETAM_MODELS, SofrehModel } from '../data/sofrehData';
import { DonationIntent, DynamicPricingConfig } from '../types';
import { DEFAULT_PRICING_CONFIG } from '../data/pricingConfig';
import { ReligiousCalculator } from './ReligiousCalculator';
import { toPersianDigits, formatPersianNumber, formatPersianCurrency } from '../utils/formatters';
import { 
  Sparkles, 
  Heart, 
  ShieldCheck, 
  MapPin, 
  Users, 
  Search, 
  CheckCircle2, 
  ChevronRight,
  TrendingUp,
  Award,
  Download,
  Info,
  Utensils,
  BookOpen,
  CreditCard,
  Compass
} from 'lucide-react';

interface LivePrototypeProps {
  onSelectIntentToDonate: (intent: DonationIntent, initialAmount?: number, initialShares?: number) => void;
  onOpenTrackerWithCode: (code?: string) => void;
  pricingConfig?: DynamicPricingConfig;
}

export const LivePrototype: React.FC<LivePrototypeProps> = ({
  onSelectIntentToDonate,
  onOpenTrackerWithCode,
  pricingConfig = DEFAULT_PRICING_CONFIG,
}) => {
  // Compute dynamic intents & sofreh models based on pricingConfig
  const dynamicIntents = React.useMemo(() => {
    return DONATION_INTENTS.map(intent => {
      if (intent.id === 'qorbani-moosharekat') {
        const p = pricingConfig.qorbaniSharePrice;
        return { ...intent, unitPrice: p, popularAmounts: [p, p * 2, p * 5] };
      }
      if (intent.id === 'qorbani-kamel') {
        const p = pricingConfig.qorbaniWholePrice;
        return { ...intent, unitPrice: p, popularAmounts: [p] };
      }
      if (intent.id === 'aqiqah') {
        const p = pricingConfig.aqiqahWholePrice;
        return { ...intent, unitPrice: p, popularAmounts: [p] };
      }
      return intent;
    });
  }, [pricingConfig]);

  const dynamicSofrehModels = React.useMemo(() => {
    return SOFREH_ETAM_MODELS.map(model => {
      let cost = model.unitCost;
      if (model.id === 'sofreh-haftagi') cost = pricingConfig.sofrehWeeklyPrice;
      if (model.id === 'eftari-ramezan') cost = pricingConfig.eftariRamazanPrice;
      if (model.id === 'nazr-nan') cost = pricingConfig.nanMehrbaniSharePrice;
      if (model.id === 'etam-ghadir') cost = pricingConfig.ghadirPrice;
      if (model.id === 'sofreh-amvat') cost = pricingConfig.amvatSofrehPrice;
      return { ...model, unitCost: cost };
    });
  }, [pricingConfig]);

  // Widget general state
  const [selectedIntentId, setSelectedIntentId] = useState<string>('qorbani-moosharekat');
  const [sharesCount, setSharesCount] = useState<number>(1);
  const [customAmount, setCustomAmount] = useState<number>(pricingConfig.qorbaniSharePrice);
  const [trackingSearchInput, setTrackingSearchInput] = useState<string>('');

  // 5 Sofreh & Etam programs state
  const [activeSofrehId, setActiveSofrehId] = useState<string>('sofreh-haftagi');
  const [sofrehUnits, setSofrehUnits] = useState<number>(50);
  const [sofrehDedication, setSofrehDedication] = useState<string>('سلامتی و فرج آقا امام زمان (عج) و شفای بیماران');
  const [sofrehDeceasedName, setSofrehDeceasedName] = useState<string>('');

  const currentIntent = dynamicIntents.find(i => i.id === selectedIntentId) || dynamicIntents[0];
  const activeSofrehProgram = dynamicSofrehModels.find(m => m.id === activeSofrehId) || dynamicSofrehModels[0];
  const totalSofrehCost = sofrehUnits * activeSofrehProgram.unitCost;

  const handleSharesChange = (count: number) => {
    if (count < 1) return;
    setSharesCount(count);
    if (currentIntent.unitPrice) {
      setCustomAmount(count * currentIntent.unitPrice);
    }
  };

  const handleSelectPresetAmount = (amt: number) => {
    setCustomAmount(amt);
    if (currentIntent.unitPrice) {
      setSharesCount(Math.max(1, Math.round(amt / currentIntent.unitPrice)));
    }
  };

  const handleTriggerDonate = () => {
    onSelectIntentToDonate(currentIntent, customAmount, sharesCount);
  };

  const handleSelectSofrehProgram = (program: SofrehModel) => {
    setActiveSofrehId(program.id);
    setSofrehUnits(program.presetUnits[1] || program.presetUnits[0] || 20);
  };

  const handlePaySofrehDirectly = () => {
    const customSofrehIntent: DonationIntent = {
      id: `sofreh-${activeSofrehProgram.id}`,
      title: `${activeSofrehProgram.title} (${sofrehUnits} ${activeSofrehProgram.id === 'nazr-nan' ? 'سهم نان' : 'پرس'})`,
      category: 'food',
      description: `${activeSofrehProgram.description} - ${sofrehDedication} ${sofrehDeceasedName ? `(به یاد شادروان ${sofrehDeceasedName})` : ''}`,
      unitPrice: activeSofrehProgram.unitCost,
      unitLabel: activeSofrehProgram.unitLabel,
      allowCustomAmount: false,
      minAmount: activeSofrehProgram.unitCost,
      popularAmounts: [totalSofrehCost],
      religiousDetails: activeSofrehProgram.theologicalBasis,
      image: activeSofrehProgram.image
    };

    onSelectIntentToDonate(customSofrehIntent, totalSofrehCost, sofrehUnits);
  };

  const handlePayCalculatedAmount = (title: string, amt: number) => {
    const calcIntent: DonationIntent = {
      id: `calc-${Date.now()}`,
      title: title,
      category: 'general',
      description: `پرداخت محاسبه‌شده از طریق ماشین‌حساب شرعی و وجوهات سامانه مهر حیدری کاشمر`,
      allowCustomAmount: true,
      minAmount: 10000,
      popularAmounts: [amt],
      image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=600&q=80"
    };
    onSelectIntentToDonate(calcIntent, amt, 1);
  };

  const handleSearchTracker = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackingSearchInput.trim()) {
      onOpenTrackerWithCode(trackingSearchInput.trim().toUpperCase());
    } else {
      onOpenTrackerWithCode('MH-9842');
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Context Banner */}
      <div className="bg-gradient-to-br from-stone-900 via-emerald-950 to-stone-900 text-white rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-xl border border-emerald-900/60">
        <div className="relative z-10 max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-emerald-800/80 border border-emerald-500/40 text-emerald-200 text-xs px-3 py-1 rounded-md font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
            <span>سامانه رسمی نذورات و خدمات خیریه گروه جهادی مهر حیدری</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
            یا علی مدد — خدمت بی‌واسطه به ولی‌نعمتان و نیازمندان روستاهای شهرستان کاشمر
          </h2>

          <p className="text-emerald-100/90 text-xs sm:text-sm leading-relaxed">
            گروه جهادی مهر حیدری، تشکلی بومی و مردم‌نهاد در شهرستان کاشمر (دیار ترشیز) است. تمام توان میدانی این قرارگاه بر خدمت‌رسانی مستقیم به محرومین بخش مرکزی، بخش فرح‌دشت و روستاهای تابعه (فدافن، قوژد، تربقان، فروتقه، فرگ، رزق‌آباد و کلاته‌ها) متمرکز است. نذورات قربانی در کشتارگاه بهداشتی کاشمر ذبح و با حفظ کامل کرامت انسانی در همان روز به درب منازل تحویل داده می‌شود.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs text-emerald-200">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              توزیع میدانی در تمامی روستاهای شهرستان کاشمر
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              ذبح شرعی در کشتارگاه کاشمر با نظارت دامپزشکی
            </span>
            <span>·</span>
            <span className="flex items-center gap-1.5">
              <Users className="w-4 h-4 text-emerald-400" />
              شناخت چهره‌به‌چهره محرومین و کد رهگیری پیامکی زنده
            </span>
          </div>
        </div>
      </div>

      {/* QUICK IN-PAGE ANCHOR NAVIGATION */}
      <div className="bg-white/90 backdrop-blur-md sticky top-[68px] z-30 p-2 rounded-xl border border-stone-200 shadow-xs flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
        <span className="text-stone-400 font-bold px-2 flex items-center gap-1 shrink-0 text-[11px]">
          <Compass className="w-3.5 h-3.5 text-emerald-600" />
          <span>بخش‌های سامانه:</span>
        </span>
        <button
          onClick={() => scrollToSection('sec-qorbani')}
          className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-50 hover:text-emerald-800 text-stone-700 whitespace-nowrap transition-colors font-medium shrink-0 cursor-pointer"
        >
          🐑 نذر قربانی و عقیقه
        </button>
        <button
          onClick={() => scrollToSection('sec-sofreh')}
          className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-amber-50 hover:text-amber-900 text-stone-700 whitespace-nowrap transition-colors font-medium shrink-0 cursor-pointer"
        >
          🍲 سفره‌های کریمانه و اطعام
        </button>
        <button
          onClick={() => scrollToSection('sec-calculator')}
          className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-50 hover:text-emerald-800 text-stone-700 whitespace-nowrap transition-colors font-medium shrink-0 cursor-pointer"
        >
          ⚖️ ماشین‌حساب شرعی وجوهات
        </button>
        <button
          onClick={() => scrollToSection('sec-tracker')}
          className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-50 hover:text-emerald-800 text-stone-700 whitespace-nowrap transition-colors font-medium shrink-0 cursor-pointer"
        >
          🔍 سامانه رهگیری نذر
        </button>
        <button
          onClick={() => scrollToSection('sec-campaigns')}
          className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-50 hover:text-emerald-800 text-stone-700 whitespace-nowrap transition-colors font-medium shrink-0 cursor-pointer"
        >
          🚀 پویش‌های فعال کاشمر
        </button>
        <button
          onClick={() => scrollToSection('sec-transparency')}
          className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-emerald-50 hover:text-emerald-800 text-stone-700 whitespace-nowrap transition-colors font-medium shrink-0 cursor-pointer"
        >
          📊 شفافیت مالی و نقشه مناطق
        </button>
      </div>

      {/* 1. QUICK DONATION WIDGET */}
      <section id="sec-qorbani" className="bg-white rounded-2xl border border-stone-200 shadow-md p-6 sm:p-8 space-y-6 scroll-mt-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-stone-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
              <h3 className="text-base sm:text-lg font-bold text-stone-900">
                ویجت هوشمند نذورات و قربانی اول ماه در کاشمر
              </h3>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              نوع نذر خود را انتخاب کنید، مبالغ به صورت خودکار محاسبه شده و مستقیماً به درگاه امن شاپرک متصل می‌شود
            </p>
          </div>

          <span className="text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
            تراکنش تک‌مرحله‌ای سریع
          </span>
        </div>

        {/* Intent Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {dynamicIntents.map((intent) => {
            const isSelected = selectedIntentId === intent.id;
            return (
              <button
                key={intent.id}
                onClick={() => {
                  setSelectedIntentId(intent.id);
                  if (intent.unitPrice) {
                    setSharesCount(1);
                    setCustomAmount(intent.unitPrice);
                  } else {
                    setCustomAmount(intent.popularAmounts[0] || 500000);
                  }
                }}
                className={`p-3 rounded-xl text-right transition-all border cursor-pointer ${
                  isSelected
                    ? 'bg-emerald-700 text-white border-emerald-800 shadow-md shadow-emerald-700/20'
                    : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200/80'
                }`}
              >
                <div className="text-xs font-bold line-clamp-1">{intent.title}</div>
                <div className={`text-[11px] mt-1 ${isSelected ? 'text-emerald-200' : 'text-stone-500'}`}>
                  {intent.unitPrice ? `${intent.unitPrice.toLocaleString('fa-IR')} ت` : 'مبلغ دلخواه'}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Intent Calculator Box */}
        <div className="bg-stone-50 rounded-2xl p-5 sm:p-6 border border-stone-200/90 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Info Details */}
          <div className="lg:col-span-7 space-y-3">
            <h4 className="text-base font-bold text-stone-900">{currentIntent.title}</h4>
            <p className="text-xs text-stone-600 leading-relaxed">{currentIntent.description}</p>
            {currentIntent.religiousDetails && (
              <div className="text-[11px] text-amber-900 bg-amber-50 p-2.5 rounded-lg border border-amber-200/80 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>{currentIntent.religiousDetails}</span>
              </div>
            )}

            {/* Impact Calculation Preview */}
            <div className="pt-2 text-xs text-emerald-800 font-medium flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>
                برآورد اثرگذاری نذر شما: تامین گوشت گرم و غذای متبرک برای حدود{' '}
                <strong className="font-bold underline">
                  {toPersianDigits(Math.max(2, Math.round(customAmount / 500000)))} خانوار
                </strong>{' '}
                در روستاهای شهرستان کاشمر
              </span>
            </div>
          </div>

          {/* Amount / Shares Input */}
          <div className="lg:col-span-5 bg-white p-5 rounded-xl border border-stone-200 shadow-xs space-y-4">
            {currentIntent.unitPrice && (
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-2">
                  تعداد سهم مورد نظر:
                </label>
                <div className="flex items-center justify-between bg-stone-50 p-2 rounded-xl border border-stone-200">
                  <button
                    type="button"
                    onClick={() => handleSharesChange(sharesCount - 1)}
                    className="w-9 h-9 rounded-lg bg-white border border-stone-300 font-bold text-stone-800 hover:bg-stone-100 flex items-center justify-center text-base cursor-pointer"
                  >
                    -
                  </button>
                  <div className="text-center">
                    <span className="text-lg font-black font-mono text-stone-900">{toPersianDigits(sharesCount)}</span>
                    <span className="text-[11px] text-stone-500 mr-1">سهم</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleSharesChange(sharesCount + 1)}
                    className="w-9 h-9 rounded-lg bg-white border border-stone-300 font-bold text-stone-800 hover:bg-stone-100 flex items-center justify-center text-base cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            )}

            {/* Popular presets */}
            {currentIntent.popularAmounts.length > 1 && (
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1.5">مبالغ پیشنهادی:</label>
                <div className="flex flex-wrap gap-1.5">
                  {currentIntent.popularAmounts.map(amt => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => handleSelectPresetAmount(amt)}
                      className={`text-[11px] px-2.5 py-1 rounded-md border font-mono transition-colors cursor-pointer ${
                        customAmount === amt
                          ? 'bg-emerald-600 text-white border-emerald-600 font-bold'
                          : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-700'
                      }`}
                    >
                      {formatPersianCurrency(amt)} ت
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Final Total and Action */}
            <div className="pt-2 border-t border-stone-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-stone-600">مجموع پرداختی:</span>
                <span className="text-lg font-black font-mono text-emerald-700">
                  {formatPersianCurrency(customAmount)} تومان
                </span>
              </div>

              <button
                type="button"
                onClick={handleTriggerDonate}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>ثبت نذر و اتصال به درگاه شاپرک</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOFREH & ETAM INITIATIVES (سفره‌های کریمانه و اطعام متبرک مهر حیدری) */}
      <section id="sec-sofreh" className="bg-gradient-to-br from-amber-50/70 via-stone-50 to-emerald-50/50 rounded-2xl border-2 border-amber-200 p-6 sm:p-8 space-y-7 shadow-md relative overflow-hidden scroll-mt-24">
        <div className="absolute top-0 left-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-amber-200/80 pb-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-amber-600 text-white text-xs px-2.5 py-1 rounded-md font-bold mb-1 shadow-xs">
              <Utensils className="w-3.5 h-3.5" />
              <span>سفره‌های کریمانه و اطعام متبرک گروه جهادی مهر حیدری</span>
            </div>
            <h3 className="text-lg sm:text-xl font-black text-stone-900">
              سفره‌های هفتگی مساجد، اطعام رمضان، نان مهربانی و خیرات اموات در کاشمر
            </h3>
            <p className="text-xs text-stone-600 mt-0.5">
              برپایی هدفمند و باکرامت سفره‌های اطعام، توزیع نان صلواتی و بسته‌های معیشتی در محلات کم‌برخوردار و روستاهای شهرستان کاشمر
            </p>
          </div>

          <div className="bg-white px-3 py-1.5 rounded-lg border border-amber-300 text-xs font-semibold text-amber-900 shadow-xs shrink-0">
            نرخ مصوب هر پرس: <strong className="font-mono text-emerald-700">{activeSofrehProgram.unitCost.toLocaleString('fa-IR')} ت</strong>
          </div>
        </div>

        {/* 5 Program Tabs Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 relative z-10">
          {dynamicSofrehModels.map((program) => {
            const isSelected = activeSofrehId === program.id;
            return (
              <button
                key={program.id}
                onClick={() => handleSelectSofrehProgram(program)}
                className={`p-3.5 rounded-xl text-right transition-all border flex flex-col justify-between cursor-pointer ${
                  isSelected
                    ? 'bg-amber-600 text-white border-amber-700 shadow-md shadow-amber-600/20'
                    : 'bg-white hover:bg-amber-50/60 text-stone-700 border-amber-200/80'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-[10px] mb-1">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      isSelected ? 'bg-amber-800 text-amber-100' : 'bg-amber-100 text-amber-900'
                    }`}>
                      {program.badge}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold leading-tight line-clamp-2 mt-1">{program.title}</h4>
                  <div className={`text-[11px] font-mono mt-1.5 ${isSelected ? 'text-amber-100' : 'text-emerald-800 font-semibold'}`}>
                    {program.unitCost.toLocaleString('fa-IR')} ت
                  </div>
                </div>

                <div className={`text-[10px] mt-2 pt-1.5 border-t ${
                  isSelected ? 'border-amber-500/80 text-amber-100' : 'border-stone-100 text-stone-500'
                } line-clamp-1`}>
                  {program.subtitle.split('در')[0]}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Sofreh Program Body & Calculator */}
        <div className="bg-white rounded-2xl p-5 sm:p-7 border border-amber-200/90 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-start relative z-10">
          {/* Details & Islamic Wisdom */}
          <div className="lg:col-span-7 space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                  {activeSofrehProgram.badge}
                </span>
                <h4 className="text-base font-bold text-stone-900">
                  {activeSofrehProgram.title}
                </h4>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed">
                {activeSofrehProgram.description}
              </p>
            </div>

            <div className="bg-emerald-50/80 p-3.5 rounded-xl border border-emerald-200 space-y-1.5 text-xs">
              <div className="flex items-center gap-2 text-emerald-950 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>شیوه اجرای جهادی در شهرستان کاشمر:</span>
              </div>
              <p className="text-stone-700 leading-relaxed">
                {activeSofrehProgram.executionDetails}
              </p>
            </div>

            {/* Theological Hadith */}
            <div className="bg-stone-900 text-stone-200 p-3.5 rounded-xl border border-stone-800 text-xs flex items-start gap-2.5">
              <BookOpen className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <span className="text-amber-300 font-bold block text-[11px]">فضیلت و ثواب معنوی اطعام:</span>
                <p className="italic text-stone-300 leading-relaxed">{activeSofrehProgram.theologicalBasis}</p>
              </div>
            </div>
          </div>

          {/* Calculator Portion Controller */}
          <div className="lg:col-span-5 bg-stone-50 p-5 rounded-xl border border-stone-200 space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-2">
                تعداد {activeSofrehProgram.id === 'nazr-nan' ? 'سهم نان مهربانی' : 'پرس اطعام گرم'}:
              </label>

              {/* Presets */}
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {activeSofrehProgram.presetUnits.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSofrehUnits(preset)}
                    className={`text-xs px-2.5 py-1 rounded-md border font-mono transition-all cursor-pointer ${
                      sofrehUnits === preset
                        ? 'bg-amber-600 text-white border-amber-600 font-bold'
                        : 'bg-white hover:bg-stone-100 border-stone-300 text-stone-700'
                    }`}
                  >
                    {toPersianDigits(preset)} {activeSofrehProgram.id === 'nazr-nan' ? 'سهم' : 'پرس'}
                  </button>
                ))}
              </div>

              {/* Counter Input */}
              <div className="flex items-center justify-between bg-white p-2 rounded-xl border border-stone-300">
                <button
                  type="button"
                  onClick={() => setSofrehUnits(Math.max(activeSofrehProgram.minUnits, sofrehUnits - 10))}
                  className="w-8 h-8 rounded-lg bg-stone-100 font-bold text-stone-700 hover:bg-stone-200 flex items-center justify-center text-sm cursor-pointer"
                >
                  -۱۰
                </button>
                <div className="text-center">
                  <span className="text-lg font-black font-mono text-stone-900">{toPersianDigits(sofrehUnits)}</span>
                  <span className="text-[11px] text-stone-500 mr-1.5">
                    {activeSofrehProgram.id === 'nazr-nan' ? 'سهم نان' : 'پرس اطعام'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSofrehUnits(sofrehUnits + 10)}
                  className="w-8 h-8 rounded-lg bg-stone-100 font-bold text-stone-700 hover:bg-stone-200 flex items-center justify-center text-sm cursor-pointer"
                >
                  +۱۰
                </button>
              </div>
            </div>

            {/* Custom Dedication / Deceased Name */}
            <div className="space-y-2 text-xs border-t border-stone-200 pt-3">
              <div>
                <label className="block text-stone-700 font-medium mb-1">نیت و دعای خیر:</label>
                <input
                  type="text"
                  value={sofrehDedication}
                  onChange={(e) => setSofrehDedication(e.target.value)}
                  placeholder="مثال: سلامتی و فرج امام زمان (عج)، شفای بیمار، خیرات اموات..."
                  className="w-full bg-white border border-stone-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 focus:outline-amber-600"
                />
              </div>

              {activeSofrehProgram.id === 'sofreh-amvat' && (
                <div>
                  <label className="block text-stone-700 font-medium mb-1">نام مرحوم / مرحومه (جهت فاتحه و لوح تسلیت):</label>
                  <input
                    type="text"
                    value={sofrehDeceasedName}
                    onChange={(e) => setSofrehDeceasedName(e.target.value)}
                    placeholder="مثال: شادروان حاج محمد حسینی"
                    className="w-full bg-white border border-amber-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 focus:outline-amber-600"
                  />
                </div>
              )}
            </div>

            {/* Total and Action */}
            <div className="border-t border-stone-200 pt-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs text-stone-600">مجموع هزینه این سفره:</span>
                <span className="text-lg font-black font-mono text-emerald-800">
                  {formatPersianCurrency(totalSofrehCost)} تومان
                </span>
              </div>

              <button
                type="button"
                onClick={handlePaySofrehDirectly}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <CreditCard className="w-4 h-4" />
                <span>ثبت نذر این سفره و اتصال به درگاه شاپرک</span>
              </button>

              <div className="text-[10px] text-stone-500 text-center">
                * صدور قبض رسمی کاشمر + ارسال ویدیوی سفره به شماره همراه شما
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. RELIGIOUS CALCULATOR (ماشین‌حساب شرعی وجوهات) */}
      <section id="sec-calculator" className="scroll-mt-24">
        <ReligiousCalculator onPayCalculatedAmount={handlePayCalculatedAmount} pricingConfig={pricingConfig} />
      </section>

      {/* 4. TRACKING BAR */}
      <section id="sec-tracker" className="bg-stone-900 text-white rounded-2xl p-6 sm:p-7 shadow-lg flex flex-col md:flex-row items-center justify-between gap-6 border border-stone-800 scroll-mt-24">
        <div className="space-y-1 text-center md:text-right">
          <div className="flex items-center justify-center md:justify-start gap-2 text-emerald-400 text-xs font-bold">
            <Search className="w-4 h-4" />
            <span>پیگیری شفاف نذورات خیرین شهرستان کاشمر</span>
          </div>
          <h3 className="text-lg font-bold">آیا نذر یا عقیقه ثبت کرده‌اید؟</h3>
          <p className="text-xs text-stone-400 max-w-md">
            کد رهگیری پیامک‌شده را وارد کنید تا گزارش لحظه‌ای زمان ذبح در کشتارگاه کاشمر، بسته‌بندی و تحویل در روستاها را با مستندات مشاهده نمایید.
          </p>
        </div>

        <form onSubmit={handleSearchTracker} className="flex gap-2 w-full md:w-auto shrink-0">
          <input
            type="text"
            placeholder="مثال: MH-9842 یا MH-7714"
            value={trackingSearchInput}
            onChange={(e) => setTrackingSearchInput(e.target.value)}
            className="bg-stone-800 border border-stone-700 text-white placeholder-stone-500 px-3.5 py-2.5 rounded-xl text-xs font-mono focus:ring-2 focus:ring-emerald-500 outline-hidden w-full md:w-56"
          />
          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors shrink-0 cursor-pointer"
          >
            مشاهده وضعیت
          </button>
        </form>
      </section>

      {/* 5. ACTIVE CAMPAIGNS */}
      <section id="sec-campaigns" className="space-y-6 scroll-mt-24">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-700" />
              <span>پویش‌های ویژه و اولویت‌دار شهرستان کاشمر</span>
            </h3>
            <p className="text-xs text-stone-500 mt-0.5">
              پروژه‌های دارای بازه زمانی مشخص و هدف‌گذاری مالی شفاف در دیار ترشیز
            </p>
          </div>
          <span className="text-xs text-stone-600 font-medium">۳ پویش فعال در جریان</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACTIVE_CAMPAIGNS.map((camp) => {
            const percent = Math.min(100, Math.round((camp.raisedAmount / camp.targetAmount) * 100));
            return (
              <div 
                key={camp.id} 
                className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="relative h-44 overflow-hidden bg-stone-100">
                  <img
                    src={camp.image}
                    alt={camp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 right-3 bg-stone-900/80 backdrop-blur-xs text-white text-[11px] px-2.5 py-1 rounded-md font-medium">
                    {camp.category}
                  </div>
                  {camp.urgency === 'high' && (
                    <div className="absolute top-3 left-3 bg-rose-600 text-white text-[10px] px-2 py-0.5 rounded-md font-bold animate-pulse">
                      فوری
                    </div>
                  )}
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-stone-900 leading-snug">{camp.title}</h4>
                    <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">{camp.shortDesc}</p>
                  </div>

                  {/* Progress Info */}
                  <div className="space-y-2 pt-2 border-t border-stone-100">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-stone-700 font-mono">{toPersianDigits(percent)}٪ تأمین شد</span>
                      <span className="text-stone-500">{toPersianDigits(camp.daysLeft)} روز باقیمانده</span>
                    </div>

                    <div className="w-full bg-stone-100 rounded-full h-2.5 overflow-hidden">
                      <div 
                        className="bg-emerald-600 h-2.5 rounded-full" 
                        style={{ width: `${percent}%` }}
                      ></div>
                    </div>

                    <div className="flex justify-between text-[11px] text-stone-500">
                      <span>جمع‌آوری شده: <strong className="font-mono text-stone-800">{toPersianDigits((camp.raisedAmount / 1000000).toLocaleString('fa-IR'))} م.ت</strong></span>
                      <span>{toPersianDigits(camp.donorsCount)} خیر کاشمری</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectIntentToDonate({
                      id: camp.id,
                      title: camp.title,
                      category: 'food',
                      description: camp.shortDesc,
                      allowCustomAmount: true,
                      minAmount: 50000,
                      popularAmounts: [100000, 300000, 500000, 1000000],
                      image: camp.image
                    }, 300000)}
                    className="w-full bg-stone-900 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>مشارکت در این پویش کاشمر</span>
                    <ChevronRight className="w-3.5 h-3.5 rotate-180" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. LIVE TRANSPARENCY DASHBOARD */}
      <section id="sec-transparency" className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 space-y-6 shadow-xs scroll-mt-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <h3 className="text-base sm:text-lg font-bold text-stone-900">
                دفتر شفافیت مالی و گزارش پاسخگویی عمومی شهرستان کاشمر
              </h3>
            </div>
            <p className="text-xs text-stone-500 mt-0.5">
              ترازنامه شفاف: هر ریال از نذورات خیرین دقیقاً در کدام روستای کاشمر مصرف شده است؟
            </p>
          </div>

          <button
            onClick={() => alert('صورت‌های مالی حسابرسی‌شده و ترازنامه سالانه قرارگاه مهر حیدری کاشمر')}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-stone-200 text-stone-700 hover:bg-stone-50 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-emerald-600" />
            <span>دانلود گزارش مالی رسمی کاشمر (PDF)</span>
          </button>
        </div>

        {/* 2 Columns: Financial Breakdown vs Kashmar Districts Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Breakdown Bars */}
          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-xs font-bold text-stone-800">تفکیک ریالی مصارف در ۱۲ ماه گذشته:</h4>

            <div className="space-y-3">
              {FINANCIAL_BREAKDOWN.map((item, idx) => (
                <div key={idx} className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/80 space-y-1.5">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-stone-800 flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                      {item.category}
                    </span>
                    <span className="font-mono font-bold text-stone-900">
                      {toPersianDigits(item.percentage)}٪ ({toPersianDigits(Math.round(item.amount / 1000000000))} میلیارد ت)
                    </span>
                  </div>
                  <div className="w-full bg-stone-200 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-2 rounded-full" 
                      style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                    ></div>
                  </div>
                  <p className="text-[11px] text-stone-500 leading-normal">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="bg-emerald-50 text-emerald-900 p-3.5 rounded-xl border border-emerald-200 text-xs flex items-center gap-2 font-medium">
              <Award className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>
                <strong>۹۵٪ کل وجوه</strong> مستقیماً صرف نیت خیر (خرید دام از دامداران کاشمر، آرد نانوایی‌ها و داروی بیماران) شده و تنها ۵٪ صرف امور لجستیک و نگهداری سامانه می‌گردد.
              </span>
            </div>
          </div>

          {/* Kashmar District Distribution */}
          <div className="lg:col-span-5 bg-stone-50 p-5 rounded-xl border border-stone-200 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-stone-800">نقشه توزیع گوشت و اقلام در شهرستان کاشمر:</h4>
              <span className="text-[11px] text-stone-500">مجموع: ۹,۵۳۰ بسته</span>
            </div>

            <div className="space-y-2.5 text-xs">
              {PROVINCE_DISTRIBUTION.map((prov, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-stone-700">
                    <span className="font-medium flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-stone-400" />
                      {prov.name}
                    </span>
                    <span className="font-mono font-bold text-stone-900">{prov.packages.toLocaleString('fa-IR')} بسته</span>
                  </div>
                  <div className="w-full bg-stone-200 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-emerald-600 h-1.5 rounded-full" 
                      style={{ width: `${prov.percent * 2}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-200 pt-3 text-[11px] text-stone-500 leading-relaxed">
              * کلیه بسته‌ها توسط جهادگران قرارگاه مهر حیدری کاشمر و با همکاری معتمدین محلی روستاها با حفظ حرمت توزیع می‌گردد.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
