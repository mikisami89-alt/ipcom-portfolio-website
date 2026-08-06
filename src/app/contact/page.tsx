
'use client';

import { motion } from 'framer-motion';
import Contact from '@/components/sections/contact';
import ContactMap from '@/components/sections/contact-map';
import ContactConnectionsSection from '@/components/sections/ContactConnectionsSection';
import { Phone, PhoneCall, Mail, MapPin, Copy } from 'lucide-react';
import FloatingSocialWidget from '@/components/sections/FloatingSocialWidget';
import ContactSocialStrip from '@/components/sections/ContactSocialStrip';
import { useLanguage } from '@/context/LanguageContext';

export default function ContactPage() {
    const { t } = useLanguage();

    return (
        <main className="w-full overflow-hidden">
            {/* Hero Video Section */}
            <section
                className="hero-section flex items-center justify-center"
                style={{ paddingTop: '80px' }}
            >

                {/* Background Video */}
                <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    className="hero-video"
                >
                    <source src="/contact.mp4" type="video/mp4" />
                </video>

                <div className="hero-gradient"></div>

                {/* Dark Overlay */}
                <div
                    className="absolute inset-0"
                    style={{ background: 'rgba(0, 0, 0, 0.5)', zIndex: 0 }}
                />

                {/* Centered Content */}
                <div className="relative z-10 w-full px-6 flex flex-col items-center justify-center text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: 'easeOut' }}
                        className="flex flex-col items-center justify-center"
                    >
                        <h1 className="!text-white font-sans font-[800] uppercase tracking-[0.2em] text-[clamp(2.5rem,6vw,6rem)] leading-[1.05] text-center" style={{ color: '#ffffff' }}>
                            {t('contact_hero_title')}
                        </h1>
                        <p className="!text-white font-sans font-[300] tracking-normal mt-[1.25rem] text-[clamp(1rem,2vw,1.5rem)]" style={{ color: '#ffffff' }}>
                            {t('contact_hero_sub')}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Original Contact Form Section */}
            <Contact />

            {/* Contact Connections Section - appears directly above the Map */}
            <ContactConnectionsSection />

            {/* Interactive Full Width Map */}
            <ContactMap />

            {/* Contact Actions */}
            <section className="w-full bg-white pt-6 pb-6 flex items-center justify-center">
                <div className="max-w-7xl w-full px-6 flex flex-wrap items-center justify-center gap-6">
                    <a
                        href="https://www.google.com/maps/search/?api=1&query=Haile%20Gebreselassie%20Avenue%2C%20Bole%20Sub%20City%2C%20Gollagul%20Tower%2C%20Office%201204%2C%20Addis%20Ababa%2C%20Ethiopia"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-neutral-300 hover:bg-neutral-100 transition"
                    >
                        <MapPin size={18} />
                        <span>{t('address_line1')}, {t('address_line2')}</span>
                    </a>
                    <a
                        href="tel:+251116611598"
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-neutral-300 hover:bg-neutral-100 transition"
                    >
                        <Phone size={18} />
                        <span>+251-116-611-598</span>
                    </a>
                    <a
                        href="tel:+251118681272"
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-neutral-300 hover:bg-neutral-100 transition"
                    >
                        <PhoneCall size={18} />
                        <span>+251-118-681-272</span>
                    </a>
                    <a
                        href="tel:+251116611606"
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-neutral-300 hover:bg-neutral-100 transition"
                    >
                        <Phone size={18} />
                        <span>+251-116-611-606</span>
                    </a>
                    <a
                        href="tel:+251911641076"
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-neutral-300 hover:bg-neutral-100 transition"
                    >
                        <PhoneCall size={18} />
                        <span>+251-911-641-076</span>
                    </a>
                    <a
                        href="mailto:info@ipcomtechnologies.com"
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-neutral-300 hover:bg-neutral-100 transition"
                    >
                        <Mail size={18} />
                        <span>info@ipcomtechnologies.com</span>
                    </a>
                    <button
                        type="button"
                        onClick={() => navigator.clipboard?.writeText('P.O. Box 20304')}
                        className="inline-flex items-center gap-2 px-4 py-3 rounded-full border border-neutral-300 hover:bg-neutral-100 transition"
                        aria-label="Copy P.O. Box"
                        title="Copy P.O. Box"
                    >
                        <Copy size={18} />
                        <span>P.O. Box 20304</span>
                    </button>
                </div>
            </section>
 
 
            <FloatingSocialWidget />
            <ContactSocialStrip />
 
        </main>
    );
}
 
