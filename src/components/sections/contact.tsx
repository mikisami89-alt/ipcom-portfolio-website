'use client';

import TextReveal from '@/components/animations/text-reveal';
import { useLanguage } from '@/context/LanguageContext';
import { useEffect, useRef, useState } from 'react';

export default function Contact() {
    const { t } = useLanguage();
    const [vis, setVis] = useState([false, false]);
    const titleRef = useRef<HTMLDivElement>(null);
    const paraRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const targets = [titleRef.current, paraRef.current];
                    targets.forEach((target, idx) => {
                        if (target && entry.target === target && entry.isIntersecting) {
                            setVis((v) => {
                                const nv = [...v];
                                nv[idx] = true;
                                return nv;
                            });
                            obs.unobserve(entry.target);
                        }
                    });
                });
            },
            { threshold: 0.15 }
        );
        if (titleRef.current) obs.observe(titleRef.current);
        if (paraRef.current) obs.observe(paraRef.current);
        return () => obs.disconnect();
    }, []);

    return (
        <section id="contact" className="py-32 px-6 bg-white text-black">
            <div className="max-w-7xl mx-auto w-full text-center">
                <div className="mb-12">
                    <div
                        ref={titleRef}
                        style={{ transitionDelay: '0s' }}
                        className={`transition-all duration-[800ms] ease-out ${vis[0] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'}`}
                    >
                        <TextReveal text={t('contact_title')} className="text-6xl md:text-9xl font-bold tracking-tighter leading-none text-center justify-center" />
                    </div>
                </div>

                <p
                    ref={paraRef}
                    style={{ transitionDelay: '0.08s' }}
                    className={`text-2xl md:text-3xl text-neutral-500 max-w-2xl mx-auto text-center transition-all duration-[800ms] ease-out ${vis[1] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[40px]'}`}
                >
                    {t('contact_intro')}
                </p>
            </div>

        </section>
    );
}
