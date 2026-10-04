import React, { useState } from 'react';
import { DonationIntent, Beneficiary, FieldDeliveryLog, DynamicPricingConfig } from './types';
import { DONATION_INTENTS } from './data/charityData';
import { INITIAL_BENEFICIARIES } from './data/beneficiariesData';
import { DEFAULT_PRICING_CONFIG, INITIAL_FIELD_LOGS } from './data/pricingConfig';
import { Header } from './components/Header';
import { LivePrototype } from './components/LivePrototype';
import { AdminPanel } from './components/AdminPanel';
import { FieldAgentPanel } from './components/FieldAgentPanel';
import { AdminLoginModal } from './components/AdminLoginModal';
import { SplashScreen } from './components/SplashScreen';
import { DonationModal } from './components/DonationModal';
import { TrackerModal } from './components/TrackerModal';
import { 
  HeartHandshake, 
  ShieldCheck, 
  CheckCircle2,
  Lock,
  Sparkles,
  ClipboardCheck
} from 'lucide-react';

export default function App() {
  // Splash Screen State (shown on first visit per session)
  const [showSplash, setShowSplash] = useState<boolean>(() => {
    try {
      return !sessionStorage.getItem('mehre_heydari_seen_splash');
    } catch {
      return true;
    }
  });

  // Central Shared Beneficiaries & Field Logs Database State
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(INITIAL_BENEFICIARIES);
  const [fieldLogs, setFieldLogs] = useState<FieldDeliveryLog[]>(INITIAL_FIELD_LOGS);

  // Central Dynamic Pricing Config State (Editable via Admin Panel)
  const [pricingConfig, setPricingConfig] = useState<DynamicPricingConfig>(DEFAULT_PRICING_CONFIG);

  // View Navigation States
  const [isAdminMode, setIsAdminMode] = useState<boolean>(false);
  const [isFieldMode, setIsFieldMode] = useState<boolean>(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  // Modal states for donations & tracker
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [modalIntent, setModalIntent] = useState<DonationIntent | null>(DONATION_INTENTS[0]);
  const [modalAmount, setModalAmount] = useState<number>(1500000);
  const [modalShares, setModalShares] = useState<number>(1);

  const [isTrackerModalOpen, setIsTrackerModalOpen] = useState(false);
  const [trackerCode, setTrackerCode] = useState<string>('MH-9842');

  const handleOpenDonation = (
    intent: DonationIntent = DONATION_INTENTS[0],
    amount: number = 1500000,
    shares: number = 1
  ) => {
    setModalIntent(intent);
    setModalAmount(amount);
    setModalShares(shares);
    setIsDonationModalOpen(true);
  };

  const handleOpenTracker = (code: string = 'MH-9842') => {
    setTrackerCode(code);
    setIsTrackerModalOpen(true);
  };

  // Admin trigger
  const handleTriggerAdmin = () => {
    setIsFieldMode(false);
    if (isAdminMode) {
      setIsAdminMode(false);
    } else if (isAdminAuthenticated) {
      setIsAdminMode(true);
    } else {
      setIsLoginModalOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsAdminAuthenticated(true);
    setIsLoginModalOpen(false);
    setIsFieldMode(false);
    setIsAdminMode(true);
  };

  const handleAdminLogout = () => {
    setIsAdminAuthenticated(false);
    setIsAdminMode(false);
  };

  // Field agent trigger
  const handleTriggerFieldPanel = () => {
    setIsAdminMode(false);
    setIsFieldMode(!isFieldMode);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add delivery log from field agent and update beneficiary record in real-time
  const handleAddDeliveryLog = (logData: Omit<FieldDeliveryLog, 'id' | 'timestamp'>) => {
    const nowTime = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' });
    const todayJalali = '۱۴۰۳/۱۱/۰۸';
    const timestamp = `${todayJalali} - ساعت ${nowTime}`;
    const newLog: FieldDeliveryLog = {
      ...logData,
      id: `log-${Date.now()}`,
      timestamp
    };

    // Append to logs
    setFieldLogs(prev => [newLog, ...prev]);

    // If it's a physical delivery (not just inspection), increment family received packages
    if (logData.serviceType !== 'inspection_only') {
      setBeneficiaries(prev => prev.map(b => {
        if (b.id === logData.beneficiaryId) {
          return {
            ...b,
            receivedPackagesCount: b.receivedPackagesCount + logData.quantity,
            lastReceivedDate: todayJalali
          };
        }
        return b;
      }));
    }
  };

  // Update beneficiary need level and inspection findings from field
  const handleUpdateBeneficiaryNeedLevel = (beneficiaryId: string, newLevel: Beneficiary['needLevel'], inspectionNote: string) => {
    setBeneficiaries(prev => prev.map(b => {
      if (b.id === beneficiaryId) {
        return {
          ...b,
          needLevel: newLevel,
          notes: `${b.notes ? b.notes + ' | ' : ''}${inspectionNote}`,
          isInspected: true
        };
      }
      return b;
    }));
  };

  const handleDismissSplash = () => {
    try {
      sessionStorage.setItem('mehre_heydari_seen_splash', 'true');
    } catch {}
    setShowSplash(false);
  };

  const scrollToSection = (sectionId: string) => {
    setIsAdminMode(false);
    setIsFieldMode(false);
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 80);
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* 1. First-time Splash Screen */}
      {showSplash && (
        <SplashScreen onDismiss={handleDismissSplash} />
      )}

      {/* 2. Sticky Header */}
      <Header
        onOpenTracker={() => handleOpenTracker('MH-9842')}
        onQuickDonate={() => handleOpenDonation(DONATION_INTENTS[0], 1500000, 1)}
        onOpenAdmin={handleTriggerAdmin}
        isAdminMode={isAdminMode}
        onOpenFieldPanel={handleTriggerFieldPanel}
        isFieldMode={isFieldMode}
      />

      {/* 3. Main Container (Public Platform OR Admin Panel OR Field Agent Panel) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6">
        {isAdminMode ? (
          <AdminPanel
            beneficiaries={beneficiaries}
            onUpdateBeneficiaries={setBeneficiaries}
            pricingConfig={pricingConfig}
            onUpdatePricingConfig={setPricingConfig}
            fieldLogs={fieldLogs}
            onBackToPublicSite={() => setIsAdminMode(false)}
            onOpenTrackerWithCode={(code) => handleOpenTracker(code)}
            onLogout={handleAdminLogout}
          />
        ) : isFieldMode ? (
          <FieldAgentPanel
            beneficiaries={beneficiaries}
            onAddDeliveryLog={handleAddDeliveryLog}
            onUpdateBeneficiaryNeedLevel={handleUpdateBeneficiaryNeedLevel}
            fieldLogs={fieldLogs}
            onBackToPublicSite={() => setIsFieldMode(false)}
          />
        ) : (
          <LivePrototype
            onSelectIntentToDonate={(intent, amount, shares) => handleOpenDonation(intent, amount, shares)}
            onOpenTrackerWithCode={(code) => handleOpenTracker(code)}
            pricingConfig={pricingConfig}
          />
        )}
      </main>

      {/* 4. Footer */}
      <footer className="bg-stone-900 text-stone-400 text-xs border-t border-stone-800 py-10 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Col 1 */}
            <div className="space-y-3 md:col-span-2">
              <div className="flex items-center gap-2 text-white font-bold text-sm">
                <HeartHandshake className="w-5 h-5 text-emerald-500" />
                <span>سامانه رسمی نذورات و خدمات «گروه جهادی مهر حیدری — شهرستان کاشمر»</span>
              </div>
              <p className="leading-relaxed text-stone-400 text-xs max-w-md">
                این بستر آنلاین، بازوی شفافیت و ارتباط مستقیم خیرین با قرارگاه‌های میدانی گروه جهادی مهر حیدری در محلات کم‌برخوردار و روستاهای شهرستان کاشمر و دیار ترشیز است.
              </p>
              <div className="flex items-center gap-2 text-stone-500 text-[11px]">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>تحت نظارت شرعی مراجع عظام تقلید و ثبت ستاد تخصصی تشکل‌های جهادی کاشمر</span>
              </div>
            </div>

            {/* Col 2 */}
            <div className="space-y-2">
              <h4 className="font-bold text-white text-xs">خدمات و طرح‌های نذر کاشمر</h4>
              <ul className="space-y-1.5 text-stone-400">
                <li>
                  <button onClick={() => scrollToSection('sec-qorbani')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                    • نذر قربانی مشارکتی و کامل در کاشمر
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('sec-sofreh')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                    • سفره‌های کریمانه و اطعام متبرک
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('sec-calculator')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                    • ماشین‌حساب شرعی وجوهات و کفارات
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('sec-tracker')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                    • پیگیری وضعیت نذر با کد پیامکی
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('sec-campaigns')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                    • پویش‌های ویژه شهرستان کاشمر
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection('sec-transparency')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                    • بیلان شفافیت مالی و نقشه مناطق کاشمر
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 3 */}
            <div className="space-y-2">
              <h4 className="font-bold text-white text-xs">ارکان فعالیت جهادی در کاشمر</h4>
              <ul className="space-y-1.5 text-stone-400">
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>شفافیت مالی ۹۵٪ هزینه‌کرد مستقیم</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>رهگیری زنده و ارسال مستندات تصویری ذبح</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>حفظ کرامت و حرمت انسانی ولی‌نعمتان</span>
                </li>

                <li className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={handleTriggerFieldPanel}
                    className="flex items-center gap-1.5 text-teal-400 hover:text-teal-300 font-bold transition-colors cursor-pointer text-right"
                  >
                    <ClipboardCheck className="w-3.5 h-3.5" />
                    <span>ورود جهادگران میدانی (ثبت تحویل در روستاها)</span>
                  </button>

                  <button
                    onClick={handleTriggerAdmin}
                    className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-bold transition-colors cursor-pointer text-right"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>ورود به پنل مدیریت قرارگاه و دیتابیس محرومین</span>
                  </button>

                  <button
                    onClick={() => setShowSplash(true)}
                    className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer text-right text-[11px]"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>مشاهده دوباره اسپلش معرفی سامانه</span>
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-stone-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-[11px]">
            <div>
              تمامی حقوق محفوظ است — گروه جهادی مهر حیدری (شهرستان کاشمر)
            </div>
            <div className="flex items-center gap-4">
              <span>سامانه رسمی نذورات آنلاین</span>
              <span>·</span>
              <span className="text-emerald-400">شهرستان کاشمر — دیار ترشیز</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Global Modals */}
      <AdminLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      <DonationModal
        isOpen={isDonationModalOpen}
        onClose={() => setIsDonationModalOpen(false)}
        intent={modalIntent}
        initialAmount={modalAmount}
        initialShares={modalShares}
        onTrackPledge={(code) => handleOpenTracker(code)}
      />

      <TrackerModal
        isOpen={isTrackerModalOpen}
        onClose={() => setIsTrackerModalOpen(false)}
        initialCode={trackerCode}
      />
    </div>
  );
}
