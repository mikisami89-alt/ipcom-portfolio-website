'use client';

import Link from 'next/link';
import { Globe, User, Check } from 'lucide-react';
import '@/app/animations.css';
import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { usePathname } from 'next/navigation';

export default function Header() {
    const { t, language, setLanguage } = useLanguage();
    const [open, setOpen] = useState(false);
    const langRef = useRef<HTMLDivElement>(null);
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            if (!langRef.current) return;
            if (!langRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('click', onClick);

        const handleScroll = () => {
            const scrollContainer = document.querySelector(".scroll-container") || window;
            const scrollTop = scrollContainer === window ? window.scrollY : (scrollContainer as HTMLElement).scrollTop;
            setScrolled(scrollTop > 50);
        };

        const scrollContainer = document.querySelector(".scroll-container") || window;
        scrollContainer.addEventListener('scroll', handleScroll);
        handleScroll(); // initial check

        return () => {
            document.removeEventListener('click', onClick);
            scrollContainer.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const menuItems = [
        { label: t('nav_home'), href: '/' },
        { label: t('nav_services'), href: '/services' },
        { label: t('nav_about'), href: '/about' },
        { label: t('nav_contact'), href: '/contact' },
    ];

    const isTransparent = pathname === '/contact' && !scrolled;
    const headerBg = isTransparent ? 'transparent' : '#ffffff';
    const headerBorder = isTransparent ? 'transparent' : '#e5e5e5';
    const textColor = isTransparent ? '#ffffff' : '#222222';
    const logoColor = isTransparent ? '#ffffff' : '#111111';

    return (
        <header
            className="fixed top-0 left-0 w-full h-[80px] border-b z-[1000] flex items-center justify-between px-[60px] box-border transition-colors duration-300"
            style={{ boxShadow: 'none', background: headerBg, borderColor: headerBorder }}
        >
            {/* Logo */}
            <Link
                href="/"
                className="text-[20px] font-semibold tracking-[1px] uppercase no-underline transition-colors duration-300"
                style={{ color: logoColor }}
            >
                IPCOM
            </Link>

            {/* Navigation menu */}
            <nav className="flex items-center gap-[36px]">
                {menuItems.map((item) => (
                    <Link
                        key={item.label}
                        href={item.href}
                        className="text-[15px] font-medium no-underline tracking-normal normal-case nav-link relative transition-colors duration-300"
                        style={{ color: textColor }}
                    >
                        {item.label}
                    </Link>
                ))}
            </nav>

            {/* Right-side actions */}
            <div className="flex items-center gap-[20px]">
                <div className="relative" ref={langRef}>
                    <button
                        aria-label={t('aria_language')}
                        className="transition-colors duration-300"
                        style={{ color: 'black' }}
                        onClick={() => setOpen((v) => !v)}
                    >
                        <Globe size={20} />
                    </button>
                    {open && (
                        <div
                            className="absolute right-0 mt-2 w-36 bg-white rounded-lg shadow-lg ring-1 ring-black/5 language-fade"
                            style={{ zIndex: 1100, color: '#222222' }}
                        >
                            <button
                                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center justify-between"
                                onClick={() => { setLanguage('en'); setOpen(false); }}
                            >
                                <span>{t('lang_en')}</span>
                                {language === 'en' ? <Check size={16} /> : null}
                            </button>
                            <button
                                className="w-full text-left px-3 py-2 text-sm hover:bg-gray-50 flex items-center justify-between"
                                onClick={() => { setLanguage('am'); setOpen(false); }}
                            >
                                <span>{t('lang_am')}</span>
                                {language === 'am' ? <Check size={16} /> : null}
                            </button>
                        </div>
                    )}
                </div>
                <button
                    aria-label={t('aria_login')}
                    className="transition-colors duration-300"
                    style={{ color: 'black' }}
                >
                    <User size={20} />
                </button>
            </div>
        </header>
    );
}
