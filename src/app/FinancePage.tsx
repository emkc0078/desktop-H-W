import { useState } from 'react';
import { useT } from '@/context/LocaleContext';
import { AdminAuthBar } from '@/components/AdminAuthBar';
import { TeacherFinancePanel } from '@/components/TeacherFinancePanel';
import { StudentFinancePanel } from '@/components/StudentFinancePanel';
import { PageHeader } from '@/components/ui';

type FinanceSection = 'teachers' | 'students';

export function FinancePage() {
  const t = useT();
  const [section, setSection] = useState<FinanceSection>('teachers');

  return (
    <div className="admin-page">
      <div className="border-b border-gray-200/75 bg-white/60 px-4 py-3 backdrop-blur-md dark:border-gray-800/80 dark:bg-gray-950/60 sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <PageHeader
            className="shrink-0"
            title={t('nav.finance')}
            description={t('financePage.subtitle')}
          />
          <div className="min-w-0 w-full lg:max-w-3xl lg:flex-1">
            <AdminAuthBar />
          </div>
        </div>
      </div>

      <div className="admin-page-main mx-auto w-full max-w-7xl">
        <div
          className="inline-flex flex-wrap gap-1 rounded-2xl border border-gray-200/80 bg-gray-100/80 p-1 shadow-sm dark:border-gray-800 dark:bg-gray-900/80"
          role="tablist"
          aria-label={t('nav.finance')}
        >
          <button
            type="button"
            role="tab"
            aria-selected={section === 'teachers'}
            className={
              section === 'teachers'
                ? 'rounded-xl bg-white px-4 py-2 text-sm font-semibold text-brand-primaryDark shadow-sm ring-1 ring-gray-200/80 dark:bg-gray-800 dark:text-brand-primaryLight dark:ring-gray-700'
                : 'rounded-xl px-4 py-2 text-sm font-medium text-text-secondary transition hover:text-text-primary dark:text-gray-400 dark:hover:text-gray-100'
            }
            onClick={() => setSection('teachers')}
          >
            {t('financePage.sectionTeachers')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'students'}
            className={
              section === 'students'
                ? 'rounded-xl bg-white px-4 py-2 text-sm font-semibold text-brand-primaryDark shadow-sm ring-1 ring-gray-200/80 dark:bg-gray-800 dark:text-brand-primaryLight dark:ring-gray-700'
                : 'rounded-xl px-4 py-2 text-sm font-medium text-text-secondary transition hover:text-text-primary dark:text-gray-400 dark:hover:text-gray-100'
            }
            onClick={() => setSection('students')}
          >
            {t('financePage.sectionStudents')}
          </button>
        </div>

        <div className={section === 'teachers' ? 'block' : 'hidden'}>
          <TeacherFinancePanel active={section === 'teachers'} />
        </div>
        <div className={section === 'students' ? 'block' : 'hidden'}>
          <StudentFinancePanel active={section === 'students'} />
        </div>
      </div>
    </div>
  );
}
