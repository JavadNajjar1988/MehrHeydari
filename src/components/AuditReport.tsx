import React, { useState } from 'react';
import { 
  KHADIJE_OVERVIEW, 
  AUDIT_SECTIONS, 
  RADAR_COMPARISON 
} from '../data/auditData';
import { 
  Building2, 
  Tv, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  ArrowLeft, 
  Lightbulb, 
  Sparkles,
  Award,
  Layers,
  Copy,
  Check
} from 'lucide-react';

interface AuditReportProps {
  onSwitchToPrototype: () => void;
  onOpenTracker: () => void;
}

export const AuditReport: React.FC<AuditReportProps> = ({ 
  onSwitchToPrototype,
  onOpenTracker 
}) => {
  const [selectedSection, setSelectedSection] = useState<string>('ui-ux');
  const [copiedSummary, setCopiedSummary] = useState(false);

  const activeAudit = AUDIT_SECTIONS.find(s => s.id === selectedSection) || AUDIT_SECTIONS[0];

  const handleCopySummary = () => {
    const text = `گزارش تحلیلی سایت khadije.ir:
سازمان: ${KHADIJE_OVERVIEW.organization}
حامی رسانه‌ای: ${KHADIJE_OVERVIEW.mediaSponsor}
امتیاز کل: ۷۱ از ۱۰۰ (سطح B)
بزرگ‌ترین نقاط قوت: اعتبار رسانه ملی، سادگی پیوندهای کوتاه عددی (/1)، تنوع نذورات و قربانی مشارکتی.
بزرگ‌ترین کاستی‌ها: رابط کاربری شلوغ و سنتی، نبود پنل کاربری خیرین، عدم پیگیری زنده وضعیت نذر، فقدان گزارش شفافیت ریالی تفکیک‌شده.`;
    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2500);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Hero Overview Banner */}
      <div className="bg-gradient-to-br from-stone-900 via-stone-800 to-emerald-950 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-stone-800">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs px-2.5 py-1 rounded-md font-medium">
                ممیزی و گزارش کالبدشکافی فنی
              </span>
              <span className="text-stone-400 text-xs">·</span>
              <span className="text-stone-300 text-xs flex items-center gap-1">
                بررسی دامنه: <strong className="text-white font-mono">khadije.ir</strong>
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              تحلیل موشکافانه وب‌سایت موسسه حضرت خدیجه (س)
            </h2>

            <p className="text-stone-300 text-sm leading-relaxed">
              وب‌سایت <span className="text-emerald-300 font-semibold">khadije.ir</span> به عنوان بازوی آنلاین یکی از بزرگ‌ترین جریان‌های نذر قربانی کشور (پشتیبانی‌شده توسط برنامه تلویزیونی <strong>سمت خدا</strong>)، نمونه‌ای بی‌نظیر از قدرت تریبون رسانه‌ای و اعتماد سنتی است. با این حال، از منظر مهندسی نرم‌افزار، تجربه کاربری مدرن، شفافیت مالی و سیستم‌های CRM خیرین دارای ضعف‌های ساختاری جدی است که در طراحی سایت خیریه جدیدتان باید آن‌ها را پوشش دهید.
            </p>

            {/* Quick Badges */}
            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
              <div className="flex items-center gap-1.5 bg-stone-800/80 px-3 py-1.5 rounded-lg border border-stone-700">
                <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-stone-300">ثبت: {KHADIJE_OVERVIEW.registrationNumber}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-stone-800/80 px-3 py-1.5 rounded-lg border border-stone-700">
                <Tv className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-stone-300">{KHADIJE_OVERVIEW.mediaSponsor}</span>
              </div>
              <div className="flex items-center gap-1.5 bg-stone-800/80 px-3 py-1.5 rounded-lg border border-stone-700">
                <Award className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-stone-300">امتیاز ارزیابی فنی: <strong>۷۱ / ۱۰۰</strong></span>
              </div>
            </div>
          </div>

          {/* Action Card */}
          <div className="bg-stone-800/90 border border-stone-700 rounded-xl p-5 w-full lg:w-80 shrink-0 text-center space-y-4">
            <div className="space-y-1">
              <div className="text-xs text-stone-400">جمع‌بندی امتیاز کیفی</div>
              <div className="text-3xl font-black text-emerald-400 tracking-tight">Grade B</div>
              <div className="text-xs text-stone-400">اعتماد عالی | UX و فنی متوسط</div>
            </div>

            <div className="border-t border-stone-700/80 pt-3 space-y-2">
              <button
                onClick={onSwitchToPrototype}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs py-2.5 px-4 rounded-lg transition-colors shadow-md shadow-emerald-900/30"
              >
                <Sparkles className="w-4 h-4" />
                <span>مشاهده پروتوتایپ اصلاح‌شده</span>
              </button>
              <button
                onClick={handleCopySummary}
                className="w-full flex items-center justify-center gap-2 bg-stone-700 hover:bg-stone-600 text-stone-200 text-xs py-2 px-3 rounded-lg transition-colors"
              >
                {copiedSummary ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedSummary ? 'گزارش کپی شد' : 'کپی خلاصه گزارش برای هیئت مدیره'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Radar / Dimensions Bar Comparison */}
      <div className="bg-white rounded-xl p-6 border border-stone-200 shadow-xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-base font-bold text-stone-900">
              ارزیابی مقایسه‌ای: سایت فعلی خدیجه در برابر استانداردهای خیریه مدرن
            </h3>
            <p className="text-xs text-stone-500">
              امتیازدهی در ۶ محور اساسی فرآیند جذب، تبدیل و وفادارسازی خیرین
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5 text-stone-600">
              <span className="w-3 h-3 rounded bg-amber-500 inline-block"></span>
              سایت khadije.ir (سنتی)
            </span>
            <span className="flex items-center gap-1.5 text-stone-600">
              <span className="w-3 h-3 rounded bg-emerald-600 inline-block"></span>
              سامانه گروه جهادی مهر حیدری (نوین)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {RADAR_COMPARISON.map((item, idx) => {
            const diff = item.modern - item.khadije;
            return (
              <div key={idx} className="bg-stone-50 p-4 rounded-xl border border-stone-200/80 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-stone-800">{item.subject}</span>
                  <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    +{diff}٪ بهبود
                  </span>
                </div>

                <div className="space-y-1.5">
                  <div className="space-y-0.5">
                    <div className="flex justify-between text-[11px] text-stone-500">
                      <span>خدیجه فعلی:</span>
                      <span className="font-mono font-bold text-amber-700">{item.khadije}٪</span>
                    </div>
                    <div className="w-full bg-stone-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-amber-500 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${item.khadije}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex justify-between text-[11px] text-stone-500">
                      <span>استاندارد مدرن:</span>
                      <span className="font-mono font-bold text-emerald-700">{item.modern}٪</span>
                    </div>
                    <div className="w-full bg-stone-200 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-emerald-600 h-2 rounded-full transition-all duration-500" 
                        style={{ width: `${item.modern}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Deep-Dive 6 Sections Navigation */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
            <Layers className="w-5 h-5 text-emerald-700" />
            <span>بررسی عمیق ۶ رکن اصلی وب‌سایت khadije.ir</span>
          </h3>
          <span className="text-xs text-stone-500">برای مشاهده جزئیات روی هر بخش کلیک کنید</span>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {AUDIT_SECTIONS.map((sec) => {
            const isSelected = selectedSection === sec.id;
            return (
              <button
                key={sec.id}
                onClick={() => setSelectedSection(sec.id)}
                className={`p-3 rounded-xl text-right transition-all border ${
                  isSelected
                    ? 'bg-emerald-700 text-white border-emerald-800 shadow-md shadow-emerald-700/20'
                    : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200'
                }`}
              >
                <div className="text-[11px] font-medium opacity-80">{sec.badge}</div>
                <div className="text-xs font-bold mt-1 line-clamp-1">{sec.title.split('. ')[1]}</div>
                <div className="mt-2 flex items-center justify-between text-[11px]">
                  <span className={`font-mono font-bold ${isSelected ? 'text-emerald-200' : 'text-stone-500'}`}>
                    {sec.score}/۱۰۰
                  </span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded font-bold ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-stone-100 text-stone-600'
                  }`}>
                    {sec.grade}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Section Detail Card */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-stone-100 pb-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                  {activeAudit.badge}
                </span>
                <span className="text-xs text-stone-400">·</span>
                <span className="text-xs font-bold text-stone-500">امتیاز: {activeAudit.score} از ۱۰۰</span>
              </div>
              <h4 className="text-xl font-bold text-stone-900 mt-1">{activeAudit.title}</h4>
              <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">{activeAudit.summary}</p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <div className="text-center px-4 py-2 bg-stone-50 rounded-xl border border-stone-200">
                <div className="text-[10px] text-stone-500">سطح عملکردی</div>
                <div className="text-xl font-black text-stone-800">{activeAudit.grade}</div>
              </div>
            </div>
          </div>

          {/* 2-Column Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-amber-50/60 rounded-xl p-5 border border-amber-200/70 space-y-3">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>وضعیت فعلی در سایت khadije.ir</span>
              </div>
              <ul className="space-y-2.5 text-xs text-amber-950">
                {activeAudit.khadijeReality.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-50/60 rounded-xl p-5 border border-emerald-200/70 space-y-3">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>استاندارد پیاده‌سازی شده در گروه جهادی مهر حیدری</span>
              </div>
              <ul className="space-y-2.5 text-xs text-emerald-950">
                {activeAudit.modernStandard.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                    <span className="leading-relaxed font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="bg-rose-50/50 p-4 rounded-xl border border-rose-200/60 space-y-2">
              <div className="flex items-center gap-2 text-rose-800 text-xs font-bold">
                <XCircle className="w-4 h-4 text-rose-600" />
                <span>ریسک‌ها و هدررفت‌های سایت خدیجه</span>
              </div>
              <ul className="text-xs text-rose-900 space-y-1.5">
                {activeAudit.risksAndPains.map((r, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-rose-500">•</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-sky-50/50 p-4 rounded-xl border border-sky-200/60 space-y-2">
              <div className="flex items-center gap-2 text-sky-800 text-xs font-bold">
                <Lightbulb className="w-4 h-4 text-sky-600" />
                <span>درس طلایی برای اجرا در سایت شما</span>
              </div>
              <ul className="text-xs text-sky-900 space-y-1.5">
                {activeAudit.goldenTakeaways.map((g, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-sky-500">•</span>
                    <span className="font-medium">{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

        {/* Strategic Synthesis Card */}
      <div className="bg-stone-100 rounded-2xl p-6 sm:p-8 border border-stone-300/80 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-800 text-white flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-bold text-stone-900">
              تفاوت کلیدی: مدل کشوری خدیجه در برابر مزیت تمرکز بومی مهر حیدری در «شهرستان کاشمر»
            </h4>
            <p className="text-xs text-stone-600">
              چرا تمرکز جغرافیایی روی شهرستان کاشمر، کارآمدی و اعتماد خیرین را چندین برابر می‌کند؟
            </p>
          </div>
        </div>

        {/* 2-Side Comparison: National vs Kashmar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="bg-amber-50/70 p-5 rounded-xl border border-amber-200/80 space-y-3 text-xs">
            <div className="font-bold text-amber-950 text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600"></span>
              <span>موسسه خدیجه (پوشش سراسری کل کشور):</span>
            </div>
            <ul className="space-y-2 text-stone-700 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <span className="text-amber-700 font-bold">•</span>
                <span><strong>شناخت مددجویان:</strong> باواسطه و غیرمستقیم (تکیه بر رابطین متغیر استانی بدون حضور میدانی اعضای اصلی).</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-700 font-bold">•</span>
                <span><strong>لجستیک و هزینه:</strong> بالا بودن استهلاک و هزینه حمل‌ونقل سردخانه‌ای طولانی‌مدت میان استان‌ها.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-amber-700 font-bold">•</span>
                <span><strong>بازخورد به خیر:</strong> خیر نمی‌داند نذرش دقیقاً در کدام روستا یا برای کدام خانواده صرف شده است.</span>
              </li>
            </ul>
          </div>

          <div className="bg-emerald-50/70 p-5 rounded-xl border border-emerald-200/80 space-y-3 text-xs">
            <div className="font-bold text-emerald-950 text-sm flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600"></span>
              <span>گروه جهادی مهر حیدری (تمرکز ۱۰۰٪ روی شهرستان کاشمر):</span>
            </div>
            <ul className="space-y-2 text-stone-700 leading-relaxed">
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-700 font-bold">✓</span>
                <span><strong>شناخت دقیق چهره‌به‌چهره:</strong> جهادگران بومی ساکن کاشمر پرونده دقیق خانواده‌های ایتام و بیماران روستاهای فدافن، قوژد، تربقان و کلاته‌ها را دارند.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-700 font-bold">✓</span>
                <span><strong>تحویل فوق‌سریع در همان روز:</strong> دام در کشتارگاه کاشمر ذبح شده و ظرف چند ساعت، گوشت تازه به دست نیازمند می‌رسد.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-700 font-bold">✓</span>
                <span><strong>شفافیت ملموس محلی:</strong> خیرین کاشمری (ساکن کاشمر یا کاشمری‌های مقیم مشهد، تهران یا خارج کشور) نام دقیق روستا و نتیجه نذر را می‌بینند.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs text-stone-700 leading-relaxed pt-2">
          <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-2">
            <div className="font-bold text-stone-900 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              ۱. جریان ورودی تضمینی (Traffic Monopoly)
            </div>
            <p>
              سایت خدیجه نیازی به سئو ندارد؛ چون برنامه «سمت خدا» ترافیک کشوری برایش می‌سازد. مهر حیدری اما اعتماد خود را از خدمت ملموس و گزارش‌های محلی کاشمر به دست می‌آورد.
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-2">
            <div className="font-bold text-stone-900 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              ۲. سرمایه اجتماعی بومی دیار ترشیز
            </div>
            <p>
              پیوند عمیق مردم کاشمر با بارگاه امامزاده سید حمزه (ع)، سید مرتضی (ع) و مزار شهید مدرس، پایگاه اجتماعی مستحکمی برای فعالیت‌های جهادی فراهم کرده است.
            </p>
          </div>

          <div className="bg-white p-4 rounded-xl border border-stone-200 space-y-2">
            <div className="font-bold text-stone-900 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
              ۳. پیوند کوتاه و فرآیند سریع
            </div>
            <p>
              الگوبرداری از درگاه تک‌مرحله‌ای خدیجه و اعمال آن برای خیرین کاشمر، پرداخت آنلاین نذر را در کمتر از ۳۰ ثانیه امکان‌پذیر می‌کند.
            </p>
          </div>
        </div>

        {/* Conclusion */}
        <div className="bg-emerald-900 text-white rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-right">
            <div className="text-xs text-emerald-300 font-semibold">فرمول طلایی مهر حیدری در کاشمر:</div>
            <div className="text-sm font-bold">
              «سادگی پرداخت خدیجه + شناخت عمیق محلی کاشمر + سامانه زنده پیگیری نذر = اعتماد پایدار خیرین»
            </div>
          </div>
          <button
            onClick={onSwitchToPrototype}
            className="shrink-0 flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold text-xs px-5 py-2.5 rounded-lg transition-colors"
          >
            <span>مشاهده پروتوتایپ عملیاتی</span>
            <ArrowLeft className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
