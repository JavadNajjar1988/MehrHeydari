import React, { useState } from 'react';
import { Beneficiary, PledgeTracking, FieldDeliveryLog, DynamicPricingConfig } from '../types';
import { KASHMAR_DISTRICTS_LIST } from '../data/beneficiariesData';
import { SAMPLE_TRACKINGS } from '../data/charityData';
import { DEFAULT_PRICING_CONFIG } from '../data/pricingConfig';
import { 
  Users, 
  Search, 
  Plus, 
  CheckCircle2, 
  MapPin, 
  Phone, 
  Package, 
  ShieldCheck, 
  CreditCard, 
  ArrowLeft, 
  Trash2, 
  Eye, 
  Utensils, 
  Send,
  Activity,
  Heart,
  LogOut,
  Sliders,
  History,
  RotateCcw,
  Check,
  Calculator,
  Flame,
  AlertCircle
} from 'lucide-react';

interface AdminPanelProps {
  beneficiaries: Beneficiary[];
  onUpdateBeneficiaries: React.Dispatch<React.SetStateAction<Beneficiary[]>>;
  pricingConfig: DynamicPricingConfig;
  onUpdatePricingConfig: (newConfig: DynamicPricingConfig) => void;
  fieldLogs: FieldDeliveryLog[];
  onBackToPublicSite: () => void;
  onOpenTrackerWithCode: (code?: string) => void;
  onLogout?: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  beneficiaries,
  onUpdateBeneficiaries,
  pricingConfig,
  onUpdatePricingConfig,
  fieldLogs,
  onBackToPublicSite,
  onOpenTrackerWithCode,
  onLogout
}) => {
  // Current admin tab
  const [activeAdminTab, setActiveAdminTab] = useState<'beneficiaries' | 'fieldLogs' | 'pricingSettings' | 'pledges' | 'overview'>('beneficiaries');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('همه مناطق و روستاهای کاشمر');
  const [selectedNeedLevel, setSelectedNeedLevel] = useState<string>('all');
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);

  // New beneficiary form state
  const [newHeadName, setNewHeadName] = useState<string>('');
  const [newNationalId, setNewNationalId] = useState<string>('');
  const [newPhone, setNewPhone] = useState<string>('');
  const [newFamilyCount, setNewFamilyCount] = useState<number>(4);
  const [newCategory, setNewCategory] = useState<Beneficiary['category']>('orphan');
  const [newDistrict, setNewDistrict] = useState<string>('روستای فدافن کاشمر');
  const [newAddress, setNewAddress] = useState<string>('');
  const [newNeedLevel, setNewNeedLevel] = useState<Beneficiary['needLevel']>('critical');
  const [newNotes, setNewNotes] = useState<string>('');

  // Pledges tracking management state
  const [trackings, setTrackings] = useState<Record<string, PledgeTracking>>(SAMPLE_TRACKINGS);
  const [selectedPledgeCode, setSelectedPledgeCode] = useState<string>('MH-9842');
  const [smsNotificationMsg, setSmsNotificationMsg] = useState<string | null>(null);

  // Dynamic Pricing Editable Form State
  const [editablePrices, setEditablePrices] = useState<DynamicPricingConfig>({ ...pricingConfig });
  const [priceSaveSuccess, setPriceSaveSuccess] = useState<boolean>(false);

  // Sync state if prop changes
  React.useEffect(() => {
    setEditablePrices({ ...pricingConfig });
  }, [pricingConfig]);

  // Filtered beneficiaries
  const filteredBeneficiaries = beneficiaries.filter(b => {
    const matchesSearch = 
      b.headName.includes(searchQuery) ||
      b.nationalId.includes(searchQuery) ||
      b.phone.includes(searchQuery) ||
      b.familyCode.includes(searchQuery);

    const matchesDistrict = 
      selectedDistrict === 'همه مناطق و روستاهای کاشمر' || 
      b.district === selectedDistrict;

    const matchesNeed = 
      selectedNeedLevel === 'all' || 
      b.needLevel === selectedNeedLevel;

    return matchesSearch && matchesDistrict && matchesNeed;
  });

  // Handle adding new beneficiary
  const handleCreateBeneficiary = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHeadName.trim()) return;

    const newCode = `KSH-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRecord: Beneficiary = {
      id: `ben-${Date.now()}`,
      familyCode: newCode,
      headName: newHeadName.trim(),
      nationalId: newNationalId.trim() || '089-------',
      phone: newPhone.trim() || '0915-------',
      familyMembersCount: newFamilyCount,
      category: newCategory,
      district: newDistrict,
      address: newAddress.trim() || 'کاشمر، آدرس ثبت نشده',
      needLevel: newNeedLevel,
      receivedPackagesCount: 0,
      lastReceivedDate: 'تاکنون دریافت نکرده',
      notes: newNotes.trim() || 'پرونده جدید؛ بررسی میدانی اولیه انجام شده است.',
      isInspected: true
    };

    onUpdateBeneficiaries(prev => [newRecord, ...prev]);
    setIsAddModalOpen(false);
    setNewHeadName('');
    setNewNationalId('');
    setNewPhone('');
    setNewAddress('');
    setNewNotes('');
  };

  // Handle allocating package to a beneficiary
  const handleAllocatePackage = (benId: string) => {
    const nowJalali = '۱۴۰۳/۱۱/۰۸';
    onUpdateBeneficiaries(prev => prev.map(b => {
      if (b.id === benId) {
        return {
          ...b,
          receivedPackagesCount: b.receivedPackagesCount + 1,
          lastReceivedDate: nowJalali
        };
      }
      return b;
    }));
  };

  // Delete beneficiary
  const handleDeleteBeneficiary = (benId: string) => {
    if (window.confirm('آیا از حذف این پرونده مددجو از سامانه مطمئن هستید؟')) {
      onUpdateBeneficiaries(prev => prev.filter(b => b.id !== benId));
    }
  };

  // Update tracking step for a pledge
  const handleUpdatePledgeStep = (code: string, newStep: number) => {
    setTrackings(prev => {
      const current = prev[code];
      if (!current) return prev;

      const updatedSteps = current.steps.map(s => ({
        ...s,
        completed: s.step <= newStep
      }));

      return {
        ...prev,
        [code]: {
          ...current,
          currentStep: newStep,
          steps: updatedSteps
        }
      };
    });

    setSmsNotificationMsg(`پیامک به‌روزرسانی وضعیت نذر ${code} (مرحله ${newStep} از ۵) به خیر ارسال شد.`);
    setTimeout(() => setSmsNotificationMsg(null), 4000);
  };

  // Save updated prices
  const handleSavePrices = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdatePricingConfig(editablePrices);
    setPriceSaveSuccess(true);
    setTimeout(() => setPriceSaveSuccess(false), 3500);
  };

  // Reset to factory defaults
  const handleResetDefaults = () => {
    if (window.confirm('آیا مایلید تمام نرخ‌ها به مقادیر پیش‌فرض مصوب قرارگاه بازگردند؟')) {
      setEditablePrices({ ...DEFAULT_PRICING_CONFIG });
      onUpdatePricingConfig({ ...DEFAULT_PRICING_CONFIG });
      setPriceSaveSuccess(true);
      setTimeout(() => setPriceSaveSuccess(false), 3500);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Top Admin Header Bar */}
      <div className="bg-stone-900 text-white rounded-2xl p-5 sm:p-6 border border-stone-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-xs font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
              قرارگاه جهادی مهر حیدری شهرستان کاشمر
            </span>
          </div>
          <h2 className="text-xl font-black">
            سامانه جامع مدیریت عملیات، نذورات، نرخ‌ها و دیتابیس محرومین کاشمر
          </h2>
          <p className="text-xs text-stone-400">
            ثبت پرونده خانواده‌های تحت پوشش، نظارت بر ذبح در کشتارگاه کاشمر و اصلاح قیمت‌های ویجت‌های عمومی
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onBackToPublicSite}
            className="flex items-center gap-1.5 bg-stone-800 hover:bg-stone-700 text-white text-xs font-bold px-3.5 py-2.5 rounded-xl border border-stone-700 transition-all cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-4 h-4 text-emerald-400" />
            <span>مشاهده پلتفرم عمومی</span>
          </button>

          {onLogout && (
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800/80 text-xs font-bold px-3.5 py-2.5 rounded-xl transition-all cursor-pointer shadow-xs"
              title="خروج کامل از حساب مدیریت و قفل پنل"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>خروج از حساب</span>
            </button>
          )}
        </div>
      </div>

      {/* Admin Tab Switcher */}
      <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-3">
        <button
          onClick={() => setActiveAdminTab('beneficiaries')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeAdminTab === 'beneficiaries'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>دیتابیس محرومین تحت حمایت ({beneficiaries.length} خانوار)</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('fieldLogs')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeAdminTab === 'fieldLogs'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
          }`}
        >
          <History className="w-4 h-4" />
          <span>گزارش مراجعات و بازرسی‌های میدانی ({fieldLogs.length})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('pricingSettings')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeAdminTab === 'pricingSettings'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
          }`}
        >
          <Sliders className="w-4 h-4 text-amber-400" />
          <span>تنظیمات نرخ‌ها و ویجت‌های هوشمند</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('pledges')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeAdminTab === 'pledges'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>مدیریت مراحل ذبح و رهگیری ({Object.keys(trackings).length})</span>
        </button>

        <button
          onClick={() => setActiveAdminTab('overview')}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
            activeAdminTab === 'overview'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
          }`}
        >
          <Activity className="w-4 h-4" />
          <span>داشبورد آماری قرارگاه</span>
        </button>
      </div>

      {/* SMS notification toast */}
      {smsNotificationMsg && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-between animate-fadeIn">
          <div className="flex items-center gap-2">
            <Send className="w-4 h-4 text-emerald-600" />
            <span>{smsNotificationMsg}</span>
          </div>
          <span className="text-[10px] text-emerald-700">سامانه پیامک فعال</span>
        </div>
      )}

      {/* TAB 1: BENEFICIARIES DATABASE */}
      {activeAdminTab === 'beneficiaries' && (
        <div className="space-y-5">
          {/* Controls: Search, District Filter, Add Button */}
          <div className="bg-white p-4 sm:p-5 rounded-2xl border border-stone-200 shadow-xs flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-stone-400 absolute right-3 top-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو بر اساس نام سرپرست، کدملی، شماره تماس یا کد پرونده..."
                className="w-full bg-stone-50 border border-stone-300 rounded-xl pr-9 pl-3 py-2 text-xs text-stone-800 focus:outline-emerald-600 focus:bg-white"
              />
            </div>

            {/* District Filter */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
              <select
                value={selectedDistrict}
                onChange={(e) => setSelectedDistrict(e.target.value)}
                className="bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-700 focus:outline-emerald-600"
              >
                {KASHMAR_DISTRICTS_LIST.map((dist, idx) => (
                  <option key={idx} value={dist}>{dist}</option>
                ))}
              </select>

              <select
                value={selectedNeedLevel}
                onChange={(e) => setSelectedNeedLevel(e.target.value)}
                className="bg-stone-50 border border-stone-300 rounded-xl px-3 py-2 text-xs text-stone-700 focus:outline-emerald-600"
              >
                <option value="all">همه سطوح اولویت</option>
                <option value="critical">اولویت بحرانی (ایتام/بیمار)</option>
                <option value="high">اولویت بالا</option>
                <option value="medium">اولویت متوسط</option>
              </select>

              <button
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2 rounded-xl transition-colors shrink-0 shadow-xs cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>ثبت پرونده خانوار جدید</span>
              </button>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="bg-white p-3.5 rounded-xl border border-stone-200">
              <span className="text-stone-500 block">کل خانوارهای پرونده‌دار کاشمر:</span>
              <span className="text-lg font-black font-mono text-stone-900">{beneficiaries.length} خانوار</span>
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-stone-200">
              <span className="text-stone-500 block">خانواده‌های دارای ایتام:</span>
              <span className="text-lg font-black font-mono text-rose-700">
                {beneficiaries.filter(b => b.category === 'orphan').length} پرونده
              </span>
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-stone-200">
              <span className="text-stone-500 block">بیماران خاص و صعب‌العلاج:</span>
              <span className="text-lg font-black font-mono text-amber-700">
                {beneficiaries.filter(b => b.category === 'disabled_illness').length} پرونده
              </span>
            </div>
            <div className="bg-white p-3.5 rounded-xl border border-stone-200">
              <span className="text-stone-500 block">مجموع بسته‌های تحویلی:</span>
              <span className="text-lg font-black font-mono text-emerald-700">
                {beneficiaries.reduce((acc, b) => acc + b.receivedPackagesCount, 0)} بسته گوشت/غذا
              </span>
            </div>
          </div>

          {/* Beneficiaries Table */}
          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-stone-100/80 text-stone-700 font-bold border-b border-stone-200">
                  <tr>
                    <th className="p-3.5">کد پرونده</th>
                    <th className="p-3.5">نام سرپرست و مشخصات</th>
                    <th className="p-3.5">وضعیت سرپرستی</th>
                    <th className="p-3.5">منطقه / روستای کاشمر</th>
                    <th className="p-3.5">عائله</th>
                    <th className="p-3.5">سطح اولویت</th>
                    <th className="p-3.5">تعداد بسته‌های دریافتی</th>
                    <th className="p-3.5">آخرین تحویل</th>
                    <th className="p-3.5 text-center">عملیات توزیع</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-800">
                  {filteredBeneficiaries.map((b) => (
                    <tr key={b.id} className="hover:bg-stone-50/80 transition-colors">
                      <td className="p-3.5 font-mono font-bold text-emerald-800">{b.familyCode}</td>
                      <td className="p-3.5 space-y-0.5">
                        <div className="font-bold text-stone-900">{b.headName}</div>
                        <div className="text-[11px] text-stone-400 font-mono flex items-center gap-2">
                          <span>کدملی: {b.nationalId}</span>
                          <span>·</span>
                          <span className="flex items-center gap-1">
                            <Phone className="w-3 h-3 text-stone-400" />
                            {b.phone}
                          </span>
                        </div>
                      </td>
                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                          b.category === 'orphan' ? 'bg-rose-100 text-rose-800' :
                          b.category === 'female_headed' ? 'bg-purple-100 text-purple-800' :
                          b.category === 'disabled_illness' ? 'bg-amber-100 text-amber-800' :
                          'bg-stone-100 text-stone-700'
                        }`}>
                          {b.category === 'orphan' ? 'ایتام' :
                           b.category === 'female_headed' ? 'زن سرپرست' :
                           b.category === 'disabled_illness' ? 'بیمار خاص' :
                           b.category === 'elderly' ? 'سالمند تنها' : 'کارگر فصلی'}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <div className="font-semibold text-stone-900 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{b.district}</span>
                        </div>
                        <div className="text-[11px] text-stone-500 max-w-xs truncate">{b.address}</div>
                      </td>
                      <td className="p-3.5 font-mono font-bold">{b.familyMembersCount} نفر</td>
                      <td className="p-3.5">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          b.needLevel === 'critical' ? 'bg-rose-50 text-rose-700 border border-rose-200' :
                          b.needLevel === 'high' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                          'bg-stone-100 text-stone-700'
                        }`}>
                          {b.needLevel === 'critical' ? 'بحرانی (فوری)' :
                           b.needLevel === 'high' ? 'اولویت بالا' : 'متوسط'}
                        </span>
                      </td>
                      <td className="p-3.5">
                        <span className="font-mono font-bold text-stone-900 bg-stone-100 px-2 py-0.5 rounded">
                          {b.receivedPackagesCount} نوبت
                        </span>
                      </td>
                      <td className="p-3.5 text-[11px] font-mono text-stone-600">{b.lastReceivedDate}</td>
                      <td className="p-3.5">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => handleAllocatePackage(b.id)}
                            title="ثبت تحویل بسته گوشت یا غذای گرم امروز"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                          >
                            <Package className="w-3.5 h-3.5" />
                            <span>ثبت تحویل</span>
                          </button>

                          <button
                            onClick={() => handleDeleteBeneficiary(b.id)}
                            title="حذف پرونده"
                            className="p-1.5 text-stone-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredBeneficiaries.length === 0 && (
              <div className="p-10 text-center text-stone-500 text-xs">
                موردی با مشخصات جستجو شده در بانک اطلاعات محرومین کاشمر یافت نشد.
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: FIELD VISITS & INSPECTION LOGS (NEW!) */}
      {activeAdminTab === 'fieldLogs' && (
        <div className="space-y-5">
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs flex items-center justify-between">
            <div>
              <h3 className="font-bold text-sm text-stone-900">
                دفتر ثبت زنده مراجعات و بازرسی‌های میدانی جهادگران در کاشمر
              </h3>
              <p className="text-xs text-stone-500 mt-0.5">
                کلیه تحویل‌ها و پایش‌های انجام شده توسط خودروهای اعزامی در روستاهای کاشمر به صورت لحظه‌ای در این دفتر درج می‌شود.
              </p>
            </div>

            <div className="bg-teal-50 text-teal-900 px-3 py-1.5 rounded-xl border border-teal-200 text-xs font-bold font-mono">
              {fieldLogs.length} گزارش ثبتی
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                  <tr>
                    <th className="p-3.5">کد پرونده</th>
                    <th className="p-3.5">نام خانوار و روستا</th>
                    <th className="p-3.5">نوع خدمت ارائه شده</th>
                    <th className="p-3.5">تعداد</th>
                    <th className="p-3.5">خادم جهادی ثبت‌کننده</th>
                    <th className="p-3.5">تاریخ و ساعت</th>
                    <th className="p-3.5">گزارش بازرسی و پایش مسکن</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-800">
                  {fieldLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-stone-50 transition-colors">
                      <td className="p-3.5 font-mono font-bold text-teal-800">{log.familyCode}</td>
                      <td className="p-3.5">
                        <div className="font-bold text-stone-900">{log.headName}</div>
                        <div className="text-[11px] text-stone-500">{log.district}</div>
                      </td>
                      <td className="p-3.5">
                        <span className="bg-emerald-50 text-emerald-800 px-2.5 py-1 rounded-lg border border-emerald-200 font-semibold text-[11px]">
                          {log.serviceType === 'meat_package' ? '🥩 بسته گوشت گرم قربانی' :
                           log.serviceType === 'hot_food' ? '🍲 پرس غذای گرم' :
                           log.serviceType === 'bread_ration' ? '🥖 بن نان صلواتی' :
                           log.serviceType === 'grocery_basket' ? '📦 بسته معیشتی کامل' :
                           log.serviceType === 'medical_aid' ? '💊 کمک‌هزینه دارو' : '📝 صرفاً پایش و بازرسی'}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono font-bold text-stone-900">{log.quantity}</td>
                      <td className="p-3.5 font-medium text-stone-700">{log.volunteerName}</td>
                      <td className="p-3.5 font-mono text-stone-500 text-[11px]">{log.timestamp}</td>
                      <td className="p-3.5 text-stone-600 leading-relaxed max-w-sm">
                        <div>{log.notes}</div>
                        {log.inspectionFindings && (
                          <div className="text-[10px] text-amber-800 bg-amber-50 p-1.5 rounded mt-1 border border-amber-200">
                            <strong>مسکن:</strong> {log.inspectionFindings.housingCondition} | <strong>نیاز فوری:</strong> {log.inspectionFindings.immediateNeed}
                          </div>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: DYNAMIC PRICING SETTINGS (NEW FEATURE!) */}
      {activeAdminTab === 'pricingSettings' && (
        <form onSubmit={handleSavePrices} className="space-y-6">
          <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <Sliders className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-base text-stone-900">
                  تنظیمات نرخ‌ها، قیمت‌های پایه و ویجت‌های هوشمند نذورات
                </h3>
              </div>
              <p className="text-xs text-stone-500 mt-0.5">
                تغییرات اعمال‌شده در این بخش فوراً روی ویجت قربانی، ۵ طرح سفره و اطعام، و ماشین‌حساب شرعی سایت عمومی منعکس می‌شود.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleResetDefaults}
                className="flex items-center gap-1.5 text-xs text-stone-600 bg-stone-100 hover:bg-stone-200 px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>بازنشانی به نرخ‌های پایه</span>
              </button>

              <button
                type="submit"
                className="flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-5 py-2.5 rounded-xl shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <Check className="w-4 h-4" />
                <span>ذخیره و اعمال بر ویجت‌ها</span>
              </button>
            </div>
          </div>

          {priceSaveSuccess && (
            <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>کلیه نرخ‌های جدید با موفقیت ذخیره شدند و روی تمامی ویجت‌های عمومی سامانه کاشمر اعمال گردیدند.</span>
            </div>
          )}

          {/* 3 Categories Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Box 1: Qorbani & Aqiqah Widget Settings */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                <Flame className="w-4 h-4 text-rose-600" />
                <h4 className="font-bold text-xs text-stone-900">۱. نرخ‌های ویجت قربانی و عقیقه کاشمر</h4>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    قیمت هر سهم قربانی اول ماه (تومان):
                  </label>
                  <input
                    type="number"
                    step="10000"
                    value={editablePrices.qorbaniSharePrice}
                    onChange={(e) => setEditablePrices({ ...editablePrices, qorbaniSharePrice: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                  <span className="text-[11px] text-stone-400 mt-0.5 block">
                    معادل {editablePrices.qorbaniSharePrice.toLocaleString('fa-IR')} تومان
                  </span>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    قیمت کل نذر یک راس دام کامل (تومان):
                  </label>
                  <input
                    type="number"
                    step="50000"
                    value={editablePrices.qorbaniWholePrice}
                    onChange={(e) => setEditablePrices({ ...editablePrices, qorbaniWholePrice: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                  <span className="text-[11px] text-stone-400 mt-0.5 block">
                    معادل {editablePrices.qorbaniWholePrice.toLocaleString('fa-IR')} تومان
                  </span>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    نرخ روز هر کیلوگرم دام زنده در کاشمر (تومان):
                  </label>
                  <input
                    type="number"
                    step="5000"
                    value={editablePrices.liveSheepKgRate}
                    onChange={(e) => setEditablePrices({ ...editablePrices, liveSheepKgRate: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                  <span className="text-[11px] text-stone-400 mt-0.5 block">
                    مبنای محاسبه در ماشین‌حساب وزن دام: هر کیلو {editablePrices.liveSheepKgRate.toLocaleString('fa-IR')} تومان
                  </span>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    قیمت کل عقیقه با آداب کامل شرعی (تومان):
                  </label>
                  <input
                    type="number"
                    step="50000"
                    value={editablePrices.aqiqahWholePrice}
                    onChange={(e) => setEditablePrices({ ...editablePrices, aqiqahWholePrice: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                </div>
              </div>
            </div>

            {/* Box 2: Sofreh & Feeding Initiatives Settings */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                <Utensils className="w-4 h-4 text-amber-600" />
                <h4 className="font-bold text-xs text-stone-900">۲. نرخ‌های ۵ طرح سفره و اطعام کاشمر</h4>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    هر پرس غذای گرم سفره‌های هفتگی مساجد (تومان):
                  </label>
                  <input
                    type="number"
                    step="5000"
                    value={editablePrices.sofrehWeeklyPrice}
                    onChange={(e) => setEditablePrices({ ...editablePrices, sofrehWeeklyPrice: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                  <span className="text-[11px] text-stone-400 mt-0.5 block">
                    {editablePrices.sofrehWeeklyPrice.toLocaleString('fa-IR')} تومان / پرس
                  </span>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    هر بسته افطاری و شام گرم ماه رمضان (تومان):
                  </label>
                  <input
                    type="number"
                    step="5000"
                    value={editablePrices.eftariRamazanPrice}
                    onChange={(e) => setEditablePrices({ ...editablePrices, eftariRamazanPrice: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    قیمت هر سهم نان مهربانی صلواتی (تومان):
                  </label>
                  <input
                    type="number"
                    step="5000"
                    value={editablePrices.nanMehrbaniSharePrice}
                    onChange={(e) => setEditablePrices({ ...editablePrices, nanMehrbaniSharePrice: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    هر پرس چلوگوشت اطعام عید غدیر (تومان):
                  </label>
                  <input
                    type="number"
                    step="5000"
                    value={editablePrices.ghadirPrice}
                    onChange={(e) => setEditablePrices({ ...editablePrices, ghadirPrice: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    هر پرس سفره احسان و خیرات اموات (تومان):
                  </label>
                  <input
                    type="number"
                    step="5000"
                    value={editablePrices.amvatSofrehPrice}
                    onChange={(e) => setEditablePrices({ ...editablePrices, amvatSofrehPrice: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                </div>
              </div>
            </div>

            {/* Box 3: Religious Calculator Dues Settings */}
            <div className="bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4">
              <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
                <Calculator className="w-4 h-4 text-emerald-600" />
                <h4 className="font-bold text-xs text-stone-900">۳. مبالغ ماشین‌حساب شرعی و وجوهات</h4>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    کفاره روزه غیرعمد (عذری) هر روز (تومان):
                  </label>
                  <input
                    type="number"
                    step="1000"
                    value={editablePrices.kaffarahUnintentional}
                    onChange={(e) => setEditablePrices({ ...editablePrices, kaffarahUnintentional: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                  <span className="text-[11px] text-stone-400 mt-0.5 block">
                    مصوب مراجع: {editablePrices.kaffarahUnintentional.toLocaleString('fa-IR')} تومان
                  </span>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    کفاره روزه عمد هر روز (تومان):
                  </label>
                  <input
                    type="number"
                    step="50000"
                    value={editablePrices.kaffarahIntentional}
                    onChange={(e) => setEditablePrices({ ...editablePrices, kaffarahIntentional: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                  <span className="text-[11px] text-stone-400 mt-0.5 block">
                    اطعام ۶۰ فقیر: {editablePrices.kaffarahIntentional.toLocaleString('fa-IR')} تومان
                  </span>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    زکات فطره گندم هر نفر (تومان):
                  </label>
                  <input
                    type="number"
                    step="5000"
                    value={editablePrices.fitrahWheat}
                    onChange={(e) => setEditablePrices({ ...editablePrices, fitrahWheat: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    زکات فطره برنج هر نفر (تومان):
                  </label>
                  <input
                    type="number"
                    step="10000"
                    value={editablePrices.fitrahRice}
                    onChange={(e) => setEditablePrices({ ...editablePrices, fitrahRice: Number(e.target.value) })}
                    className="w-full bg-stone-50 border border-stone-300 rounded-xl p-2.5 font-mono font-bold text-stone-900 focus:outline-emerald-600"
                  />
                </div>
              </div>
            </div>
          </div>
        </form>
      )}

      {/* TAB 4: PLEDGES & TRACKING MANAGEMENT */}
      {activeAdminTab === 'pledges' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* List of Pledges */}
          <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-stone-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-bold text-sm text-stone-900">نذورات و ذبح‌های در جریان کاشمر</h3>
              <span className="text-[11px] text-stone-500">{Object.keys(trackings).length} مورد فعال</span>
            </div>

            <div className="space-y-2.5">
              {Object.values(trackings).map((p) => {
                const isSelected = selectedPledgeCode === p.trackingCode;
                return (
                  <button
                    key={p.trackingCode}
                    onClick={() => setSelectedPledgeCode(p.trackingCode)}
                    className={`w-full text-right p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col gap-1.5 ${
                      isSelected
                        ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-500/20 shadow-xs'
                        : 'bg-stone-50 hover:bg-stone-100 border-stone-200'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-bold text-emerald-800">{p.trackingCode}</span>
                      <span className="font-bold text-stone-900">{p.donorName}</span>
                    </div>

                    <div className="text-[11px] text-stone-600 line-clamp-1">{p.intentTitle}</div>

                    <div className="flex items-center justify-between text-[11px] pt-1 text-stone-500 border-t border-stone-200/60">
                      <span>مرحله فعلی: <strong>{p.currentStep} از ۵</strong></span>
                      <span className="font-mono">{p.amount.toLocaleString('fa-IR')} تومان</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Pledge Status Manager */}
          {trackings[selectedPledgeCode] && (
            <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-stone-200 shadow-xs space-y-5">
              <div className="flex items-start justify-between border-b border-stone-100 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-base text-emerald-800">
                      {trackings[selectedPledgeCode].trackingCode}
                    </span>
                    <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-900">
                      {trackings[selectedPledgeCode].donorName}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-stone-800 mt-1">
                    {trackings[selectedPledgeCode].intentTitle}
                  </h4>
                  <p className="text-xs text-stone-500 mt-0.5">
                    محل هدف در کاشمر: <strong>{trackings[selectedPledgeCode].beneficiaryLocation}</strong>
                  </p>
                </div>

                <button
                  onClick={() => onOpenTrackerWithCode(selectedPledgeCode)}
                  className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg border border-emerald-200 font-semibold transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>مشاهده نمای خیر</span>
                </button>
              </div>

              {/* Step Control Buttons */}
              <div className="space-y-3">
                <span className="text-xs font-bold text-stone-800 block">
                  به‌روزرسانی گام‌به‌گام فرآیند اجرایی (کشتارگاه و توزیع کاشمر):
                </span>

                <div className="space-y-2">
                  {trackings[selectedPledgeCode].steps.map((st) => (
                    <div
                      key={st.step}
                      className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 ${
                        st.completed
                          ? 'bg-emerald-50/80 border-emerald-300'
                          : 'bg-stone-50 border-stone-200'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                          st.completed ? 'bg-emerald-600 text-white' : 'bg-stone-300 text-stone-700'
                        }`}>
                          {st.step}
                        </div>
                        <div>
                          <div className={`text-xs font-bold ${st.completed ? 'text-emerald-950' : 'text-stone-700'}`}>
                            {st.title}
                          </div>
                          <div className="text-[11px] text-stone-500">{st.description}</div>
                        </div>
                      </div>

                      <div className="shrink-0 flex items-center gap-2">
                        {st.completed ? (
                          <span className="text-emerald-700 font-bold text-xs flex items-center gap-1">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>تکمیل شد</span>
                          </span>
                        ) : (
                          <button
                            onClick={() => handleUpdatePledgeStep(selectedPledgeCode, st.step)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                          >
                            تأیید و ارسال پیامک
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: OVERVIEW DASHBOARD */}
      {activeAdminTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-1">
              <span className="text-xs text-stone-500">مجموع قربانی و عقیقه انجام شده:</span>
              <div className="text-2xl font-black font-mono text-emerald-800">۱۴۸ راس گوسفند</div>
              <span className="text-[11px] text-stone-400">در کشتارگاه بهداشتی شهرستان کاشمر</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-1">
              <span className="text-xs text-stone-500">پرس‌های غذای گرم توزیع‌شده:</span>
              <div className="text-2xl font-black font-mono text-amber-700">۱۸,۵۰۰ پرس</div>
              <span className="text-[11px] text-stone-400">در حسینیه‌ها، مساجد و منازل روستایی</span>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-1">
              <span className="text-xs text-stone-500">نان صلواتی و تسویه دفتری:</span>
              <div className="text-2xl font-black font-mono text-stone-900">۹۴ دفتر نسیه</div>
              <span className="text-[11px] text-stone-400">در نانوایی‌های محلات حاشیه کاشمر</span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
            <h3 className="font-bold text-sm text-stone-900">دستورالعمل نظارت شرعی و بهداشتی قرارگاه کاشمر</h3>
            <ul className="text-xs text-stone-600 space-y-2 leading-relaxed">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                <span>دام‌ها منحصراً از دامداران بومی شهرستان کاشمر خریداری شده و پیش از ذبح مورد معاینه دامپزشک قرار می‌گیرند.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                <span>در نذورات عقیقه، دعای شرعی به نام طفل قرائت شده و استخوان‌ها بدون شکستن تفکیک می‌شوند.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 mt-1.5 shrink-0"></span>
                <span>توزیع بسته‌ها بدون هرگونه فیلم‌برداری از چهره مددجویان و با حفظ کامل عزت نفس آنان انجام می‌پذیرد.</span>
              </li>
            </ul>
          </div>
        </div>
      )}

      {/* MODAL: ADD BENEFICIARY */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs overflow-y-auto animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 max-w-lg w-full border border-stone-200 shadow-2xl space-y-4 my-8">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-sm text-stone-900">ثبت پرونده خانوار نیازمند در شهرستان کاشمر</h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-stone-400 hover:text-stone-600 text-sm font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateBeneficiary} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-stone-700 font-bold mb-1">نام و نام خانوادگی سرپرست خانوار:</label>
                <input
                  type="text"
                  required
                  value={newHeadName}
                  onChange={(e) => setNewHeadName(e.target.value)}
                  placeholder="مثال: زهرا مرادی (مادر سرپرست ۳ فرزند)"
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5 text-xs text-stone-800 focus:outline-emerald-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-medium mb-1">کدملی سرپرست:</label>
                  <input
                    type="text"
                    value={newNationalId}
                    onChange={(e) => setNewNationalId(e.target.value)}
                    placeholder="0890123456"
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5 text-xs text-stone-800 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 font-medium mb-1">شماره تماس همراه:</label>
                  <input
                    type="text"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="09153810000"
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5 text-xs text-stone-800 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-medium mb-1">وضعیت سرپرستی:</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as any)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5 text-xs text-stone-800"
                  >
                    <option value="orphan">خانواده دارای ایتام</option>
                    <option value="female_headed">زن سرپرست خانوار</option>
                    <option value="disabled_illness">بیمار خاص و صعب‌العلاج</option>
                    <option value="seasonal_worker">کارگر فصلی و کم‌درآمد</option>
                    <option value="elderly">سالمند تنها و ناتوان</option>
                  </select>
                </div>

                <div>
                  <label className="block text-stone-700 font-medium mb-1">تعداد اعضای خانواده (عائله):</label>
                  <input
                    type="number"
                    min="1"
                    max="15"
                    value={newFamilyCount}
                    onChange={(e) => setNewFamilyCount(Number(e.target.value))}
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5 text-xs text-stone-800 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-medium mb-1">منطقه یا روستای کاشمر:</label>
                  <select
                    value={newDistrict}
                    onChange={(e) => setNewDistrict(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5 text-xs text-stone-800"
                  >
                    {KASHMAR_DISTRICTS_LIST.filter(d => d !== 'همه مناطق و روستاهای کاشمر').map((d, i) => (
                      <option key={i} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-stone-700 font-medium mb-1">سطح نیازمندی و اولویت:</label>
                  <select
                    value={newNeedLevel}
                    onChange={(e) => setNewNeedLevel(e.target.value as any)}
                    className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5 text-xs text-stone-800"
                  >
                    <option value="critical">بحرانی (اولویت اول فوری)</option>
                    <option value="high">بالا</option>
                    <option value="medium">متوسط</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-1">آدرس دقیق در روستا/محله کاشمر:</label>
                <input
                  type="text"
                  value={newAddress}
                  onChange={(e) => setNewAddress(e.target.value)}
                  placeholder="مثال: روستای فدافن، کوچه شهید حسینی، پلاک ۱۲"
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2.5 text-xs text-stone-800"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-medium mb-1">یادداشت کارشناس تحقیق میدانی:</label>
                <textarea
                  rows={2}
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  placeholder="نکات خاص پزشکی، تعداد دانش‌آموز، وضعیت مسکن..."
                  className="w-full bg-stone-50 border border-stone-300 rounded-lg p-2 text-xs text-stone-800"
                ></textarea>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  ثبت پرونده در دیتابیس کاشمر
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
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
