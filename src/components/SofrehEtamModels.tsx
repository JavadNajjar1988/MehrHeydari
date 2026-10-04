import React, { useState } from 'react';
import { SOFREH_ETAM_MODELS, SofrehModel } from '../data/sofrehData';
import { DonationIntent } from '../types';
import { 
  Utensils, 
  BookOpen, 
  Heart, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';

interface SofrehEtamModelsProps {
  onPayForSofreh: (intent: DonationIntent, amount: number, shares: number) => void;
}

export const SofrehEtamModels: React.FC<SofrehEtamModelsProps> = ({
  onPayForSofreh
}) => {
  const [selectedModelId, setSelectedModelId] = useState<string>('sofreh-haftagi');
  const [unitsCount, setUnitsCount] = useState<number>(50);
  const [dedicationNote, setDedicationNote] = useState<string>('سلامتی و تعجیل در فرج امام زمان (عج) و شفای بیماران');
  const [deceasedName, setDeceasedName] = useState<string>('');

  const activeModel = SOFREH_ETAM_MODELS.find(m => m.id === selectedModelId) || SOFREH_ETAM_MODELS[0];
  const totalCost = unitsCount * activeModel.unitCost;

  const handleSelectModel = (model: SofrehModel) => {
    setSelectedModelId(model.id);
    setUnitsCount(model.presetUnits[1] || model.presetUnits[0] || 20);
  };

  const handleProceedToDonate = () => {
    const customIntent: DonationIntent = {
      id: `sofreh-${activeModel.id}`,
      title: `${activeModel.title} (${unitsCount} ${activeModel.id === 'nazr-nan' ? 'سهم نان' : 'پرس'})`,
      category: 'food',
      description: `${activeModel.description} - نیت: ${dedicationNote} ${deceasedName ? `(به یاد شادروان ${deceasedName})` : ''}`,
      unitPrice: activeModel.unitCost,
      unitLabel: activeModel.unitLabel,
      allowCustomAmount: false,
      minAmount: activeModel.unitCost,
      popularAmounts: [totalCost],
      religiousDetails: activeModel.theologicalBasis,
      image: activeModel.image
    };

    onPayForSofreh(customIntent, totalCost, unitsCount);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Banner */}
      <div className="bg-gradient-to-r from-amber-800 via-stone-900 to-emerald-900 text-white rounded-2xl p-6 sm:p-8 space-y-3">
        <div className="inline-flex items-center gap-2 bg-amber-600/80 px-3 py-1 rounded-md text-xs font-bold">
          <Utensils className="w-3.5 h-3.5" />
          <span>سفره‌های کریمانه و اطعام متبرک گروه جهادی مهر حیدری کاشمر</span>
        </div>
        <h2 className="text-2xl font-bold">طرح‌های پنج‌گانه اطعام، افطار و نان مهربانی در شهرستان کاشمر</h2>
        <p className="text-stone-300 text-xs sm:text-sm max-w-3xl leading-relaxed">
          برپایی هدفمند و باکرامت سفره‌های اطعام، توزیع نان صلواتی و بسته‌های معیشتی در محلات کم‌برخوردار و روستاهای شهرستان کاشمر.
        </p>
      </div>

      {/* Grid of Programs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {SOFREH_ETAM_MODELS.map((model) => {
          const isSelected = selectedModelId === model.id;
          return (
            <button
              key={model.id}
              onClick={() => handleSelectModel(model)}
              className={`p-4 rounded-xl border text-right transition-all flex flex-col justify-between cursor-pointer ${
                isSelected
                  ? 'bg-amber-50 border-amber-600 ring-2 ring-amber-500 shadow-md'
                  : 'bg-white hover:bg-stone-50 border-stone-200'
              }`}
            >
              <div className="space-y-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-900">
                  {model.badge}
                </span>
                <h4 className="text-xs font-bold text-stone-900 leading-snug">{model.title}</h4>
                <div className="text-[11px] text-amber-800 font-mono font-semibold">
                  {model.unitCost.toLocaleString('fa-IR')} ت / واحد
                </div>
              </div>
              <div className="mt-3 pt-2 border-t border-stone-100 text-[11px] font-bold text-emerald-700 flex items-center justify-between">
                <span>{isSelected ? '✓ انتخاب شده' : 'انتخاب طرح'}</span>
                <ArrowRight className="w-3.5 h-3.5 rotate-180" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Calculator Box */}
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 space-y-6 shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-base font-bold text-stone-900">{activeModel.title}</h3>
            <p className="text-xs text-stone-600 leading-relaxed">{activeModel.description}</p>
            <div className="bg-emerald-50 p-3.5 rounded-xl border border-emerald-200 text-xs space-y-1">
              <span className="font-bold text-emerald-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>شیوه اجرای جهادی در شهرستان کاشمر:</span>
              </span>
              <p className="text-stone-700 leading-relaxed">{activeModel.executionDetails}</p>
            </div>
            <div className="bg-stone-900 text-stone-200 p-3.5 rounded-xl text-xs space-y-1">
              <span className="text-amber-400 font-bold block">فضیلت و ثواب معنوی:</span>
              <p className="italic text-stone-300 leading-relaxed">{activeModel.theologicalBasis}</p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-stone-50 p-5 rounded-xl border border-stone-200 space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-800 mb-2">تعداد سهم / پرس:</label>
              <div className="flex flex-wrap gap-1.5 mb-2.5">
                {activeModel.presetUnits.map((preset) => (
                  <button
                    key={preset}
                    onClick={() => setUnitsCount(preset)}
                    className={`text-xs px-2.5 py-1 rounded-md border font-mono ${
                      unitsCount === preset ? 'bg-amber-600 text-white font-bold' : 'bg-white text-stone-700'
                    }`}
                  >
                    {preset} پرس
                  </button>
                ))}
              </div>
            </div>

            <div className="border-t border-stone-200 pt-3 space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-stone-600">مجموع هزینه:</span>
                <span className="text-lg font-bold font-mono text-emerald-800">{totalCost.toLocaleString('fa-IR')} تومان</span>
              </div>
              <button
                onClick={handleProceedToDonate}
                className="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>ثبت نذر و پرداخت</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
