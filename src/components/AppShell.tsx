import { useCallback, useState } from 'react';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAdminSettings } from '@/context/AdminSettingsContext';
import { useLocale } from '@/context/LocaleContext';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import {
  AppUpdateBanner,
  AppUpdateHeaderButton,
  AppUpdateProvider,
} from '@/components/AppUpdateBanner';
import { Btn, Modal } from '@/components/ui';
import { useAppVersion } from '@/hooks/useAppVersion';

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 ${
    isActive
      ? 'bg-white text-brand-primaryDark shadow-sm ring-1 ring-gray-200/80 dark:bg-gray-800 dark:text-brand-primaryLight dark:ring-gray-700'
      : 'text-text-secondary hover:bg-white/60 hover:text-text-primary dark:text-gray-400 dark:hover:bg-gray-800/60 dark:hover:text-gray-100'
  }`;

export function AppShell() {
  const { t } = useLocale();
  const { darkMode, setDarkMode } = useAdminSettings();
  const location = useLocation();
  const navigate = useNavigate();
  const appVersion = useAppVersion();
  const [logsGateOpen, setLogsGateOpen] = useState(false);

  const closeLogsGate = useCallback(() => setLogsGateOpen(false), []);

  const confirmNavigateToLogs = useCallback(() => {
    setLogsGateOpen(false);
    navigate('/logs');
  }, [navigate]);

  const onLogsNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (location.pathname !== '/logs') {
        e.preventDefault();
        setLogsGateOpen(true);
      }
    },
    [location.pathname],
  );

  return (
    <div className="flex min-h-full flex-col">
      <Modal open={logsGateOpen} onClose={closeLogsGate} title={t('nav.logsDevWarningTitle')} wide>
        <div className="space-y-4 text-sm">
          <div
            className="rounded-xl border border-amber-300/90 bg-amber-50 px-4 py-3.5 text-amber-950 dark:border-amber-700/80 dark:bg-amber-950/50 dark:text-amber-50"
            role="alert"
          >
            <p className="leading-relaxed text-amber-900 dark:text-amber-100/95">
              {t('nav.logsDevWarningBody')}
            </p>
          </div>
          <div className="flex flex-wrap justify-end gap-2 rtl-flip-row">
            <Btn type="button" variant="secondary" onClick={closeLogsGate}>
              {t('common.cancel')}
            </Btn>
            <Btn type="button" variant="warning" onClick={confirmNavigateToLogs}>
              {t('nav.logsDevWarningContinue')}
            </Btn>
          </div>
        </div>
      </Modal>

      <AppUpdateProvider>
        <AppUpdateBanner />

        <header className="sticky top-0 z-30 border-b border-gray-200/80 bg-white/85 backdrop-blur-xl dark:border-gray-800/90 dark:bg-gray-950/85">
          <div className="mx-auto flex max-w-[1680px] flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:px-6 rtl-flip-row">
            <div className="flex min-w-0 items-center gap-3 rtl-flip-row">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-brand-primary/20 bg-brand-secondary/35 p-1 shadow-sm dark:border-brand-primary/25 dark:bg-brand-primary/10">
                <img
                  src={`${import.meta.env.BASE_URL}hafezway-logo.png`}
                  alt=""
                  className="h-full w-full rounded-lg object-contain"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="truncate text-sm font-bold tracking-tight text-text-primary dark:text-gray-50 sm:text-base">
                    {t('nav.brand')}
                  </span>
                  {appVersion ? (
                    <span className="hidden rounded-full bg-brand-secondary/80 px-2 py-0.5 text-[10px] font-bold tracking-wide text-brand-primaryDark dark:bg-brand-primary/20 dark:text-brand-primaryLight sm:inline-flex">
                      v{appVersion}
                    </span>
                  ) : null}
                </div>
              </div>
            </div>

            <nav
              className="order-last flex w-full flex-wrap items-center gap-1 rounded-2xl border border-gray-200/80 bg-gray-100/80 p-1 dark:border-gray-800 dark:bg-gray-900/80 sm:order-none sm:w-auto"
              aria-label="Primary"
            >
              <NavLink to="/" end className={linkClass}>
                <svg className="h-4 w-4 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <rect x="3" y="3" width="7" height="7" rx="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1.5" />
                  <rect x="14" y="14" width="7" height="7" rx="1.5" />
                </svg>
                <span>{t('nav.adminDashboard')}</span>
              </NavLink>
              <NavLink to="/finance" className={linkClass}>
                <svg className="h-4 w-4 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <span>{t('nav.finance')}</span>
              </NavLink>
              <NavLink to="/logs" onClick={onLogsNavClick} className={linkClass}>
                <svg className="h-4 w-4 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
                <span>{t('nav.logsSystem')}</span>
              </NavLink>
            </nav>

            <div className="flex flex-wrap items-center gap-2 rtl-flip-row">
              <AppUpdateHeaderButton />
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-gray-200/90 bg-white px-3 text-xs font-semibold text-text-secondary shadow-sm transition hover:bg-gray-50 hover:text-text-primary dark:border-gray-700/80 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800 dark:hover:text-white"
                title={darkMode ? t('auth.lightMode') : t('auth.darkMode')}
                aria-label={darkMode ? t('auth.lightMode') : t('auth.darkMode')}
              >
                {darkMode ? (
                  <svg className="h-4 w-4 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4 text-slate-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
                <span className="hidden xl:inline">
                  {darkMode ? t('auth.lightMode') : t('auth.darkMode')}
                </span>
              </button>
              <LanguageSwitcher />
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto">
          <Outlet />
        </div>
      </AppUpdateProvider>
    </div>
  );
}
