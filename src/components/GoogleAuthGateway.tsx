import React, { useState } from 'react';
import { User } from 'firebase/auth';
import { Loader2, ShieldCheck, Sparkles, AlertCircle, Globe, ScrollText } from 'lucide-react';
import { AppLanguage } from '../types/cultivation';
import { signInWithGoogle } from '../services/firebase';
import heroBanner from '../assets/images/overmortal_hero_banner_1791174702936.jpg';

interface GoogleAuthGatewayProps {
  onSuccessLogin: (user?: User) => void;
  language: AppLanguage;
  onLanguageChange: (lang: AppLanguage) => void;
}

const COPY: Record<AppLanguage, {
  badge: string;
  title: string;
  subtitle: string;
  desc: string;
  googleBtn: string;
  signingIn: string;
  cloudNote: string;
  features: { title: string; detail: string }[];
  errClosed: string;
  errBlocked: string;
  errDomain: string;
  errGeneric: string;
}> = {
  vi: {
    badge: 'Thiên Đạo Kết Giới · Đăng Nhập',
    title: 'Overmortal Tu Tiên',
    subtitle: 'Nhất Niệm Tiêu Dao · Vấn Đạo Trường Sinh',
    desc: 'Đăng nhập bằng tài khoản Google để đồng bộ đạo hữu, linh thạch và hồ sơ tu vi lên đám mây an toàn.',
    googleBtn: 'Đăng Nhập Bằng Google',
    signingIn: 'Đang mở kết giới Google...',
    cloudNote: 'Mỗi tài khoản lưu trữ 1 nhân vật chính trên Cloud Firestore.',
    features: [
      { title: 'Đồng Bộ Đám Mây', detail: 'Tự động lưu tu vi, công pháp và ngoại hình nhân vật.' },
      { title: 'Tạo Nhân Vật', detail: 'Tùy biến diện mạo, kiểu tóc và trang phục sống động.' },
      { title: 'Tu Lộ Tự Do', detail: 'Lựa chọn Pháp Tu, Thể Tu, Hồn Tu hoặc Khí Tu.' }
    ],
    errClosed: 'Cửa sổ đăng nhập đã bị đóng trước khi hoàn tất. Vui lòng thử lại.',
    errBlocked: 'Trình duyệt đã chặn cửa sổ bật lên (popup). Hãy cho phép popup cho trang này rồi thử lại.',
    errDomain: 'Tên miền hiện tại chưa được cấp phép trong Firebase Auth Authorized Domains.',
    errGeneric: 'Không thể đăng nhập bằng Google. Vui lòng kiểm tra kết nối và thử lại.'
  },
  en: {
    badge: 'Heavenly Dao Gate · Sign In',
    title: 'Overmortal Cultivation',
    subtitle: 'Walk the Immortal Path · Forge Your Destiny',
    desc: 'Sign in with Google to securely sync your cultivator profile, realms, and appearance to the cloud.',
    googleBtn: 'Continue with Google',
    signingIn: 'Connecting to Google...',
    cloudNote: 'Each Google account stores 1 active cultivator on Cloud Firestore.',
    features: [
      { title: 'Cloud Save Sync', detail: 'Automatically saves realms, techniques, and appearance.' },
      { title: 'Character Creator', detail: 'Customize face, hair, and outfits with live animations.' },
      { title: 'Choose Your Path', detail: 'Train in Magicka, Body, Soul, or Artifact cultivation.' }
    ],
    errClosed: 'The sign-in window was closed before completing. Please try again.',
    errBlocked: 'Popup was blocked by your browser. Please allow popups for this site and retry.',
    errDomain: 'This domain is not yet authorized in Firebase Authentication settings.',
    errGeneric: 'Google sign-in failed. Please check your connection and try again.'
  },
  de: {
    badge: 'Tor des Himmlischen Dao · Anmelden',
    title: 'Overmortal Kultivierung',
    subtitle: 'Schreite auf dem Pfad der Unsterblichen',
    desc: 'Melde dich mit Google an, um deinen Kultivierungsfortschritt sicher in der Cloud zu synchronisieren.',
    googleBtn: 'Mit Google anmelden',
    signingIn: 'Verbinde mit Google...',
    cloudNote: 'Jedes Konto speichert 1 aktiven Kultivator in Cloud Firestore.',
    features: [
      { title: 'Cloud-Speicherung', detail: 'Synchronisiert Reiche, Techniken und Aussehen.' },
      { title: 'Charaktereditor', detail: 'Passe Gesicht, Haare und Kleidung animiert an.' },
      { title: 'Freier Pfad', detail: 'Wähle Magicka, Körper, Seele oder Schwert.' }
    ],
    errClosed: 'Das Anmeldefenster wurde vorher geschlossen. Bitte versuche es erneut.',
    errBlocked: 'Popup wurde blockiert. Bitte erlaube Popups für diese Seite.',
    errDomain: 'Diese Domain ist in Firebase Authentication nicht autorisiert.',
    errGeneric: 'Google-Anmeldung fehlgeschlagen. Bitte versuche es erneut.'
  }
};

function mapAuthError(err: unknown, t: typeof COPY.vi): string {
  const code = typeof err === 'object' && err !== null && 'code' in err
    ? String((err as { code?: string }).code || '')
    : '';
  if (code.includes('popup-closed-by-user') || code.includes('cancelled-popup-request')) {
    return t.errClosed;
  }
  if (code.includes('popup-blocked')) {
    return t.errBlocked;
  }
  if (code.includes('unauthorized-domain')) {
    return t.errDomain;
  }
  return t.errGeneric;
}

export const GoogleAuthGateway: React.FC<GoogleAuthGatewayProps> = ({
  onSuccessLogin,
  language,
  onLanguageChange
}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const t = COPY[language] || COPY.vi;

  const handleGoogleLogin = async () => {
    setErrorMsg(null);
    setIsLoading(true);
    try {
      const user = await signInWithGoogle();
      onSuccessLogin(user);
    } catch (error) {
      setErrorMsg(mapAuthError(error, t));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050b11] text-slate-100 flex flex-col">
      {/* Background artwork with atmospheric dark scrim */}
      <img
        src={heroBanner}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-35"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#050b11]/85 via-[#050b11]/75 to-[#050b11]" />
      <div className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl" />

      {/* Top language switcher */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 max-w-6xl w-full mx-auto">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-300">
            <ScrollText className="h-5 w-5" />
          </div>
          <span className="font-serif text-sm font-bold tracking-wide text-amber-100">
            {t.title}
          </span>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/75 p-1 backdrop-blur-sm">
          <Globe className="ml-1.5 mr-0.5 h-3.5 w-3.5 text-slate-400" />
          {([
            { id: 'vi', label: 'VI' },
            { id: 'en', label: 'EN' },
            { id: 'de', label: 'DE' }
          ] as { id: AppLanguage; label: string }[]).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => onLanguageChange(opt.id)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                language === opt.id
                  ? 'bg-amber-500 text-slate-950'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </header>

      {/* Center login card */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-lg rounded-3xl border border-amber-500/30 bg-slate-950/85 p-7 sm:p-9 shadow-2xl shadow-black/60 backdrop-blur-md">
          <div className="flex flex-col items-center text-center gap-4">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-[11px] font-medium text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.badge}</span>
            </div>

            <div className="space-y-1.5">
              <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-400 to-amber-100">
                {t.title}
              </h1>
              <p className="font-serif text-xs sm:text-sm tracking-wide text-amber-300/80">
                {t.subtitle}
              </p>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-slate-300 max-w-md">
              {t.desc}
            </p>
          </div>

          {/* Error banner */}
          {errorMsg && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-2.5 rounded-2xl border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-left text-xs text-rose-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
              <span className="leading-relaxed">{errorMsg}</span>
            </div>
          )}

          {/* Google Sign-In CTA */}
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleGoogleLogin}
              disabled={isLoading}
              className="group relative flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition-all hover:from-amber-400 hover:via-amber-300 hover:to-amber-400 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{t.signingIn}</span>
                </>
              ) : (
                <>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-slate-900 shadow-xs">
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        fill="#4285F4"
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                      />
                    </svg>
                  </span>
                  <span>{t.googleBtn}</span>
                </>
              )}
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400/80" />
              <span>{t.cloudNote}</span>
            </div>
          </div>

          {/* Subtle feature highlights */}
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-3 gap-2.5 border-t border-slate-800/80 pt-5">
            {t.features.map((feat) => (
              <div
                key={feat.title}
                className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3 text-left"
              >
                <div className="text-[11px] font-semibold text-amber-200">{feat.title}</div>
                <div className="mt-0.5 text-[10px] leading-snug text-slate-400">{feat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};
