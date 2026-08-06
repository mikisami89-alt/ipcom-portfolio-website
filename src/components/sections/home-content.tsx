'use client';

import FadeIn from '@/components/animations/fade-in';
import TextReveal from '@/components/animations/text-reveal';
import { useLanguage } from '@/context/LanguageContext';

export default function HomeContent() {
    const { t } = useLanguage();
    return (
        <div className="w-full px-6 md:px-12 max-w-[1200px] mx-auto">
            {/* SECTION 1 – INTRO */}
            <section className="text-center space-y-8">
                <TextReveal
                    text={t('hero_title')}
                    className="text-3xl md:text-4xl font-semibold text-[#111111] justify-center"
                />
                <FadeIn delay={0.2}>
                    <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">{t('home_intro_p1')}</p>
                </FadeIn>
                <FadeIn delay={0.4}>
                    <p className="text-base md:text-lg font-medium text-gray-500 italic">
                        {t('hero_sub')}
                    </p>
                </FadeIn>
            </section>

            {/* SECTION 2 – MAIN SERVICES INTRO */}
            <section className="text-center space-y-6">
                <TextReveal
                    text={t('home_main_services_intro')}
                    className="text-3xl md:text-4xl font-semibold text-[#111111] justify-center"
                />
            </section>
        </div>
    );
}
