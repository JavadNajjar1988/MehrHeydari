import React, { useEffect, useState } from 'react';
import { 
  HeartHandshake, 
  ShieldCheck, 
  Sparkles, 
  MapPin, 
  ArrowLeft, 
  CheckCircle2, 
  Heart,
  Utensils
} from 'lucide-react';

interface SplashScreenProps {
  onDismiss: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onDismiss }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            onDismiss();
          }, 350);
          return 100;
        }
        return prev + 2.5;
      });
    }, 70);

    return () => clearInterval(interval);
  }, [onDismiss]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950 text-white p-4 overflow-hidden select-none animate-fadeIn">
      {/* Subtle Background Glows */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-emerald-700/20 rounded-full blur-3xl pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-lg w-full text-center space-y-7 z-10">
        {/* Sacred Bismillah */}
        <div className="space-y-1">
          <div className="text-amber-300 font-serif text-sm tracking-widest opacity-90 drop-shadow-md">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
          <div className="h-0.5 w-16 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent mx-auto"></div>
        </div>

        {/* Central Logo Emblem */}
        <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28">
          <div className="absolute inset-0 bg-emerald-600/30 rounded-3xl blur-xl animate-pulse"></div>
          <div className="relative w-full h-full rounded-3xl bg-gradient-to-tr from-emerald-800 via-teal-700 to-emerald-600 border border-emerald-400/40 flex items-center justify-center shadow-2xl shadow-emerald-950">
            <HeartHandshake className="w-12 h-12 sm:w-14 sm:h-14 text-white drop-shadow-lg" />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-amber-500 text-stone-950 p-1.5 rounded-xl border border-amber-300 shadow-md">
            <ShieldCheck className="w-4 h-4" />
          </div>
        </div>

        {/* Brand & County Identity */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-emerald-900/60 border border-emerald-500/40 text-emerald-300 text-xs px-3.5 py-1 rounded-full font-bold shadow-xs">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" />
            <span>شهرستان کاشمر — دیار ترشیز</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white drop-shadow-sm">
            قرارگاه جهادی مهر حیدری
          </h1>

          <p className="text-emerald-100/90 text-xs sm:text-sm font-medium leading-relaxed max-w-md mx-auto">
            یا علی مدد — پلتفرم رسمی نذورات، قربانی اول ماه، سفره‌های اطعام متبرک و نان مهربانی در روستاهای شهرستان کاشمر
          </p>
        </div>

        {/* 3 Core Highlights */}
        <div className="grid grid-cols-3 gap-2.5 text-right text-[11px] bg-stone-900/80 backdrop-blur-md p-3.5 rounded-2xl border border-stone-800/90 shadow-inner">
          <div className="space-y-1 p-2 rounded-xl bg-stone-950/40">
            <div className="text-emerald-400 font-bold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>ذبح در کاشمر</span>
            </div>
            <p className="text-stone-400 text-[10px] leading-tight">در کشتارگاه بهداشتی با نظارت شرعی</p>
          </div>

          <div className="space-y-1 p-2 rounded-xl bg-stone-950/40">
            <div className="text-amber-400 font-bold flex items-center gap-1">
              <Utensils className="w-3.5 h-3.5 shrink-0" />
              <span>اطعام و نان</span>
            </div>
            <p className="text-stone-400 text-[10px] leading-tight">تسویه نسیه نانوایی‌ها و غذای گرم</p>
          </div>

          <div className="space-y-1 p-2 rounded-xl bg-stone-950/40">
            <div className="text-emerald-400 font-bold flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>رهگیری پیامکی</span>
            </div>
            <p className="text-stone-400 text-[10px] leading-tight">گزارش لحظه‌ای ذبح و تحویل مستقیم</p>
          </div>
        </div>

        {/* Progress & Entry Bar */}
        <div className="space-y-3 pt-2">
          {/* Progress track */}
          <div className="w-full bg-stone-800 rounded-full h-1.5 overflow-hidden">
            <div
              className="bg-gradient-to-r from-emerald-500 to-teal-400 h-1.5 rounded-full transition-all duration-75 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <button
              onClick={onDismiss}
              className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-lg shadow-emerald-950 transition-all flex items-center justify-center gap-2 active:scale-95 cursor-pointer"
            >
              <span>ورود به سامانه نذورات کاشمر</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              onClick={onDismiss}
              className="text-[11px] text-stone-400 hover:text-stone-200 px-3 py-2 transition-colors cursor-pointer"
            >
              رد شدن (Skip)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
