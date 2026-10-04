import React, { useState } from 'react';
import { DynamicPricingConfig } from '../types';
import { DEFAULT_PRICING_CONFIG } from '../data/pricingConfig';
import { toPersianDigits, formatPersianCurrency, formatPersianNumber } from '../utils/formatters';
import { 
  Calculator, 
  CreditCard, 
  BookOpen, 
  Heart
} from 'lucide-react';

interface ReligiousCalculatorProps {
  onPayCalculatedAmount: (intentTitle: string, amount: number) => void;
  pricingConfig?: DynamicPricingConfig;
}

export const ReligiousCalculator: React.FC<ReligiousCalculatorProps> = ({
  onPayCalculatedAmount,
  pricingConfig = DEFAULT_PRICING_CONFIG
}) => {
  const [activeType, setActiveType] = useState<'kaffarah' | 'fitrah' | 'qorbani' | 'mazalim'>('kaffarah');

  // Kaffarah state
  const [unintentionalDays, setUnintentionalDays] = useState<number>(0);
  const [intentionalDays, setIntentionalDays] = useState<number>(0);
  const UNIT_PRICE_UNINTENTIONAL = pricingConfig.kaffarahUnintentional;
  const UNIT_PRICE_INTENTIONAL = pricingConfig.kaffarahIntentional;

  // Fitrah state
  const [familyMembersWheat, setFamilyMembersWheat] = useState<number>(3);
  const [familyMembersRice, setFamilyMembersRice] = useState<number>(0);
  const UNIT_PRICE_WHEAT = pricingConfig.fitrahWheat;
  const UNIT_PRICE_RICE = pricingConfig.fitrahRice;

  // Qorbani custom weight
  const [sheepWeight, setSheepWeight] = useState<number>(50);
  const PRICE_PER_KG = pricingConfig.liveSheepKgRate;

  // Mazalim
  const [mazalimAmount, setMazalimAmount] = useState<number>(500000);

  // Total calculations
  const totalKaffarah = (unintentionalDays * UNIT_PRICE_UNINTENTIONAL) + (intentionalDays * UNIT_PRICE_INTENTIONAL);
  const totalFitrah = (familyMembersWheat * UNIT_PRICE_WHEAT) + (familyMembersRice * UNIT_PRICE_RICE);
  const totalQorbani = sheepWeight * PRICE_PER_KG;

  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="bg-stone-900 text-white rounded-2xl p-6 sm:p-8 border border-stone-800 space-y-3">
        <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
          <BookOpen className="w-4 h-4" />
          <span>مطابق با آخرین فتاوای مراجع معظم تقلید</span>
        </div>

        <h2 className="text-2xl font-bold">ماشین‌حساب هوشمند شرعی و وجوهات اسلامی</h2>
        <p className="text-stone-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
          محاسبه دقیق کفارات روزه، زکات فطره، نذر قربانی بر حسب وزن دام زنده، و رد مظالم شرعی با امکان پرداخت مستقیم و دریافت رسید رسمی نذر.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'kaffarah', title: 'کفاره روزه (عمد و غیرعمد)', icon: '🌾' },
          { id: 'fitrah', title: 'زکات فطره (گندم و برنج)', icon: '🍚' },
          { id: 'qorbani', title: 'محاسبه‌گر وزن و قیمت قربانی', icon: '🐑' },
          { id: 'mazalim', title: 'رد مظالم و دیون نامشخص', icon: '⚖️' },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setActiveType(t.id as any)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${
              activeType === t.id
                ? 'bg-emerald-700 text-white border-emerald-800 shadow-sm'
                : 'bg-white hover:bg-stone-50 text-stone-700 border-stone-200'
            }`}
          >
            <span>{t.icon}</span>
            <span>{t.title}</span>
          </button>
        ))}
      </div>

      {/* Calculator Body */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-xs">
        {/* TAB 1: KAFFARAH */}
        {activeType === 'kaffarah' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-stone-900">محاسبه کفاره روزه</h3>
                <p className="text-xs text-stone-500">
                  کفاره غیرعمد (به دلیل بیماری، بارداری یا پیری) و کفاره عمد (افطار عمدی بدون عذر شرعی)
                </p>
              </div>

              {/* Unintentional */}
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-stone-800">تعداد روزهای کفاره عذری (غیرعمد):</span>
                  <span className="text-stone-500">هر روز {formatPersianCurrency(UNIT_PRICE_UNINTENTIONAL)} ت</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="60"
                    value={unintentionalDays}
                    onChange={(e) => setUnintentionalDays(Number(e.target.value))}
                    className="flex-1 accent-emerald-600 cursor-pointer"
                  />
                  <div className="w-16 text-center font-bold font-mono text-sm bg-white py-1 px-2 border border-stone-300 rounded-lg">
                    {toPersianDigits(unintentionalDays)} روز
                  </div>
                </div>
              </div>

              {/* Intentional */}
              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-stone-800">تعداد روزهای کفاره عمد (اطعام ۶۰ فقیر):</span>
                  <span className="text-stone-500">هر روز {formatPersianCurrency(UNIT_PRICE_INTENTIONAL)} ت</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="30"
                    value={intentionalDays}
                    onChange={(e) => setIntentionalDays(Number(e.target.value))}
                    className="flex-1 accent-emerald-600 cursor-pointer"
                  />
                  <div className="w-16 text-center font-bold font-mono text-sm bg-white py-1 px-2 border border-stone-300 rounded-lg">
                    {toPersianDigits(intentionalDays)} روز
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-stone-500 leading-relaxed bg-amber-50 p-3 rounded-lg border border-amber-200/80">
                * گروه جهادی مهر حیدری کاشمر به عنوان وکیل شرعی، مبالغ کفاره را منحصراً صرف تهیه طعام (نان، آرد و برنج) برای خانواده‌های نیازمند روستاهای شهرستان کاشمر می‌کند و صرف هیچ امر دیگری نمی‌شود.
              </div>
            </div>

            {/* Total Summary */}
            <div className="lg:col-span-5 bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-4">
              <div className="text-xs text-stone-500">مجموع کفاره قابل پرداخت:</div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-700">
                {formatPersianCurrency(totalKaffarah)} تومان
              </div>

              <div className="space-y-1.5 text-xs text-stone-600 border-t border-stone-200 pt-3">
                <div className="flex justify-between">
                  <span>کفاره غیرعمد ({toPersianDigits(unintentionalDays)} روز):</span>
                  <span className="font-mono">{formatPersianCurrency(unintentionalDays * UNIT_PRICE_UNINTENTIONAL)} ت</span>
                </div>
                <div className="flex justify-between">
                  <span>کفاره عمد ({toPersianDigits(intentionalDays)} روز):</span>
                  <span className="font-mono">{formatPersianCurrency(intentionalDays * UNIT_PRICE_INTENTIONAL)} ت</span>
                </div>
              </div>

              <button
                type="button"
                disabled={totalKaffarah <= 0}
                onClick={() => onPayCalculatedAmount('کفاره روزه ماه مبارک رمضان', totalKaffarah)}
                className={`w-full font-bold text-xs py-3 px-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 ${
                  totalKaffarah > 0
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                    : 'bg-stone-300 text-stone-500 cursor-not-allowed'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>پرداخت مستقیم این کفاره</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 2: FITRAH */}
        {activeType === 'fitrah' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-stone-900">محاسبه زکات فطره عید فطر</h3>
                <p className="text-xs text-stone-500">
                  برای خود و هر فرد نان‌خور تحت تکفل در شب عید سعید فطر
                </p>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-stone-800">تعداد نفرات با قوت غالب گندم (۳ کیلوگرم):</span>
                  <span className="text-stone-500">نفری {formatPersianCurrency(UNIT_PRICE_WHEAT)} ت</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="15"
                    value={familyMembersWheat}
                    onChange={(e) => setFamilyMembersWheat(Number(e.target.value))}
                    className="flex-1 accent-emerald-600 cursor-pointer"
                  />
                  <div className="w-16 text-center font-bold font-mono text-sm bg-white py-1 px-2 border border-stone-300 rounded-lg">
                    {toPersianDigits(familyMembersWheat)} نفر
                  </div>
                </div>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-stone-800">تعداد نفرات با قوت غالب برنج (۳ کیلوگرم):</span>
                  <span className="text-stone-500">نفری {formatPersianCurrency(UNIT_PRICE_RICE)} ت</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="15"
                    value={familyMembersRice}
                    onChange={(e) => setFamilyMembersRice(Number(e.target.value))}
                    className="flex-1 accent-emerald-600 cursor-pointer"
                  />
                  <div className="w-16 text-center font-bold font-mono text-sm bg-white py-1 px-2 border border-stone-300 rounded-lg">
                    {toPersianDigits(familyMembersRice)} نفر
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-4">
              <div className="text-xs text-stone-500">مجموع زکات فطره:</div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-700">
                {formatPersianCurrency(totalFitrah)} تومان
              </div>

              <div className="space-y-1.5 text-xs text-stone-600 border-t border-stone-200 pt-3">
                <div className="flex justify-between">
                  <span>سهم گندم ({toPersianDigits(familyMembersWheat)} نفر):</span>
                  <span className="font-mono">{formatPersianCurrency(familyMembersWheat * UNIT_PRICE_WHEAT)} ت</span>
                </div>
                <div className="flex justify-between">
                  <span>سهم برنج ({toPersianDigits(familyMembersRice)} نفر):</span>
                  <span className="font-mono">{formatPersianCurrency(familyMembersRice * UNIT_PRICE_RICE)} ت</span>
                </div>
              </div>

              <button
                type="button"
                disabled={totalFitrah <= 0}
                onClick={() => onPayCalculatedAmount('زکات فطره عید سعید فطر', totalFitrah)}
                className={`w-full font-bold text-xs py-3 px-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 ${
                  totalFitrah > 0
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                    : 'bg-stone-300 text-stone-500 cursor-not-allowed'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                <span>پرداخت زکات فطره</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: QORBANI WEIGHT */}
        {activeType === 'qorbani' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-stone-900">محاسبه قیمت دام زنده بر اساس وزن</h3>
                <p className="text-xs text-stone-500">
                  اگر می‌خواهید یک راس گوسفند با وزن مشخص برای قربانی یا عقیقه نذر کنید
                </p>
              </div>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-stone-800">وزن زنده دام (کیلوگرم):</span>
                  <span className="text-stone-500">نرخ روز بازار دام شهرستان کاشمر: هر کیلو {formatPersianCurrency(PRICE_PER_KG)} ت</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="35"
                    max="75"
                    value={sheepWeight}
                    onChange={(e) => setSheepWeight(Number(e.target.value))}
                    className="flex-1 accent-emerald-600 cursor-pointer"
                  />
                  <div className="w-20 text-center font-bold font-mono text-sm bg-white py-1 px-2 border border-stone-300 rounded-lg">
                    {toPersianDigits(sheepWeight)} کیلوگرم
                  </div>
                </div>
              </div>

              <div className="text-xs text-stone-600 bg-stone-50 p-3 rounded-lg border border-stone-200 space-y-1">
                <div className="font-bold text-stone-800">خروجی تقریبی گوشت خالص بسته‌بندی:</div>
                <div>
                  حدود <strong className="font-mono text-emerald-700">{toPersianDigits(Math.round(sheepWeight * 0.48))} کیلوگرم</strong> گوشت خالص و متبرک (شامل ران، سردست، راسته و قلوه‌گاه).
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-4">
              <div className="text-xs text-stone-500">ارزش کل دام با خدمات ذبح و بسته‌بندی:</div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-700">
                {formatPersianCurrency(totalQorbani)} تومان
              </div>

              <div className="text-[11px] text-stone-500 border-t border-stone-200 pt-3">
                شامل: معاینه دامپزشک، ذبح شرعی با ذکر نیت شما، پوست‌کنی، بسته‌بندی بهداشتی، و ارسال فیلم اختصاصی ذبح.
              </div>

              <button
                type="button"
                onClick={() => onPayCalculatedAmount(`نذر قربانی دام کامل (${toPersianDigits(sheepWeight)} کیلوگرم)`, totalQorbani)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>سفارش نذر این دام کامل</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: MAZALIM */}
        {activeType === 'mazalim' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1">
                <h3 className="text-base font-bold text-stone-900">رد مظالم شرعی</h3>
                <p className="text-xs text-stone-500">
                  پرداخت اموال یا حق‌الناسی که صاحب آن مشخص نیست یا دسترسی به او ممکن نیست
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-2">
                  مبلغ تخمینی رد مظالم (تومان):
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[200000, 500000, 1000000, 2000000, 5000000, 10000000].map(amt => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setMazalimAmount(amt)}
                      className={`p-2.5 rounded-lg border text-xs font-mono font-bold transition-all ${
                        mazalimAmount === amt
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-stone-200 hover:bg-stone-50 text-stone-700'
                      }`}
                    >
                      {formatPersianCurrency(amt)} ت
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-[11px] text-stone-600 bg-stone-50 p-3 rounded-lg border border-stone-200 leading-relaxed">
                گروه جهادی مهر حیدری با اذن مراجع عظام تقلید، مبالغ رد مظالم را عیناً به سادات نیازمند و فقرای متدین شهرستان کاشمر اختصاص می‌دهد.
              </div>
            </div>

            <div className="lg:col-span-5 bg-stone-50 p-6 rounded-2xl border border-stone-200 space-y-4">
              <div className="text-xs text-stone-500">مبلغ انتخابی رد مظالم:</div>
              <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-700">
                {formatPersianCurrency(mazalimAmount)} تومان
              </div>

              <button
                type="button"
                onClick={() => onPayCalculatedAmount('پرداخت رد مظالم شرعی', mazalimAmount)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <CreditCard className="w-4 h-4" />
                <span>پرداخت و برائت ذمه</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
