import { Suspense } from 'react';
import { Float } from '@react-three/drei';
import { Stage } from '@/r3f/Stage';
import { Badge } from '@/r3f/Badge';
import { useLanguage } from '@/i18n/LanguageContext';
import { cn } from '@/lib/cn';

/**
 * Chapter 01 — Welcome to SAAK.
 *
 * Editorial split-scroll: the ID badge stays sticky on one side while the
 * reader scrolls through three editorial beats (who we are, your
 * supervisor, your first day). Chapter number and bilingual title read
 * before the content, no card wrappers required.
 */
export function Chapter01Welcome() {
  const { t, isRTL } = useLanguage();

  return (
    <section
      id="welcome"
      aria-labelledby="welcome-title"
      className="relative isolate w-full bg-ground"
    >
      {/* Chapter title plate — full width, generous white space */}
      <div className="shell relative pt-[var(--space-chapter)] pb-10">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="chapter-tag">
              {t({ en: 'CHAPTER 01', ar: 'الفصل ٠١' })}
            </p>
            <h2 id="welcome-title" className="mt-4 text-display text-navy-900">
              {t({ en: 'Welcome to SAAK.', ar: 'مرحبًا بك في ساك.' })}
            </h2>
          </div>
          <span
            className="chapter-tag hidden md:block"
            aria-hidden="true"
            dir="ltr"
          >
            01 / 06
          </span>
        </div>
        <span className="hair mt-10" />
      </div>

      {/* Split-scroll body — badge sticky one side, text scrolls the other */}
      <div className="shell grid gap-10 pb-[var(--space-chapter)] lg:grid-cols-12">
        {/* Sticky 3D column */}
        <div className={cn('lg:col-span-5', isRTL ? 'lg:order-2' : '')}>
          <div className="sticky top-[calc(var(--nav-height)+40px)] h-[560px] w-full">
            <Suspense fallback={null}>
              <Stage interactive cameraPosition={[0, 0.2, 4.4]} fov={30}>
                <Float
                  speed={1.0}
                  rotationIntensity={0.18}
                  floatIntensity={0.45}
                >
                  <Badge swing scale={1.05} />
                </Float>
              </Stage>
            </Suspense>
          </div>
        </div>

        {/* Text column — three editorial beats */}
        <div className={cn('lg:col-span-7', isRTL ? 'lg:order-1' : '')}>
          <div className="flex flex-col gap-16 py-4">
            <Beat
              num="01"
              titleAr="من نحن"
              titleEn="Who we are"
              bodyAr="ساك الدولية شركة سعودية متخصصة في الإلكترونيات والهندسة — تصميم، تصنيع، تجميع، وصيانة لأنظمة إلكترونية دقيقة. مهمتنا تطوير مستمر لمنتجاتنا وخدماتنا بجودة عالية، ودعم الكفاءات الوطنية وقطاع الإلكترونيات في المملكة."
              bodyEn="SAAK International is a Saudi company specialising in electronics and engineering — design, manufacturing, assembly, and maintenance of precision electronic systems. Our mission is to continuously improve what we build while developing national talent and growing the Kingdom's electronics sector."
            />
            <Beat
              num="02"
              titleAr="بطاقتك الخاصة"
              titleEn="Your badge"
              bodyAr="في يومك الأول ستستلم بطاقة مُتدرّب تحمل اسمك وصورتك ودورك. ارتدِها طوال وجودك داخل المنشأة. البطاقة هي تصريح الدخول وتعريفك لفِرَق العمل، فلا تُستعار ولا تُترك."
              bodyEn="On day one you receive a trainee badge with your name, photo, and role. Wear it any time you’re on site. The badge is your entry credential and your introduction to every team — never lend it, never leave it behind."
            />
            <Beat
              num="03"
              titleAr="مشرفك المباشر"
              titleEn="Your supervisor"
              bodyAr="سيكون لك مشرف تدريب مباشر منذ اليوم الأول. هو مرجعك للأسئلة والتوجيه، وهو من سيتابع تقدّمك ويُقيّم عملك في نهاية كل مرحلة. لا تتردد في طرح أي سؤال مهما كان بسيطًا."
              bodyEn="A direct training supervisor is assigned to you from day one. They’re your first stop for every question, and they’ll track your progress and sign off on each stage. Ask them anything — no question is too small."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Beat({
  num,
  titleAr,
  titleEn,
  bodyAr,
  bodyEn,
}: {
  num: string;
  titleAr: string;
  titleEn: string;
  bodyAr: string;
  bodyEn: string;
}) {
  const { t } = useLanguage();
  return (
    <article className="max-w-reading">
      <p className="chapter-tag" dir="ltr">
        {num}
      </p>
      <h3 className="mt-3 text-h1 text-navy-900">
        {t({ en: titleEn, ar: titleAr })}
      </h3>
      <p className="mt-5 text-lead text-navy-900/75">
        {t({ en: bodyEn, ar: bodyAr })}
      </p>
    </article>
  );
}
