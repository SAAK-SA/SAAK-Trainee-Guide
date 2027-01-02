import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';
import {
  ClipboardList, ListChecks, FileText, Bell, Star, MessagesSquare, type LucideIcon,
} from 'lucide-react';

interface Feature {
  id: string;
  icon: LucideIcon;
  label: { en: string; ar: string };
  desc: { en: string; ar: string };
}

const FEATURES: Feature[] = [
  { id: 'plan', icon: ClipboardList, label: { en: 'Training plan', ar: 'خطة التدريب' }, desc: { en: 'Your programme stages and schedule in one place.', ar: 'مراحل برنامجك وجدولك الزمني في مكان واحد.' } },
  { id: 'tasks', icon: ListChecks, label: { en: 'Tasks', ar: 'المهام' }, desc: { en: 'Assigned tasks with due dates and status.', ar: 'المهام المسندة إليك مع مواعيدها وحالتها.' } },
  { id: 'reports', icon: FileText, label: { en: 'Reports', ar: 'التقارير' }, desc: { en: 'Submit and follow up on your training reports.', ar: 'ارفع تقاريرك التدريبية وتابع حالتها.' } },
  { id: 'evals', icon: Star, label: { en: 'Evaluations', ar: 'التقييمات' }, desc: { en: 'Supervisor feedback and evaluation milestones.', ar: 'ملاحظات المشرف ومحطات التقييم.' } },
  { id: 'notif', icon: Bell, label: { en: 'Notifications', ar: 'الإشعارات' }, desc: { en: 'Stay updated on what needs your attention.', ar: 'ابقَ على اطلاع بما يحتاج انتباهك.' } },
  { id: 'comm', icon: MessagesSquare, label: { en: 'Communication', ar: 'التواصل' }, desc: { en: 'Reach your supervisor and coordinator directly.', ar: 'تواصل مع مشرفك ومنسّق تدريبك مباشرة.' } },
];

/**
 * TraineePortal — an interactive laptop showing the trainee portal's
 * capabilities. The screen switches as the reader selects a feature.
 * This is an illustrative mock of the interface (no real data); the
 * feature set reflects the portal's verified sections.
 */
export function TraineePortal() {
  const { t, isRTL } = useLanguage();
  const [active, setActive] = useState(0);
  const feat = FEATURES[active];
  const base = import.meta.env.BASE_URL;

  return (
    <div className="mt-12 grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
      {/* Laptop */}
      <div className="mx-auto w-full max-w-2xl">
        <div className="relative rounded-t-2xl border border-navy-900/15 bg-navy-950 p-3 shadow-[0_30px_70px_-30px_rgba(4,13,28,0.5)]">
          {/* screen */}
          <div className="overflow-hidden rounded-lg bg-ground" style={{ aspectRatio: '16/10' }}>
            {/* portal top bar */}
            <div className="flex items-center justify-between border-b border-navy-900/10 bg-ground-200 px-4 py-2.5">
              <img src={`${base}images/saak-wordmark.webp`} alt="SAAK" className="h-4 w-auto" />
              <span className="chapter-tag text-navy-900/50">{t({ en: 'Trainee Portal', ar: 'بوابة المتدرب' })}</span>
            </div>
            <div className="flex" style={{ height: 'calc(100% - 41px)' }}>
              {/* side nav */}
              <nav className={cn('flex w-[38%] flex-col gap-1 bg-ground-200/60 p-2', isRTL ? 'border-l' : 'border-r', 'border-navy-900/10')}>
                {FEATURES.map((f, i) => {
                  const on = i === active;
                  const Icon = f.icon;
                  return (
                    <button key={f.id} type="button" onClick={() => setActive(i)} aria-pressed={on}
                      className={cn('flex items-center gap-2 rounded-md px-2.5 py-2 text-start text-[0.72rem] font-medium transition-colors',
                        on ? 'bg-green text-ground' : 'text-navy-900/70 hover:bg-navy-900/6')}>
                      <Icon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                      <span className="truncate">{t(f.label)}</span>
                    </button>
                  );
                })}
              </nav>
              {/* content mock */}
              <div key={active} className="values-reveal flex-1 p-4">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-green/12 text-green"><feat.icon className="h-4 w-4" strokeWidth={1.8} /></span>
                  <span className="text-small font-semibold text-navy-900">{t(feat.label)}</span>
                </div>
                {/* stylized rows */}
                <div className="mt-4 space-y-2.5">
                  {[0,1,2].map((r) => (
                    <div key={r} className="rounded-md border border-navy-900/8 bg-ground p-2.5">
                      <div className="h-2 rounded-full bg-navy-900/12" style={{ width: `${70 - r*12}%` }} />
                      <div className="mt-2 flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-green" />
                        <div className="h-1.5 flex-1 rounded-full bg-navy-900/8" />
                        <span className="rounded-full bg-green/12 px-2 py-0.5 text-[0.55rem] font-semibold text-green">{t({ en: 'Active', ar: 'نشط' })}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* base */}
        <div className="mx-auto h-3 w-[108%] -translate-x-[3.7%] rounded-b-xl bg-gradient-to-b from-navy-900/30 to-navy-900/15" />
      </div>

      {/* Feature detail */}
      <div>
        <p className="chapter-tag text-green">{t({ en: 'Trainee Portal', ar: 'بوابة المتدرب' })}</p>
        <h4 key={`${active}-h`} className="values-reveal mt-3 font-sans text-h2 text-navy-900">{t(feat.label)}</h4>
        <p key={`${active}-d`} className="values-reveal mt-3 max-w-reading text-lead text-navy-900/75">{t(feat.desc)}</p>
        <p className="mt-6 text-small text-navy-900/55">{t({ en: 'Select a section to preview it. Your coordinator shares the portal link on your first day.', ar: 'اختر قسمًا لمعاينته. يشارك منسّق تدريبك رابط البوابة في يومك الأول.' })}</p>
      </div>
    </div>
  );
}
