'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import FadeIn from '@/components/animations/fade-in';
import TextReveal from '@/components/animations/text-reveal';
import { useLanguage } from '@/context/LanguageContext';

const steps = [
    { id: '01', titleKey: 'step_meet', descKey: 'step_meet_detail' },
    { id: '02', titleKey: 'step_design', descKey: 'step_design_detail' },
    { id: '03', titleKey: 'step_implement', descKey: 'step_implement_detail' },
    { id: '04', titleKey: 'step_train', descKey: 'step_train_detail' },
    { id: '05', titleKey: 'step_support', descKey: 'step_support_detail' },
];

export default function Process() {
    const targetRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });
    const { t } = useLanguage();

    const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);

    return (
        <section ref={targetRef} id="process" className="relative h-[300vh] bg-gray-50 text-black">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div style={{ x }} className="flex gap-20 px-20">
                    <div className="flex-shrink-0 w-[400px]">
                        <TextReveal
                            text={t('process_run_title')}
                            className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-8"
                        />
                        <FadeIn delay={0.2}>
                            <p className="text-xl text-neutral-500">{t('process_run_sub')}</p>
                        </FadeIn>
                    </div>
                    {steps.map((step) => (
                        <div key={step.id} className="relative flex-shrink-0 w-[60vw] md:w-[40vw] h-[60vh] flex flex-col justify-between border-l border-neutral-300 p-8 hover:bg-neutral-200/50 transition-colors duration-500">
                            <span className="text-9xl font-bold text-neutral-200 opacity-50 absolute top-4 right-4">{step.id}</span>
                            <h3 className="text-4xl md:text-6xl font-bold tracking-tight z-10">{t(step.titleKey)}</h3>
                            <p className="text-2xl text-neutral-600 z-10 max-w-sm">{t(step.descKey)}</p>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
