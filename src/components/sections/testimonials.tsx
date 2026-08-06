'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';

const testimonials = [
    { clientKey: 'tm_zemen_client', textKey: 'tm_zemen_text' },
    { clientKey: 'tm_gondar_client', textKey: 'tm_gondar_text' },
    { clientKey: 'tm_aau_client', textKey: 'tm_aau_text' },
];

export default function Testimonials() {
    const [current, setCurrent] = useState(0);
    const { t } = useLanguage();

    const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
    const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section id="testimonials" className="py-32 px-6 bg-white text-black overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-xl font-bold tracking-widest uppercase mb-12 opacity-50">{t('testimonials_title')}</h2>

                <div className="relative h-[400px] flex items-center">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={current}
                            initial={{ opacity: 0, x: 100 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -100 }}
                            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                            className="absolute w-full"
                        >
                            <h3 className="text-4xl md:text-7xl font-bold tracking-tight leading-tight mb-8">
                                &ldquo;{t(testimonials[current].textKey)}&rdquo;
                            </h3>
                            <p className="text-xl md:text-2xl font-medium tracking-wide">— {t(testimonials[current].clientKey)}</p>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex gap-4 mt-12">
                    <button
                        onClick={prev}
                        className="p-4 rounded-full border border-black hover:bg-black hover:text-white transition-colors"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <button
                        onClick={next}
                        className="p-4 rounded-full border border-black hover:bg-black hover:text-white transition-colors"
                    >
                        <ArrowRight size={24} />
                    </button>
                </div>
            </div>
        </section>
    );
}
