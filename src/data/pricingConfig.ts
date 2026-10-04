import { DynamicPricingConfig, FieldDeliveryLog } from '../types';

export const DEFAULT_PRICING_CONFIG: DynamicPricingConfig = {
  qorbaniSharePrice: 1500000,
  qorbaniWholePrice: 12000000,
  liveSheepKgRate: 240000,
  aqiqahWholePrice: 12500000,
  nanMehrbaniSharePrice: 50000,
  sofrehWeeklyPrice: 85000,
  eftariRamazanPrice: 65000,
  ghadirPrice: 95000,
  amvatSofrehPrice: 85000,
  kaffarahUnintentional: 20000,
  kaffarahIntentional: 1200000,
  fitrahWheat: 75000,
  fitrahRice: 280000,
};

export const INITIAL_FIELD_LOGS: FieldDeliveryLog[] = [
  {
    id: "log-1",
    beneficiaryId: "ben-101",
    familyCode: "KSH-FAD-01",
    headName: "فاطمه رضایی (سرپرست ۳ فرزند یتیم)",
    district: "روستای فدافن کاشمر",
    serviceType: "meat_package",
    quantity: 1,
    volunteerName: "برادر حسینی (تیم اعزامی شماره ۲ کاشمر)",
    timestamp: "۱۴۰۳/۱۱/۰۷ - ساعت ۱۸:۳۰",
    notes: "تحویل بسته گوشت گرم گوسفندی قربانی اول ماه رجب + شیرخشک کودک.",
    inspectionFindings: {
      housingCondition: "خشت و گلی - نیازمند ایزوگام سقف قبل از بارش",
      immediateNeed: "نیاز به پزشک اطفال و مکمل تغذیه",
      needLevelChangedTo: "critical"
    }
  },
  {
    id: "log-2",
    beneficiaryId: "ben-102",
    familyCode: "KSH-QUZ-02",
    headName: "غلامرضا اسماعیلی (ازکارافتاده و دارای بیمار خاص)",
    district: "روستای قوژد کاشمر",
    serviceType: "hot_food",
    quantity: 5,
    volunteerName: "برادر رضازاده (تیم جهادی پایگاه قوژد)",
    timestamp: "۱۴۰۳/۱۱/۰۳ - ساعت ۲۰:۱۵",
    notes: "توزیع غذای گرم متبرک شب جمعه + تحویل داروی انسولین.",
    inspectionFindings: {
      housingCondition: "استیجاری در حاشیه روستا",
      immediateNeed: "هزینه آزمایش‌های بیمار دیابتی",
      needLevelChangedTo: "critical"
    }
  },
  {
    id: "log-3",
    beneficiaryId: "ben-103",
    familyCode: "KSH-TAR-03",
    headName: "صغری مرادی (مادر سرپرست خانوار)",
    district: "روستای تربقان کاشمر",
    serviceType: "bread_ration",
    quantity: 30,
    volunteerName: "خادمان نانوایی مهربانی تربقان",
    timestamp: "۱۴۰۳/۱۱/۰۴ - ساعت ۱۲:۰۰",
    notes: "تسویه کامل دفتر نسیه نانوایی روستای تربقان به مبلغ ۱,۵۰۰,۰۰۰ تومان و تحویل ژتون نان ماهانه.",
    inspectionFindings: {
      housingCondition: "مناسب",
      immediateNeed: "ثبت‌نام فرزند در کلاس تقویتی",
      needLevelChangedTo: "high"
    }
  }
];
