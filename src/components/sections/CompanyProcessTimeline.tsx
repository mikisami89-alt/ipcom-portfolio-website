'use client';

import FadeIn from '@/components/animations/fade-in';
import { useLanguage } from '@/context/LanguageContext';

export default function CompanyProcessTimeline() {
  const { t } = useLanguage();
  const splitTwo = (text: string) => {
    const parts = text.trim().split(/\s+/);
    if (parts.length <= 1) return [text, ''];
    const mid = Math.ceil(parts.length / 2);
    return [parts.slice(0, mid).join(' '), parts.slice(mid).join(' ')];
  };
  return (
    <section className="w-full py-24 flex justify-center items-center bg-white">
      <div className="max-w-7xl w-full flex items-center justify-center gap-8 px-6 lg:px-0">
        <FadeIn>
          <div className="relative flex items-center flex-shrink-0 min-w-[160px] mr-2">
            <span className="text-[88px] font-light" style={{ color: '#E11D2E', lineHeight: 1 }}>
              2010
            </span>
            <span className="w-6 h-6 rounded-full absolute bg-green-600" style={{ top: -16, left: 12 }} />
            <span className="w-4 h-4 rounded-full absolute bg-yellow-400" style={{ top: 8, left: 80 }} />
            <span className="w-3 h-3 rounded-full absolute bg-red-600" style={{ top: -6, left: 108 }} />
            <span className="w-8 h-8 rounded-full absolute" style={{ background: '#0F172A', top: 36, left: -18 }} />
          </div>
        </FadeIn>

        <FadeIn delay={0.15}>
          <span
            className="text-[80px] font-bold leading-none"
            style={{ color: '#1D4ED8', textShadow: '0 4px 10px rgba(0,0,0,0.15)' }}
          >
            &gt;
          </span>
        </FadeIn>

        <FadeIn delay={0.3}>
          {(() => {
            const [a, b] = splitTwo(t('tl_building_automation'));
            return (
              <p className="text-[44px] font-serif text-black leading-tight text-center whitespace-nowrap">
                {a}
                <br />
                {b}
              </p>
            );
          })()}
        </FadeIn>

        <FadeIn delay={0.45}>
          <span
            className="text-[80px] font-bold leading-none"
            style={{ color: '#16A34A', textShadow: '0 4px 10px rgba(0,0,0,0.15)' }}
          >
            &gt;
          </span>
        </FadeIn>

        <FadeIn delay={0.6}>
          {(() => {
            const [a, b] = splitTwo(t('tl_data_center'));
            return (
              <p className="text-[44px] font-serif text-black leading-tight text-center whitespace-nowrap">
                {a}
                <br />
                {b}
              </p>
            );
          })()}
        </FadeIn>

        <FadeIn delay={0.75}>
          <span
            className="text-[80px] font-bold leading-none"
            style={{ color: '#EAB308', textShadow: '0 4px 10px rgba(0,0,0,0.15)' }}
          >
            &gt;
          </span>
        </FadeIn>

        <FadeIn delay={0.9}>
          {(() => {
            const [a, b] = splitTwo(t('tl_system_integration'));
            return (
              <p className="text-[44px] font-serif text-black leading-tight text-center whitespace-nowrap">
                {a}
                <br />
                {b}
              </p>
            );
          })()}
        </FadeIn>

        <FadeIn delay={1.05}>
          <span
            className="text-[80px] font-bold leading-none"
            style={{ color: '#EF4444', textShadow: '0 4px 10px rgba(0,0,0,0.15)' }}
          >
            &gt;
          </span>
        </FadeIn>

        <FadeIn delay={1.2}>
          <div className="w-[180px] h-[180px] rounded-full bg-red-600 flex items-center justify-center flex-shrink-0 ml-2">
            {(() => {
              const [a, b] = splitTwo(t('tl_complete_ict'));
              return (
                <span className="text-white text-[44px] font-serif text-center leading-tight">
                  {a}
                  <br />
                  {b}
                </span>
              );
            })()}
          </div>
        </FadeIn>
      </div>
      <style jsx>{`
        @media (max-width: 1024px) {
          :global(.text-7xl) {
            font-size: 3rem;
          }
          :global(.text-4xl) {
            font-size: 1.75rem;
          }
        }
      `}</style>
    </section>
  );
}
