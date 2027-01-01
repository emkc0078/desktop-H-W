import { useLocale } from '@/context/LocaleContext';
import type { Locale } from '@/i18n/types';

const OPTIONS: { value: Locale; short: string }[] = [
  { value: 'en', short: 'EN' },
  { value: 'ar', short: 'AR' },
];

export function LanguageSwitcher({ className = '' }: { className?: string }) {
  const { locale, setLocale, t } = useLocale();

  return (
    <div
      className={`inline-flex rounded-xl border border-gray-200/90 bg-gray-100/80 p-0.5 dark:border-gray-700/80 dark:bg-gray-800/80 ${className}`}
      role="group"
      aria-label={t('language.label')}
    >
      {OPTIONS.map((opt) => {
        const active = locale === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setLocale(opt.value)}
            aria-pressed={active}
            aria-label={opt.value === 'en' ? t('language.en') : t('language.ar')}
            className={`min-w-[2.25rem] rounded-lg px-2.5 py-1 text-xs font-bold tracking-wide transition ${
              active
                ? 'bg-white text-brand-primaryDark shadow-sm dark:bg-gray-900 dark:text-brand-primaryLight'
                : 'text-text-muted hover:text-text-primary dark:text-gray-400 dark:hover:text-gray-100'
            }`}
          >
            {opt.short}
          </button>
        );
      })}
    </div>
  );
}
