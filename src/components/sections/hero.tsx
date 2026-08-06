'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useEffect, useRef } from 'react';

import TextReveal from '@/components/animations/text-reveal';
import BrandLogo from '@/components/ui/brand-logo';
import { useLanguage } from '@/context/LanguageContext';


export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const { t } = useLanguage();

    useEffect(() => {
        const section = sectionRef.current;
        const video = videoRef.current;
        if (!section || !video) return;

        const handleScroll = () => {
            const rect = section.getBoundingClientRect();
            const heroHeight = section.offsetHeight;
            let visibleRatio = rect.bottom / heroHeight;

            if (visibleRatio > 1) visibleRatio = 1;
            if (visibleRatio < 0) visibleRatio = 0;

            video.style.opacity = visibleRatio.toString();
        };

        const scrollContainer = document.querySelector(".scroll-container") || window;
        scrollContainer.addEventListener("scroll", handleScroll);
        // Initial call
        handleScroll();

        return () => {
            scrollContainer.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="text-white hero-section"
            style={{ paddingTop: '80px' }}
        >
            {/* Background Video */}
            <video
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                className="hero-video"
            >
                <source src="/hero-video.mp4" type="video/mp4" />
            </video>

            <div className="hero-gradient"></div>

            {/* Dark Overlay */}
            <div
                className="absolute inset-0"
                style={{ background: 'rgba(0, 0, 0, 0.35)', zIndex: 0 }}
            />

            <div className="relative z-10 h-full px-6">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[900px] mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
                        style={{ marginTop: '220px' }}
                    >
                        <div className="flex flex-col items-center justify-center" style={{ color: '#ffffff' }}>
                            <BrandLogo />
                            <div className="mt-[25px]">
                                <TextReveal
                                    text={t('hero_sub')}
                                    className="text-[34px] font-semibold text-[#ffffff] tracking-[1px] leading-tight"
                                    delay={0.2}
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="scroll-indicator">
                <ChevronDown size={32} color="white" />
            </div>
        </section>
    );
}
