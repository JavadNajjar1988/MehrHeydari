import React from 'react';
import { 
  TrendingUp, 
  Sparkles
} from 'lucide-react';

interface GrowthStrategyProps {
  onSwitchToPrototype: () => void;
}

export const GrowthStrategy: React.FC<GrowthStrategyProps> = ({ onSwitchToPrototype }) => {
  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-stone-900 text-white rounded-2xl p-6 sm:p-8 border border-stone-800 space-y-4">
        <div className="flex items-center gap-2 text-amber-400 text-xs font-semibold">
          <TrendingUp className="w-4 h-4" />
          <span>استراتژی رشد و جذب سرمایه برای خیریه‌های نوپا</span>
        </div>

        <h2 className="text-2xl font-bold">
          چگونه بدون آنتن تلویزیون «سمت خدا»، اعتماد خیرین را جلب و سالانه میلیاردها تومان نذر جذب کنیم؟
        </h2>

        <p className="text-stone-300 text-xs sm:text-sm max-w-3xl leading-relaxed">
          سایت <strong>khadije.ir</strong> بخش عمده موفقیت خود را مدیون پخش زنده شبکه ۳ سیماست. اما یک خیریه مستقل و مدرن با بهره‌گیری از ۴ اهرم کلیدی زیر می‌تواند نرخ بازگشت خیرین را حتی تا ۳ برابر بیشتر از سایت‌های سنتی افزایش دهد.
        </p>
      </div>

      {/* 4 Growth Levers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Lever 1 */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-3.5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold text-sm shrink-0">
              ۱
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">اهرم اول: شفافیت رادیکال و ردیابی بلادرنگ</h3>
              <span className="text-[11px] text-emerald-700 font-semibold">جایگزین تاییدیه چهره‌های تلویزیونی</span>
            </div>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed">
            کاربری که برای اولین بار وارد سایت شما می‌شود، شما را نمی‌شناسد. اگر او بتواند با ثبت کد رهگیری، مرحله‌به‌مرحله ذبح، بسته‌بندی و حتی ویدیوی ۱۰ ثانیه‌ای قرائت نیت خود را در صفحه اختصاصی ببیند، بی‌درنگ تبدیل به یک سفیر وفادار برای خیریه شما می‌شود.
          </p>

          <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200 text-xs text-emerald-900">
            <strong>نتیجه آماری:</strong> خیریه‌هایی که سامانه رهگیری زنده دارند، بیش از ۵۴٪ نرخ پرداخت مجدد (Donor Retention) دارند.
          </div>
        </div>

        {/* Lever 2 */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-3.5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center font-bold text-sm shrink-0">
              ۲
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">اهرم دوم: مدل «اشتراک مهربانی» (Recurring Giving)</h3>
              <span className="text-[11px] text-sky-700 font-semibold">تأمین مالی پایدار ماهانه</span>
            </div>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed">
            به جای تلاش برای دریافت یک‌باره مبالغ سنگین، امکانی فراهم کنید که خیرین اشتراک ماهیانه ثبت کنند (مثلاً ماهانه ۵۰ هزار تومان برای نذر نان یا نذر قربانی). این کار از طریق یادآوری‌های پیامکی هوشمند یا سامانه‌های Direct Debit صورت می‌گیرد.
          </p>

          <div className="bg-sky-50 p-3 rounded-lg border border-sky-200 text-xs text-sky-900">
            <strong>مزیت اقتصادی:</strong> درآمد پایدار خیریه را مستقل از مناسبت‌های سالانه تضمین می‌کند.
          </div>
        </div>

        {/* Lever 3 */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-3.5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-sm shrink-0">
              ۳
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">اهرم سوم: سئو بر پایه کلمات پرنیت نذورات</h3>
              <span className="text-[11px] text-amber-700 font-semibold">ترافیک ارگانیک و هدفمند از گوگل</span>
            </div>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed">
            ماهانه بیش از ۲۵۰,۰۰۰ جستجو در گوگل برای کلمات کلیدی نظیر «عقیقه نیابتی»، «محاسبه کفاره روزه»، «نذر گوشت اول ماه»، و «رد مظالم به کی میرسه» انجام می‌شود. با ایجاد لندینگ‌پیج‌های تخصصی سئو شده برای هر یک از این موضوعات، صدها خیر هدفمند جذب کنید.
          </p>

          <div className="bg-amber-50 p-3 rounded-lg border border-amber-200 text-xs text-amber-900">
            <strong>فرصت بزرگ:</strong> سایت خدیجه روی سئوی این کلمات سرمایه‌گذاری نکرده و یک فضای خالی طلایی در گوگل وجود دارد.
          </div>
        </div>

        {/* Lever 4 */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-3.5 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center font-bold text-sm shrink-0">
              ۴
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">اهرم چهارم: صفحات یادبود اموات و کارت‌های تبریک معنوی</h3>
              <span className="text-[11px] text-purple-700 font-semibold">انگیزش عاطفی و انتشار ویروسی</span>
            </div>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed">
            امکانی فراهم کنید که هر فرد بتواند به جای خرید تاج‌گل یا بنرهای ترحیم گران‌قیمت، نذر قربانی یا نان به نام متوفی ثبت کند. سیستم به صورت خودکار یک پوستر دیجیتال شیک همراه با کد QR تولید کرده و به شماره بازماندگان پیامک می‌کند.
          </p>

          <div className="bg-purple-50 p-3 rounded-lg border border-purple-200 text-xs text-purple-900">
            <strong>اثربخشی ویروسی:</strong> خانواده‌ها پوستر را در استوری اینستاگرام و گروه‌های خانوادگی بازنشر می‌کنند و دهها خیر جدید وارد سایت می‌شوند.
          </div>
        </div>
      </div>

      {/* Comparison Action Card */}
      <div className="bg-stone-50 rounded-2xl p-6 sm:p-8 border border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center sm:text-right">
          <h4 className="text-base font-bold text-stone-900">آماده‌اید تجربه کاربری جدید را امتحان کنید؟</h4>
          <p className="text-xs text-stone-600">
            تمام این تکنیک‌ها در بخش پروتوتایپ زنده پیاده‌سازی و قابل تست با درگاه تستی هستند.
          </p>
        </div>

        <button
          onClick={onSwitchToPrototype}
          className="flex items-center gap-2 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs py-3 px-6 rounded-xl transition-colors shadow-md shrink-0"
        >
          <Sparkles className="w-4 h-4" />
          <span>ورود به پروتوتایپ زنده خیریه</span>
        </button>
      </div>
    </div>
  );
};
