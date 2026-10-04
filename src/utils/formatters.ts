export const toPersianDigits = (val: number | string | undefined | null): string => {
  if (val === undefined || val === null) return '';
  const str = String(val);
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/[0-9]/g, (w) => persianDigits[+w]);
};

export const formatPersianNumber = (val: number | string | undefined | null): string => {
  if (val === undefined || val === null) return '';
  const num = typeof val === 'number' ? val : Number(val);
  if (isNaN(num)) return toPersianDigits(val);
  return toPersianDigits(num.toLocaleString('fa-IR'));
};

export const formatPersianCurrency = (val: number | undefined | null): string => {
  if (val === undefined || val === null) return '۰';
  return toPersianDigits(val.toLocaleString('fa-IR'));
};
