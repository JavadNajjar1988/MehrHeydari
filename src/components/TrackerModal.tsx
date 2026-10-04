import React, { useState } from 'react';
import { SAMPLE_TRACKINGS } from '../data/charityData';
import { PledgeTracking } from '../types';
import { 
  X, 
  Search, 
  Clock, 
  MapPin, 
  Users, 
  ShieldCheck
} from 'lucide-react';

interface TrackerModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCode?: string;
}

export const TrackerModal: React.FC<TrackerModalProps> = ({
  isOpen,
  onClose,
  initialCode = 'MH-9842'
}) => {
  if (!isOpen) return null;

  const [inputCode, setInputCode] = useState(initialCode);
  const [activeTracking, setActiveTracking] = useState<PledgeTracking | null>(
    SAMPLE_TRACKINGS[initialCode] || SAMPLE_TRACKINGS['MH-9842']
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inputCode.trim().toUpperCase();
    if (SAMPLE_TRACKINGS[clean]) {
      setActiveTracking(SAMPLE_TRACKINGS[clean]);
    } else {
      const simulated: PledgeTracking = {
        trackingCode: clean,
        donorName: "خیر ارجمند گروه جهادی",
        intentTitle: "نذر مشارکتی ثبت‌شده در سامانه مهر حیدری",
        amount: 1500000,
        date: "امروز",
        currentStep: 3,
        steps: [
          {
            step: 1,
            title: "تایید پرداخت و ثبت نیت در دفتر شرعی مهر حیدری",
            date: "ساعت ۰۸:۳۰",
            description: "تراکنش بانکی تایید شد و نیت شما در نوبت اجرایی جهادگران قرار گرفت.",
            completed: true
          },
          {
            step: 2,
            title: "تخصیص دام و معاینه دامپزشک جهادی",
            date: "ساعت ۱۰:۱۵",
            description: "تاییدیه سلامت دامپزشکی صادر و دام شماره‌گذاری شد.",
            completed: true
          },
          {
            step: 3,
            title: "اجرای عمل شرعی (ذبح با ذکر نیت)",
            date: "در حال انجام",
            description: "هم‌اکنون تیم جهادی در حال انجام ذبح با قرائت نیت شما در کشتارگاه هستند.",
            completed: true
          },
          {
            step: 4,
            title: "بسته‌بندی بهداشتی ۲ کیلویی و بارگیری",
            date: "ساعت ۱۶:۰۰",
            description: "انتقال به سالن بسته‌بندی مکانیزه و بارگیری در خودروی یخچال‌دار جهت اعزام به کپرها.",
            completed: false
          },
          {
            step: 5,
            title: "تحویل مستقیم به خانوار نیازمند در کپرها",
            date: "فردا صبح",
            description: "تحویل بسته به مادران سرپرست خانوار در حاشیه شهر و مناطق مرزی.",
            completed: false
          }
        ],
        beneficiaryLocation: "شهرستان کاشمر - روستای فدافن و بخش مرکزی",
        beneficiaryFamilyCount: 8,
        customNote: "نذر سلامتی و دفع بلا به مدد مولا علی (ع)"
      };
      setActiveTracking(simulated);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-8 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-stone-900 text-white p-5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white">
              <Search className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base">سامانه شفافیت و رهگیری میدانی — گروه جهادی مهر حیدری کاشمر</h3>
              <p className="text-xs text-stone-400">
                مشاهده لحظه‌به‌لحظه فرآیند ذبح در کشتارگاه کاشمر، بسته‌بندی و تحویل در روستاهای شهرستان کاشمر
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 flex items-center justify-center text-stone-300 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search Bar + Quick Code Pills */}
        <div className="p-4 bg-stone-50 border-b border-stone-200 shrink-0 space-y-2.5">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <input
                type="text"
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="کد رهگیری خود را وارد کنید (مثال: MH-9842 یا MH-7714)..."
                className="w-full pl-3 pr-9 py-2.5 bg-white border border-stone-300 rounded-xl text-xs font-mono focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-hidden"
              />
              <Search className="w-4 h-4 absolute right-3 top-3 text-stone-400" />
            </div>
            <button
              type="submit"
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold transition-colors"
            >
              استعلام وضعیت
            </button>
          </form>

          {/* Quick Preset Buttons */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-stone-500 text-[11px]">نمونه‌های آماده تست:</span>
            <button
              type="button"
              onClick={() => {
                setInputCode('MH-9842');
                setActiveTracking(SAMPLE_TRACKINGS['MH-9842']);
              }}
              className="px-2.5 py-1 bg-white hover:bg-stone-100 border border-stone-200 rounded-md font-mono text-[11px] text-stone-700 font-semibold"
            >
              MH-9842 (قربانی اول ماه)
            </button>
            <button
              type="button"
              onClick={() => {
                setInputCode('MH-7714');
                setActiveTracking(SAMPLE_TRACKINGS['MH-7714']);
              }}
              className="px-2.5 py-1 bg-white hover:bg-stone-100 border border-stone-200 rounded-md font-mono text-[11px] text-stone-700 font-semibold"
            >
              MH-7714 (عقیقه فرزند)
            </button>
            <button
              type="button"
              onClick={() => {
                setInputCode('MH-3105');
                setActiveTracking(SAMPLE_TRACKINGS['MH-3105']);
              }}
              className="px-2.5 py-1 bg-white hover:bg-stone-100 border border-stone-200 rounded-md font-mono text-[11px] text-stone-700 font-semibold"
            >
              MH-3105 (آبرسانی سقای حیدر)
            </button>
          </div>
        </div>

        {/* Content Body */}
        {activeTracking && (
          <div className="p-5 sm:p-6 overflow-y-auto space-y-6">
            {/* Summary Banner */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold font-mono text-emerald-800 bg-emerald-200/70 px-2 py-0.5 rounded">
                    کد: {activeTracking.trackingCode}
                  </span>
                  <span className="text-xs text-stone-600">به نام: <strong>{activeTracking.donorName}</strong></span>
                </div>
                <h4 className="text-sm font-bold text-stone-900">{activeTracking.intentTitle}</h4>
                {activeTracking.customNote && (
                  <p className="text-xs text-stone-600 italic">«{activeTracking.customNote}»</p>
                )}
              </div>

              <div className="text-left sm:text-right shrink-0">
                <div className="text-[11px] text-stone-500">مبلغ ثبت شده:</div>
                <div className="text-base font-bold font-mono text-emerald-800">
                  {activeTracking.amount.toLocaleString('fa-IR')} تومان
                </div>
              </div>
            </div>

            {/* Beneficiary Meta Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 flex items-center gap-3">
                <MapPin className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="text-stone-500 block text-[11px]">موقعیت جغرافیایی توزیع:</span>
                  <strong className="text-stone-800">{activeTracking.beneficiaryLocation}</strong>
                </div>
              </div>

              <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 flex items-center gap-3">
                <Users className="w-5 h-5 text-sky-600 shrink-0" />
                <div>
                  <span className="text-stone-500 block text-[11px]">تعداد خانوار بهره‌مند:</span>
                  <strong className="text-stone-800">{activeTracking.beneficiaryFamilyCount} خانوار نیازمند و آبرومند</strong>
                </div>
              </div>
            </div>

            {/* Vertical Stepper Timeline */}
            <div className="space-y-3">
              <h5 className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-emerald-600" />
                <span>گزارش مرحله‌به‌مرحله اجرای نذر:</span>
              </h5>

              <div className="relative border-r-2 border-stone-200 mr-3 pr-5 space-y-6">
                {activeTracking.steps.map((st) => (
                  <div key={st.step} className="relative group">
                    <div
                      className={`absolute -right-[27px] top-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                        st.completed
                          ? 'bg-emerald-600 text-white ring-4 ring-emerald-100'
                          : 'bg-stone-200 text-stone-500'
                      }`}
                    >
                      {st.completed ? '✓' : st.step}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-bold ${st.completed ? 'text-stone-900' : 'text-stone-500'}`}>
                          مرحله {st.step}: {st.title}
                        </span>
                        <span className="text-[11px] text-stone-400 font-mono">{st.date}</span>
                      </div>
                      <p className="text-xs text-stone-600 leading-relaxed bg-stone-50 p-2.5 rounded-lg border border-stone-100">
                        {st.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust badge */}
            <div className="bg-stone-100 p-3.5 rounded-xl text-xs text-stone-600 flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>
                کلیه مراحل میدانی این فرآیند توسط جهادگران قرارگاه مهر حیدری، با حضور ناظر شرعی و دامپزشک رسمی شهرستان کاشمر مستندسازی و اجرا شده است.
              </span>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="p-4 bg-stone-50 border-t border-stone-200 flex justify-end shrink-0">
          <button
            onClick={onClose}
            className="text-xs font-semibold px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-800 rounded-lg transition-colors"
          >
            بستن سامانه رهگیری
          </button>
        </div>
      </div>
    </div>
  );
};
