import React from 'react';
import { 
  Search, 
  HeartHandshake,
  Heart,
  PhoneCall,
  ShieldCheck,
  LayoutDashboard,
  ClipboardCheck
} from 'lucide-react';

interface HeaderProps {
  onOpenTracker: () => void;
  onQuickDonate: () => void;
  onOpenAdmin: () => void;
  isAdminMode?: boolean;
  onOpenFieldPanel?: () => void;
  isFieldMode?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenTracker,
  onQuickDonate,
  onOpenAdmin,
  isAdminMode = false,
  onOpenFieldPanel,
  isFieldMode = false,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs">
      {/* Top Banner Notice */}
      <div className="bg-emerald-800 text-emerald-50 text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2 font-medium">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>سامانه رسمی نذورات و شفافیت میدانی «گروه جهادی مهر حیدری» — شهرستان کاشمر و دیار ترشیز</span>
          </div>
          <div className="flex items-center gap-4 text-emerald-200 text-[11px]">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
              <span>تحت نظارت شرعی و معتمدین محلی شهرستان کاشمر</span>
            </span>
            <span>·</span>
            <span className="flex items-center gap-1">
              <PhoneCall className="w-3.5 h-3.5 text-emerald-300" />
              <span>پشتیبانی قرارگاه: ۰۵۱-۵۵۲۲۰۰۰۰</span>
            </span>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-800 to-teal-700 flex items-center justify-center text-white shadow-md shadow-emerald-900/30 border border-emerald-600/30">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-black text-stone-900 tracking-tight">
                گروه جهادی مهر حیدری (کاشمر)
              </h1>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">
                شهرستان کاشمر
              </span>
            </div>
            <p className="text-xs text-stone-500 font-medium">
              پلتفرم نذر قربانی، عقیقه، سفره‌های اطعام متبرک و نان مهربانی در محلات و روستاهای دیار ترشیز
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
          {onOpenFieldPanel && (
            <button
              onClick={onOpenFieldPanel}
              className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl transition-all cursor-pointer ${
                isFieldMode 
                  ? 'bg-teal-700 text-white shadow-xs' 
                  : 'bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200'
              }`}
              title="پنل ثبت تحویل بسته و بازرسی وضعیت خانوارها در روستاها"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>{isFieldMode ? 'در حال پایش میدانی' : 'پنل میدانی جهادگران'}</span>
            </button>
          )}

          <button
            onClick={onOpenAdmin}
            className={`flex items-center gap-1.5 text-xs font-bold px-3 py-2 rounded-xl transition-all cursor-pointer ${
              isAdminMode 
                ? 'bg-amber-600 text-white shadow-xs' 
                : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>{isAdminMode ? 'در حال مدیریت' : 'پنل مدیریت قرارگاه'}</span>
          </button>

          <button
            onClick={onOpenTracker}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 hover:border-stone-400 transition-colors cursor-pointer"
          >
            <Search className="w-3.5 h-3.5 text-emerald-600" />
            <span>پیگیری نذر</span>
          </button>

          <button
            onClick={onQuickDonate}
            className="flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm transition-colors active:scale-95 cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 fill-white" />
            <span>ثبت نذر آنلاین</span>
          </button>
        </div>
      </div>
    </header>
  );
};
