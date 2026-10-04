import React, { useState } from 'react';
import { 
  FileCode2, 
  Database, 
  ShieldCheck, 
  Check, 
  Copy, 
  Cpu, 
  FileCheck
} from 'lucide-react';

export const ArchitectureBlueprint: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const fullSpecText = `=====================================================
سند نیازمندی‌های فنی و معماری سامانه جامع «گروه جهادی مهر حیدری» (RFP & Tech Spec)
=====================================================
۱. اهداف سیستم:
- پیاده‌سازی پلتفرم پرداخت آنلاین نذورات، قربانی و عقیقه گروه جهادی مهر حیدری
- پشتیبانی از نذورات مشارکتی (سهمی)، کامل، عقیقه، اطعام غدیر، آبرسانی سقای حیدر و کفارات
- سامانه ردیابی وضعیت نذر با کد رهگیری زنده (MH-XXXX) و ارسال مستندات تصویری
- تاب‌آوری در برابر هجوم‌های ترافیکی ناگهانی برنامه‌های زنده و شبکه‌های اجتماعی
- شفافیت مالی برخط، ترازنامه عمومی و گزارش‌های توزیع میدانی در مناطق کپرنشین

۲. استک فناوری پیشنهادی:
- Frontend: Next.js (App Router) یا React + Vite + Tailwind CSS + PWA Support
- Backend: Node.js (NestJS) یا Go (Golang) برای توان پردازش همروندی بالا
- Database: PostgreSQL (برای تراکنش‌های مالی ACID) + Redis (برای کش و صف پیامک و نوبت‌دهی درگاه)
- Payment Gateway: چنددرگاهی (Multi-Gateway) شامل به‌پرداخت ملت، سداد و سامان با الگوریتم Failover هوشمند
- Message Broker: RabbitMQ یا Redis Streams جهت ارسال نامتقارن پیامک‌های رهگیری

۳. ماژول‌های اصلی:
- ماژول پرداخت تک‌مرحله‌ای با URLهای کوتاه تک‌رقمی (مثل /1 یا /qorbani)
- موتور محاسبه‌گر نذورات شرعی (کفارات، فدیه، زکات فطره، رد مظالم)
- پرتال اختصاصی خیرین و حامیان گروه جهادی مهر حیدری
- پرتال اپراتور میدانی و کشتارگاه (تغییر وضعیت نذر: خرید دام -> ذبح -> بسته‌بندی -> توزیع در کپرها)
- ماژول هوشمند پیامکی (ارسال پیامک تایید آنی + لینک اختصاصی استعلام)

۴. چک‌لیست قانونی و مجوزها در ایران:
- دریافت اینماد (نماد اعتماد الکترونیکی) از مرکز توسعه تجارت الکترونیکی
- ثبت در سامانه جامع تشکل‌های جهادی و محرومیت‌زدایی
- افتتاح حساب حقوقی مشترک به نام گروه جهادی مهر حیدری نزد بانک عامل
- دریافت درگاه مستقیم شاپرک (IPG) و معافیت مالیاتی طبق ماده ۱۳۹ قانون مالیات‌های مستقیم
=====================================================`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullSpecText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="bg-stone-900 text-white rounded-2xl p-6 sm:p-8 border border-stone-800 space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
              <FileCode2 className="w-4 h-4" />
              <span>مستند مهندسی نرم‌افزار و معماری سیستم (SRS / RFP)</span>
            </div>
            <h2 className="text-2xl font-bold">بوم معماری فنی و چک‌لیست پیاده‌سازی سایت خیریه</h2>
            <p className="text-stone-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
              این مستند برای تحویل به تیم فنی، برنامه‌نویسان یا شرکت پیمانکار طراحی شده است تا تمام کاستی‌های ساختاری سایت‌های سنتی (نظیر khadije.ir) را در سامانه جدید برطرف کنند.
            </p>
          </div>

          <button
            onClick={handleCopy}
            className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-3 px-5 rounded-xl transition-all shadow-md shrink-0 active:scale-95"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'متن سند کپی شد' : 'کپی کامل سند RFP برای برنامه‌نویس'}</span>
          </button>
        </div>
      </div>

      {/* 4 Architectural Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pillar 1 */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">۱. مدیریت پیک‌های ترافیکی ناگهانی (Flash Crowds)</h3>
              <p className="text-xs text-stone-500">پایداری سایت در پخش زنده تلویزیونی یا کمپین‌های وایرال</p>
            </div>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed">
            در سایت‌هایی مانند خدیجه، همزمان با اعلام آدرس سایت در تلویزیون، ده‌ها هزار نفر در عرض ۱ دقیقه وارد درگاه می‌شوند. سیستم سنتی وردپرس فوراً دچار خطای Database Connection Error می‌شود.
          </p>

          <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 space-y-2 text-xs">
            <div className="font-bold text-stone-800">راهکار مهندسی پیشنهادی:</div>
            <ul className="space-y-1.5 text-stone-600">
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>استفاده از سیستم صف Redis برای توزیع درخواست‌های تراکنش</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>سرو کردن صفحات ایستا از طریق CDNهای داخلی (ابرآروان یا دراک)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-600 font-bold">✓</span>
                <span>استفاده از الگوریتم Multi-Gateway برای جابجایی خودکار درگاه در صورت قطعی یکی از بانک‌ها</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Pillar 2 */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center shrink-0">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">۲. ساختار پایگاه داده و دفاتر مالی (ACID Ledger)</h3>
              <p className="text-xs text-stone-500">ردیابی بی‌نقص ریال به ریال نذورات بر اساس نیت‌های شرعی</p>
            </div>
          </div>

          <p className="text-xs text-stone-600 leading-relaxed">
            وجوهات شرعی (کفارات، رد مظالم، قربانی، عقیقه) نباید در دیتابیس با هم مخلوط شوند، زیرا اختلاط مصارف شرعی مستلزم ضمانت فقهی برای مدیران خیریه است.
          </p>

          <div className="bg-stone-50 p-3.5 rounded-xl border border-stone-200 space-y-2 text-xs">
            <div className="font-bold text-stone-800">جداول حیاتی دیتابیس:</div>
            <ul className="space-y-1.5 text-stone-600">
              <li className="flex items-start gap-1.5">
                <span className="text-sky-600 font-mono font-bold">tbl_donors:</span>
                <span>پروفایل خیرین، شماره تماس، کد ملی (اختیاری برای صدور گواهی مالیاتی)</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-sky-600 font-mono font-bold">tbl_pledges:</span>
                <span>نوع نذر، تعداد سهم، نیت خاص، نام فرزند در عقیقه، کد رهگیری یکتا</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-sky-600 font-mono font-bold">tbl_tracking_events:</span>
                <span>رویدادهای خرید دام، ذبح شرعی با تاریخ و ساعت، فیلم و امضای تحویل</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Pillar 3 */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <FileCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">۳. چک‌لیست حقوقی و مجوزهای درگاه در ایران</h3>
              <p className="text-xs text-stone-500">مراحل قانونی راه‌اندازی سایت خیریه رسمی بدون ریسک مسدودی</p>
            </div>
          </div>

          <div className="space-y-2 text-xs text-stone-600">
            <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200">
              <strong className="text-stone-800 block mb-0.5">۱. اساسنامه و شناسه ملی رسمی:</strong>
              خیریه باید در اداره ثبت شرکت‌ها و موسسات غیرتجاری ثبت شده و دارای شناسه ملی ۱۴ رقمی باشد.
            </div>
            <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200">
              <strong className="text-stone-800 block mb-0.5">۲. مجوز از مرجع صادرکننده:</strong>
              پروانه فعالیت از وزارت کشور (فرمانداری/استانداری)، سازمان بهزیستی یا نیروی انتظامی.
            </div>
            <div className="p-2.5 rounded-lg bg-stone-50 border border-stone-200">
              <strong className="text-stone-800 block mb-0.5">۳. اینماد ستاره‌دار و درگاه شاپرک:</strong>
              درخواست درگاه اینترنتی (IPG) با ارائه اساسنامه برای جلوگیری از پرداخت مالیات بر درآمد بر اساس ماده ۱۳۹.
            </div>
          </div>
        </div>

        {/* Pillar 4 */}
        <div className="bg-white rounded-2xl border border-stone-200 p-6 space-y-4 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-stone-900">۴. امنیت، حریم خصوصی و کرامت نیازمندان</h3>
              <p className="text-xs text-stone-500">عدم نقض حریم شخصی مددجویان در گزارش‌های تصویری</p>
            </div>
          </div>

          <div className="space-y-2.5 text-xs text-stone-600">
            <p className="leading-relaxed">
              یکی از جدی‌ترین انتقادات به سایت‌های سنتی، انتشار عکس‌های واضح از چهره کودکان و زنان نیازمند هنگام دریافت کیسه‌های برنج یا گوشت است که کرامت انسانی را مخدوش می‌کند.
            </p>

            <div className="bg-purple-50 text-purple-900 p-3 rounded-lg border border-purple-200 space-y-1">
              <div className="font-bold">قانون اخلاقی تصاویر در سایت جدید:</div>
              <p className="text-[11px] leading-relaxed">
                کلیه عکس‌های توزیع باید از پشت سر، با حفظ کرامت یا تار کردن خودکار چهره‌ها (Face Blur Pipeline) منتشر شوند و تاکید روی بسته‌ها و رسیدهای رسمی شهرستان باشد نه چهره نیازمند.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Raw Spec Viewer */}
      <div className="bg-stone-900 text-stone-300 rounded-2xl p-5 sm:p-6 space-y-3 font-mono text-xs">
        <div className="flex items-center justify-between text-stone-400 border-b border-stone-800 pb-2">
          <span>متن خلاصه پروپوزال فنی (System Requirements Specification)</span>
          <button onClick={handleCopy} className="text-emerald-400 hover:text-emerald-300 flex items-center gap-1 font-sans">
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>کپی متن</span>
          </button>
        </div>
        <pre className="whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto no-scrollbar font-sans text-xs">
          {fullSpecText}
        </pre>
      </div>
    </div>
  );
};
