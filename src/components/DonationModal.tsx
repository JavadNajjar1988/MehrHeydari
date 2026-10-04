import React, { useState } from 'react';
import { DonationIntent } from '../types';
import { 
  X, 
  ShieldCheck, 
  CreditCard, 
  CheckCircle2, 
  Smartphone, 
  User, 
  Copy, 
  Check, 
  ArrowRight,
  HeartHandshake
} from 'lucide-react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
  intent: DonationIntent | null;
  initialAmount?: number;
  initialShares?: number;
  onTrackPledge: (trackingCode: string) => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({
  isOpen,
  onClose,
  intent,
  initialAmount = 1500000,
  initialShares = 1,
  onTrackPledge
}) => {
  if (!isOpen || !intent) return null;

  const [step, setStep] = useState<'form' | 'gateway' | 'success'>('form');
  const [shares, setShares] = useState<number>(initialShares);
  const [amount, setAmount] = useState<number>(
    intent.unitPrice ? intent.unitPrice * initialShares : initialAmount
  );
  const [donorName, setDonorName] = useState<string>('');
  const [donorMobile, setDonorMobile] = useState<string>('');
  const [intentionText, setIntentionText] = useState<string>('سلامتی و فرج امام زمان (عج) و دفع بلا');
  const [childName, setChildName] = useState<string>('');
  const [fatherName, setFatherName] = useState<string>('');
  const [selectedBank, setSelectedBank] = useState<string>('sadad');
  const [trackingCode, setTrackingCode] = useState<string>('');
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const handleSharesChange = (newShares: number) => {
    if (newShares < 1) return;
    setShares(newShares);
    if (intent.unitPrice) {
      setAmount(newShares * intent.unitPrice);
    }
  };

  const handleProceedToGateway = (e: React.FormEvent) => {
    e.preventDefault();
    if (!donorMobile || donorMobile.length < 10) {
      alert('لطفاً شماره همراه معتبر جهت دریافت پیامک رهگیری وارد فرمایید.');
      return;
    }
    const generated = 'MH-' + Math.floor(1000 + Math.random() * 9000);
    setTrackingCode(generated);
    setStep('gateway');
  };

  const handleSimulatePayment = () => {
    setTimeout(() => {
      setStep('success');
    }, 700);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(trackingCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        {/* Header */}
        <div className="bg-emerald-800 text-white p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-700 flex items-center justify-center text-emerald-200">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base leading-tight">
                {step === 'form' && 'تکمیل نذر و مشخصات خیر'}
                {step === 'gateway' && 'درگاه امن پرداخت شاپرک'}
                {step === 'success' && 'رسید نذر و تاییدیه ثبت سامانه'}
              </h3>
              <p className="text-[11px] text-emerald-200">
                {intent.title}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-emerald-900/50 hover:bg-emerald-900 flex items-center justify-center text-emerald-200 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* STEP 1: FORM */}
        {step === 'form' && (
          <form onSubmit={handleProceedToGateway} className="p-5 sm:p-6 space-y-4">
            <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-stone-700">مبلغ نذر انتخابی:</span>
                <span className="text-base font-bold font-mono text-emerald-700">
                  {amount.toLocaleString('fa-IR')} تومان
                </span>
              </div>

              {intent.unitPrice && (
                <div className="flex items-center justify-between border-t border-stone-200/80 pt-2.5">
                  <span className="text-xs text-stone-600">تعداد سهم (هر سهم {intent.unitPrice.toLocaleString('fa-IR')} ت):</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleSharesChange(shares - 1)}
                      className="w-7 h-7 rounded bg-white border border-stone-300 font-bold text-stone-700 hover:bg-stone-100 flex items-center justify-center text-sm"
                    >
                      -
                    </button>
                    <span className="w-8 text-center font-bold text-sm">{shares}</span>
                    <button
                      type="button"
                      onClick={() => handleSharesChange(shares + 1)}
                      className="w-7 h-7 rounded bg-white border border-stone-300 font-bold text-stone-700 hover:bg-stone-100 flex items-center justify-center text-sm"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Aqiqah Special Fields */}
            {intent.category === 'aqiqah' && (
              <div className="bg-amber-50 p-3.5 rounded-xl border border-amber-200 space-y-2 text-xs">
                <div className="font-bold text-amber-900">مشخصات شرعی جهت قرائت دعای عقیقه:</div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] text-amber-800 mb-1">نام فرزند (دختر/پسر):</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: امیرعلی"
                      value={childName}
                      onChange={(e) => setChildName(e.target.value)}
                      className="w-full bg-white border border-amber-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 focus:outline-emerald-600"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] text-amber-800 mb-1">نام پدر فرزند:</label>
                    <input
                      type="text"
                      required
                      placeholder="مثال: مرتضی"
                      value={fatherName}
                      onChange={(e) => setFatherName(e.target.value)}
                      className="w-full bg-white border border-amber-300 rounded-lg px-2.5 py-1.5 text-xs text-stone-800 focus:outline-emerald-600"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Donor Information */}
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  نام و نام خانوادگی خیر (یا به نام درگذشتگان):
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute right-3 top-2.5 text-stone-400" />
                  <input
                    type="text"
                    placeholder="اختیاری - در صورت تمایل به ثبت نذر به نام خود"
                    value={donorName}
                    onChange={(e) => setDonorName(e.target.value)}
                    className="w-full pr-9 pl-3 py-2 border border-stone-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  شماره تلفن همراه <span className="text-rose-500">*</span> (جهت ارسال پیامک و کد رهگیری):
                </label>
                <div className="relative">
                  <Smartphone className="w-4 h-4 absolute right-3 top-2.5 text-stone-400" />
                  <input
                    type="tel"
                    required
                    dir="ltr"
                    placeholder="0912..."
                    value={donorMobile}
                    onChange={(e) => setDonorMobile(e.target.value)}
                    className="w-full pr-9 pl-3 py-2 border border-stone-300 rounded-lg text-xs font-mono focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-hidden text-left"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-stone-700 mb-1">
                  نیت و دعای خاص (در زمان ذبح یا تحویل قرائت می‌شود):
                </label>
                <textarea
                  rows={2}
                  value={intentionText}
                  onChange={(e) => setIntentionText(e.target.value)}
                  className="w-full p-2.5 border border-stone-300 rounded-lg text-xs focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-hidden resize-none"
                />
              </div>
            </div>

            {/* Gateway Selection */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1.5">انتخاب درگاه پرداخت الکترونیک:</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'sadad', name: 'سداد (بانک ملی)', logo: '🏛️' },
                  { id: 'mellat', name: 'به‌پرداخت ملت', logo: '💳' },
                  { id: 'saman', name: 'سپ (سامان)', logo: '🛡️' },
                ].map(bank => (
                  <button
                    key={bank.id}
                    type="button"
                    onClick={() => setSelectedBank(bank.id)}
                    className={`p-2 rounded-lg border text-center text-[11px] transition-all ${
                      selectedBank === bank.id
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-900 font-bold'
                        : 'border-stone-200 hover:bg-stone-50 text-stone-600'
                    }`}
                  >
                    <span className="text-base block mb-0.5">{bank.logo}</span>
                    <span>{bank.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Security Guarantee */}
            <div className="flex items-center gap-2 text-[11px] text-stone-500 bg-stone-50 p-2.5 rounded-lg border border-stone-200">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>کلیه تراکنش‌ها از بستر شبکه رسمی شاپرک بانک مرکزی و با نظارت شرعی انجام می‌پذیرد.</span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <CreditCard className="w-4 h-4" />
              <span>پرداخت امن مبلغ {amount.toLocaleString('fa-IR')} تومان</span>
            </button>
          </form>
        )}

        {/* STEP 2: GATEWAY SIMULATION */}
        {step === 'gateway' && (
          <div className="p-6 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center animate-bounce">
              <CreditCard className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <div className="inline-block bg-stone-100 text-stone-600 text-xs px-2.5 py-1 rounded-md font-mono">
                شبکه الکترونیکی پرداخت کارت (شاپرک)
              </div>
              <h4 className="text-base font-bold text-stone-900">
                درگاه بانک {selectedBank === 'sadad' ? 'ملی (سداد)' : selectedBank === 'mellat' ? 'ملت' : 'سامان'}
              </h4>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                شبیه‌سازی ارتباط با درگاه پرداخت شاپرک به مبلغ{' '}
                <strong className="text-stone-900 font-mono">{amount.toLocaleString('fa-IR')} تومان</strong>
              </p>
            </div>

            <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 text-xs text-right space-y-2">
              <div className="flex justify-between text-stone-600">
                <span>پذیرنده رسمی:</span>
                <span className="font-bold text-stone-900">گروه جهادی مهر حیدری (شهرستان کاشمر)</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>نیت تراکنش:</span>
                <span className="font-semibold text-stone-900">{intent.title}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>شماره پیگیری موقت:</span>
                <span className="font-mono text-emerald-700 font-bold">{trackingCode}</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleSimulatePayment}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition-colors"
              >
                تایید تراکنش و پرداخت تستی (Success)
              </button>
              <button
                type="button"
                onClick={() => setStep('form')}
                className="text-xs text-stone-500 hover:text-stone-800 py-1"
              >
                انصراف و بازگشت به فرم نذر
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: SUCCESS & RECEIPT */}
        {step === 'success' && (
          <div className="p-6 space-y-5 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-9 h-9 text-emerald-600" />
            </div>

            <div className="space-y-1">
              <h4 className="text-lg font-bold text-emerald-800">
                نذر شما با موفقیت در سامانه ثبت شد
              </h4>
              <p className="text-xs text-stone-600">
                تقبل‌الله، پیامک تایید و گزارش مراحل اجرای نذر برای شما ارسال خواهد شد.
              </p>
            </div>

            <div className="bg-stone-50 border-2 border-dashed border-stone-300 rounded-xl p-4 text-xs text-right space-y-3 relative">
              <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                <span className="font-bold text-stone-800">قبض رسمی نذر — گروه جهادی مهر حیدری (شهرستان کاشمر)</span>
                <span className="text-[10px] text-stone-500 font-mono">۱۴۰۳/۱۱/۰۷</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-stone-600">
                <div>
                  <span className="text-stone-400 block text-[10px]">کد اختصاصی رهگیری:</span>
                  <div className="flex items-center gap-1 font-mono font-bold text-emerald-700 text-sm">
                    <span>{trackingCode}</span>
                    <button onClick={handleCopyCode} className="text-stone-400 hover:text-stone-600">
                      {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-stone-400 block text-[10px]">مبلغ پرداختی:</span>
                  <span className="font-bold text-stone-900 font-mono">{amount.toLocaleString('fa-IR')} ت</span>
                </div>

                <div>
                  <span className="text-stone-400 block text-[10px]">نیت و عنوان:</span>
                  <span className="font-medium text-stone-800">{intent.title}</span>
                </div>

                <div>
                  <span className="text-stone-400 block text-[10px]">شماره همراه:</span>
                  <span className="font-mono text-stone-800">{donorMobile || '۰۹۱۲۰۰۰۰۰۰۰'}</span>
                </div>
              </div>

              {/* Simulated SMS */}
              <div className="bg-white p-3 rounded-lg border border-stone-200 text-right space-y-1">
                <div className="flex items-center gap-1.5 text-[10px] text-stone-500 font-medium">
                  <Smartphone className="w-3 h-3 text-emerald-600" />
                  <span>پیامک ارسالی به تلفن شما (شبیه‌سازی شده):</span>
                </div>
                <div className="text-[11px] text-stone-700 leading-relaxed font-mono bg-stone-50 p-2 rounded border border-stone-100">
                  خیر گرامی، نذر شما در سامانه «گروه جهادی مهر حیدری کاشمر» به مبلغ {amount.toLocaleString('fa-IR')} تومان ثبت شد.
                  کد رهگیری زنده: {trackingCode}
                  مشاهده فیلم ذبح در کشتارگاه و توزیع در روستاهای کاشمر: mehre-heydari.ir/track/{trackingCode}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onTrackPledge(trackingCode);
                }}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>مشاهده زنده خط سیر این نذر</span>
                <ArrowRight className="w-4 h-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs py-2.5 px-4 rounded-xl transition-colors"
              >
                بستن پنجره
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
