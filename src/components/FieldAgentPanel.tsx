import React, { useState } from 'react';
import { Beneficiary, FieldDeliveryLog } from '../types';
import { KASHMAR_DISTRICTS_LIST } from '../data/beneficiariesData';
import { 
  Users, 
  Search, 
  MapPin, 
  Phone, 
  Package, 
  ClipboardCheck, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowLeft, 
  Clock, 
  Send, 
  Sparkles, 
  Utensils, 
  ShieldCheck, 
  History,
  Check,
  UserCheck
} from 'lucide-react';

interface FieldAgentPanelProps {
  beneficiaries: Beneficiary[];
  onAddDeliveryLog: (log: Omit<FieldDeliveryLog, 'id' | 'timestamp'>) => void;
  onUpdateBeneficiaryNeedLevel: (beneficiaryId: string, newLevel: Beneficiary['needLevel'], inspectionNote: string) => void;
  fieldLogs: FieldDeliveryLog[];
  onBackToPublicSite: () => void;
}

export const FieldAgentPanel: React.FC<FieldAgentPanelProps> = ({
  beneficiaries,
  onAddDeliveryLog,
  onUpdateBeneficiaryNeedLevel,
  fieldLogs,
  onBackToPublicSite
}) => {
  const [selectedVillage, setSelectedVillage] = useState<string>('همه مناطق و روستاهای کاشمر');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [agentName, setAgentName] = useState<string>('برادر حسینی (تیم اعزامی شماره ۲ کاشمر)');
  
  // Modals state
  const [activeDeliveryBeneficiary, setActiveDeliveryBeneficiary] = useState<Beneficiary | null>(null);
  const [activeInspectionBeneficiary, setActiveInspectionBeneficiary] = useState<Beneficiary | null>(null);

  // Delivery Form State
  const [deliveryType, setDeliveryType] = useState<FieldDeliveryLog['serviceType']>('meat_package');
  const [deliveryQuantity, setDeliveryQuantity] = useState<number>(1);
  const [deliveryNote, setDeliveryNote] = useState<string>('تحویل با احترام و حفظ کامل کرامت به سرپرست خانوار شد.');

  // Inspection Form State
  const [inspectionHousing, setInspectionHousing] = useState<string>('نیازمند مرمت جزئی و ایزوگام');
  const [inspectionImmediateNeed, setInspectionImmediateNeed] = useState<string>('داروی بیمار و تغذیه مکمل کودکان');
  const [inspectionNewLevel, setInspectionNewLevel] = useState<Beneficiary['needLevel']>('critical');
  const [inspectionDetailedNote, setInspectionDetailedNote] = useState<string>('');

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Filtered families
  const filteredBeneficiaries = beneficiaries.filter(b => {
    const matchesVillage = 
      selectedVillage === 'همه مناطق و روستاهای کاشمر' || 
      b.district === selectedVillage;

    const matchesSearch = 
      b.headName.includes(searchQuery) ||
      b.nationalId.includes(searchQuery) ||
      b.phone.includes(searchQuery) ||
      b.familyCode.includes(searchQuery);

    return matchesVillage && matchesSearch;
  });

  const handleConfirmDelivery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeDeliveryBeneficiary) return;

    onAddDeliveryLog({
      beneficiaryId: activeDeliveryBeneficiary.id,
      familyCode: activeDeliveryBeneficiary.familyCode,
      headName: activeDeliveryBeneficiary.headName,
      district: activeDeliveryBeneficiary.district,
      serviceType: deliveryType,
      quantity: deliveryQuantity,
      volunteerName: agentName,
      notes: deliveryNote
    });

    showToast(`✓ بسته خدمت با موفقیت برای پرونده ${activeDeliveryBeneficiary.familyCode} ثبت و در دیتابیس مرکزی اعمال شد.`);
    setActiveDeliveryBeneficiary(null);
  };

  const handleConfirmInspection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeInspectionBeneficiary) return;

    onUpdateBeneficiaryNeedLevel(
      activeInspectionBeneficiary.id,
      inspectionNewLevel,
      `[بازرسی میدانی ${agentName}]: وضعیت مسکن: ${inspectionHousing} | نیاز فوری: ${inspectionImmediateNeed} ${inspectionDetailedNote ? `| توضیحات: ${inspectionDetailedNote}` : ''}`
    );

    // Also register an inspection delivery log
    onAddDeliveryLog({
      beneficiaryId: activeInspectionBeneficiary.id,
      familyCode: activeInspectionBeneficiary.familyCode,
      headName: activeInspectionBeneficiary.headName,
      district: activeInspectionBeneficiary.district,
      serviceType: 'inspection_only',
      quantity: 1,
      volunteerName: agentName,
      notes: `پایش و بازرسی میدانی انجام شد. نیاز فوری: ${inspectionImmediateNeed}`,
      inspectionFindings: {
        housingCondition: inspectionHousing,
        immediateNeed: inspectionImmediateNeed,
        needLevelChangedTo: inspectionNewLevel
      }
    });

    showToast(`✓ گزارش بازرسی میدانی خانوار ${activeInspectionBeneficiary.familyCode} در کارتابل مدیریت کاشمر ذخیره شد.`);
    setActiveInspectionBeneficiary(null);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Mobile/Field Header */}
      <div className="bg-gradient-to-r from-teal-900 via-stone-900 to-emerald-950 text-white rounded-2xl p-5 sm:p-6 border border-teal-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-ping"></span>
            <span className="text-[11px] font-bold bg-teal-800/80 text-teal-200 px-2.5 py-0.5 rounded border border-teal-600/40">
              سامانه ویژه جهادگران میدانی و خودروهای توزیع
            </span>
          </div>
          <h2 className="text-xl font-black">
            پنل ثبت خدمات میدانی و پایش خانوارها در روستاهای کاشمر
          </h2>
          <div className="flex flex-wrap items-center gap-3 text-xs text-stone-300 pt-0.5">
            <span className="flex items-center gap-1 text-emerald-400 font-semibold">
              <UserCheck className="w-3.5 h-3.5" />
              <span>خادم اعزامی:</span>
            </span>
            <input
              type="text"
              value={agentName}
              onChange={(e) => setAgentName(e.target.value)}
              className="bg-stone-800/90 border border-stone-600 rounded px-2 py-0.5 text-xs text-white focus:outline-teal-500 font-medium"
            />
            <span className="text-stone-400">• همگام با دیتابیس مرکزی کاشمر</span>
          </div>
        </div>

        <button
          onClick={onBackToPublicSite}
          className="flex items-center gap-2 bg-stone-800 hover:bg-stone-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl border border-stone-700 transition-all shrink-0 cursor-pointer shadow-xs"
        >
          <ArrowLeft className="w-4 h-4 text-teal-400" />
          <span>بازگشت به پلتفرم عمومی</span>
        </button>
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="bg-emerald-600 text-white px-4 py-3 rounded-xl text-xs font-bold shadow-lg flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <Check className="w-4 h-4 text-white" />
            <span>{toastMessage}</span>
          </div>
          <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded">ثبت شد</span>
        </div>
      )}

      {/* Fast Search & Village Quick-Filter Buttons */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-stone-400 absolute right-3 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="جستجوی سریع نام سرپرست، کدملی، کد پرونده در روستا..."
              className="w-full bg-stone-50 border border-stone-300 rounded-xl pr-9 pl-3 py-2.5 text-xs text-stone-800 focus:outline-teal-600 focus:bg-white"
            />
          </div>

          <div className="text-xs text-stone-500 font-semibold shrink-0">
            {filteredBeneficiaries.length} خانوار در این محدوده
          </div>
        </div>

        {/* Village Pills for quick thumb tap on phone */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs">
          {KASHMAR_DISTRICTS_LIST.map((dist, idx) => {
            const isSelected = selectedVillage === dist;
            return (
              <button
                key={idx}
                onClick={() => setSelectedVillage(dist)}
                className={`px-3 py-1.5 rounded-xl whitespace-nowrap font-medium transition-all cursor-pointer text-xs shrink-0 ${
                  isSelected
                    ? 'bg-teal-700 text-white shadow-xs font-bold'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-700 border border-stone-200'
                }`}
              >
                {dist}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main List of Families (Card view for easy field usage on mobile) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBeneficiaries.map((b) => (
          <div 
            key={b.id}
            className="bg-white rounded-2xl border border-stone-200 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
          >
            {/* Header */}
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs font-bold text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200">
                  {b.familyCode}
                </span>

                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  b.needLevel === 'critical' ? 'bg-rose-100 text-rose-800' :
                  b.needLevel === 'high' ? 'bg-amber-100 text-amber-800' :
                  'bg-stone-100 text-stone-700'
                }`}>
                  {b.needLevel === 'critical' ? 'اولویت بحرانی' :
                   b.needLevel === 'high' ? 'اولویت بالا' : 'متوسط'}
                </span>
              </div>

              <h4 className="font-bold text-sm text-stone-900 leading-snug">{b.headName}</h4>

              <div className="text-[11px] text-stone-500 space-y-1">
                <div className="flex items-center gap-1.5 text-stone-700 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                  <span>{b.district}</span>
                </div>
                <div className="text-stone-500 pr-5 text-[11px] leading-relaxed line-clamp-2">
                  {b.address}
                </div>
                <div className="flex items-center gap-2 pt-1 font-mono text-[11px] text-stone-600">
                  <span>تلفن: {b.phone}</span>
                  <span>•</span>
                  <span>عائله: {b.familyMembersCount} نفر</span>
                </div>
              </div>

              {b.notes && (
                <div className="text-[11px] text-amber-900 bg-amber-50/80 p-2 rounded-lg border border-amber-200/60 leading-relaxed">
                  <strong>یادداشت پرونده:</strong> {b.notes}
                </div>
              )}
            </div>

            {/* Status & Last Delivery */}
            <div className="pt-2 border-t border-stone-100 space-y-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-stone-500">تحویل قبلی:</span>
                <span className="font-mono font-bold text-stone-800">
                  {b.receivedPackagesCount} نوبت ({b.lastReceivedDate})
                </span>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setActiveDeliveryBeneficiary(b);
                    setDeliveryType('meat_package');
                    setDeliveryQuantity(1);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>ثبت تحویل بسته</span>
                </button>

                <button
                  onClick={() => {
                    setActiveInspectionBeneficiary(b);
                    setInspectionNewLevel(b.needLevel);
                    setInspectionDetailedNote('');
                  }}
                  className="bg-stone-800 hover:bg-stone-900 active:scale-95 text-white text-xs font-bold py-2.5 px-3 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 text-amber-400" />
                  <span>ثبت بازرسی خانوار</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredBeneficiaries.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center border border-stone-200 text-stone-500 text-xs">
          خانواده‌ای با مشخصات مورد نظر در این روستا یافت نشد.
        </div>
      )}

      {/* RECENT FIELD VISITS LOGS TABLE */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-teal-700" />
            <h3 className="font-bold text-sm text-stone-900">گزارش لحظه‌ای آخرین تحویل‌ها و پایش‌های میدانی در کاشمر</h3>
          </div>
          <span className="text-[11px] text-stone-500">
            {fieldLogs.length} مورد ثبت‌شده و ارسالی به قرارگاه
          </span>
        </div>

        <div className="space-y-2.5">
          {fieldLogs.slice(0, 8).map((log) => (
            <div 
              key={log.id} 
              className="bg-stone-50 p-3.5 rounded-xl border border-stone-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-teal-800">{log.familyCode}</span>
                  <span className="font-bold text-stone-900">{log.headName}</span>
                  <span className="text-[11px] text-stone-500">({log.district})</span>
                </div>
                <p className="text-[11px] text-stone-600 leading-relaxed">{log.notes}</p>
                {log.inspectionFindings && (
                  <div className="text-[10px] text-amber-800 bg-amber-50 p-1.5 rounded border border-amber-200/60 inline-block">
                    گزارش بازرسی: {log.inspectionFindings.housingCondition} | نیاز فوری: {log.inspectionFindings.immediateNeed}
                  </div>
                )}
              </div>

              <div className="text-left sm:text-right shrink-0 space-y-0.5 text-[11px] text-stone-500">
                <div className="font-semibold text-stone-800">{log.volunteerName}</div>
                <div className="font-mono">{log.timestamp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL 1: RECORD DELIVERY */}
      {activeDeliveryBeneficiary && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full border border-stone-200 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div>
                <h3 className="font-bold text-sm text-stone-900">ثبت تحویل بسته خدمت در محل</h3>
                <span className="text-xs text-stone-500">
                  پرونده {activeDeliveryBeneficiary.familyCode} — {activeDeliveryBeneficiary.headName}
                </span>
              </div>
              <button 
                onClick={() => setActiveDeliveryBeneficiary(null)}
                className="text-stone-400 hover:text-stone-600 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmDelivery} className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-700 font-bold mb-1.5">نوع خدمت یا بسته تحویلی:</label>
                <select
                  value={deliveryType}
                  onChange={(e) => setDeliveryType(e.target.value as any)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 text-xs text-stone-900 focus:outline-teal-600"
                >
                  <option value="meat_package">🥩 بسته گوشت گرم قربانی (بسته‌بندی ۲ کیلویی)</option>
                  <option value="hot_food">🍲 پرس غذای گرم و چلوگوشت متبرک</option>
                  <option value="bread_ration">🥖 بن یا سهمیه نان صلواتی نانوایی</option>
                  <option value="grocery_basket">📦 بسته کامل معیشتی (برنج، روغن، ماکارونی، حبوبات)</option>
                  <option value="medical_aid">💊 کمک‌هزینه دارو و شیرخشک</option>
                </select>
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1.5">تعداد یا مقدار بسته:</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    min="1"
                    max="50"
                    value={deliveryQuantity}
                    onChange={(e) => setDeliveryQuantity(Number(e.target.value))}
                    className="w-24 bg-stone-50 border border-stone-300 rounded-xl p-2.5 text-xs text-center font-mono font-bold"
                  />
                  <span className="text-stone-500">واحد (بسته / پرس)</span>
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1.5">یادداشت تحویل‌دهنده میدانی:</label>
                <textarea
                  rows={2}
                  value={deliveryNote}
                  onChange={(e) => setDeliveryNote(e.target.value)}
                  placeholder="نکات تحویل، همراهی معتمد روستا..."
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2 text-xs text-stone-800"
                ></textarea>
              </div>

              <div className="bg-emerald-50 text-emerald-900 p-3 rounded-xl border border-emerald-200 text-[11px] leading-relaxed">
                * با زدن دکمه تایید، این تحویل بلافاصله در تاریخچه پرونده خانوار و دفتر مرکزی قرارگاه ثبت می‌شود.
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  تأیید و ثبت در پایگاه داده کاشمر
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDeliveryBeneficiary(null)}
                  className="px-4 bg-stone-200 hover:bg-stone-300 text-stone-700 font-semibold py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: FIELD INSPECTION & STATUS REPORT */}
      {activeInspectionBeneficiary && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-xs overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full border border-stone-200 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div>
                <h3 className="font-bold text-sm text-stone-900">ثبت گزارش پایش و بازرسی میدانی</h3>
                <span className="text-xs text-stone-500">
                  پرونده {activeInspectionBeneficiary.familyCode} — {activeInspectionBeneficiary.headName}
                </span>
              </div>
              <button 
                onClick={() => setActiveInspectionBeneficiary(null)}
                className="text-stone-400 hover:text-stone-600 text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleConfirmInspection} className="space-y-4 text-xs">
              <div>
                <label className="block text-stone-700 font-bold mb-1">وضعیت مسکن و سکونت خانوار:</label>
                <input
                  type="text"
                  value={inspectionHousing}
                  onChange={(e) => setInspectionHousing(e.target.value)}
                  placeholder="مثال: خشت و گل، سقف ایزوگام نشده، رطوبت..."
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 text-xs text-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">مهم‌ترین نیاز فوری تشخیص داده شده:</label>
                <input
                  type="text"
                  value={inspectionImmediateNeed}
                  onChange={(e) => setInspectionImmediateNeed(e.target.value)}
                  placeholder="مثال: هزینه آزمایش و داروی بیمار، سوخت زمستانه، کیف و کفش دانش‌آموز..."
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 text-xs text-stone-900"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">تغییر سطح اولویت نیازمندی خانوار:</label>
                <select
                  value={inspectionNewLevel}
                  onChange={(e) => setInspectionNewLevel(e.target.value as any)}
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 text-xs text-stone-900 font-bold"
                >
                  <option value="critical">🔴 بحرانی (نیازمند رسیدگی فوری در اولین توزیع)</option>
                  <option value="high">🟡 اولویت بالا</option>
                  <option value="medium">🟢 اولویت متوسط</option>
                </select>
              </div>

              <div>
                <label className="block text-stone-700 font-bold mb-1">شرح تکمیلی بازرس میدانی:</label>
                <textarea
                  rows={2}
                  value={inspectionDetailedNote}
                  onChange={(e) => setInspectionDetailedNote(e.target.value)}
                  placeholder="سایر جزییات، وضعیت اشتغال سرپرست و..."
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2 text-xs text-stone-800"
                ></textarea>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-stone-900 hover:bg-stone-800 text-white font-bold py-2.5 rounded-xl transition-all shadow-md cursor-pointer"
                >
                  ثبت رسمی گزارش در سامانه مدیریت کاشمر
                </button>
                <button
                  type="button"
                  onClick={() => setActiveInspectionBeneficiary(null)}
                  className="px-4 bg-stone-200 hover:bg-stone-300 text-stone-700 font-semibold py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  انصراف
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
