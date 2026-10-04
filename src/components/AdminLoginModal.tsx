import React, { useState } from 'react';
import { 
  Lock, 
  User, 
  KeyRound, 
  ShieldCheck, 
  X, 
  ArrowLeft, 
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles
} from 'lucide-react';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({
  isOpen,
  onClose,
  onLoginSuccess
}) => {
  if (!isOpen) return null;

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setIsLoading(true);

    setTimeout(() => {
      // Demo authentication accepting standard credentials
      const validUsers = ['admin', 'kashmar', 'jahadi', 'modir'];
      const validPass = ['123456', 'admin', 'kashmar1403', '1234'];

      const isUserValid = validUsers.includes(username.trim().toLowerCase());
      const isPassValid = validPass.includes(password.trim());

      if ((isUserValid && isPassValid) || (username.trim() === 'admin' && password.trim() === '123456')) {
        setIsLoading(false);
        onLoginSuccess();
      } else {
        setIsLoading(false);
        setErrorMessage('نام کاربری یا رمز عبور اشتباه است. (می‌توانید از دکمه ورود سریع تستی استفاده کنید)');
      }
    }, 500);
  };

  const handleQuickLogin = (demoUser: string, demoPass: string) => {
    setUsername(demoUser);
    setPassword(demoPass);
    setErrorMessage(null);
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onLoginSuccess();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-stone-200 overflow-hidden my-8">
        {/* Top Header Background */}
        <div className="bg-gradient-to-br from-stone-900 via-emerald-950 to-stone-900 text-white p-6 text-center relative overflow-hidden">
          <button
            onClick={onClose}
            className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-stone-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-14 h-14 rounded-2xl bg-emerald-600/30 border border-emerald-500/40 text-emerald-400 mx-auto flex items-center justify-center shadow-lg mb-3">
            <Lock className="w-7 h-7" />
          </div>

          <div className="inline-flex items-center gap-1.5 bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 text-[11px] px-2.5 py-0.5 rounded-full font-bold mb-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>احراز هویت کادر اجرایی قرارگاه</span>
          </div>

          <h3 className="text-lg font-black tracking-tight">ورود به پنل مدیریت جهادی</h3>
          <p className="text-xs text-stone-300 mt-1 max-w-xs mx-auto">
            دسترسی به دیتابیس محرومین، نظارت بر کشتارگاه کاشمر و به‌روزرسانی کدهای رهگیری
          </p>
        </div>

        {/* Form Body */}
        <div className="p-6 space-y-5">
          {errorMessage && (
            <div className="bg-rose-50 border border-rose-200 text-rose-800 text-xs p-3 rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1.5">
                نام کاربری یا کد پرسنلی جهادی:
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="مثال: admin"
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl pr-10 pl-3 py-2.5 text-xs text-stone-900 focus:outline-emerald-600 focus:bg-white font-mono"
                />
                <User className="w-4 h-4 text-stone-400 absolute right-3.5 top-3" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 mb-1.5">
                کلمه عبور امنیتی:
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-stone-50 border border-stone-300 rounded-xl pr-10 pl-10 py-2.5 text-xs text-stone-900 focus:outline-emerald-600 focus:bg-white font-mono"
                />
                <KeyRound className="w-4 h-4 text-stone-400 absolute right-3.5 top-3" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-3 text-stone-400 hover:text-stone-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-stone-400" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? (
                <span>در حال بررسی اعتبارنامه...</span>
              ) : (
                <>
                  <span>ورود به محیط مدیریت</span>
                  <ArrowLeft className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Access Pills */}
          <div className="pt-3 border-t border-stone-100 space-y-2">
            <span className="text-[11px] text-stone-500 font-semibold block text-center">
              ورود سریع تستی برای ارزیابی سامانه:
            </span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('admin', '123456')}
                className="bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-900 text-[11px] font-bold py-2 px-2.5 rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                <span>ورود مدیر کل قرارگاه</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('modir', 'kashmar1403')}
                className="bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-[11px] font-bold py-2 px-2.5 rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                <span>ورود مسئول دیتابیس محرومین</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
