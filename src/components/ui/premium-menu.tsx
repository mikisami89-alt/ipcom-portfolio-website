'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/context/LanguageContext';

export default function PremiumMenu() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  // Hamburger menu positioning - adjust these values to reposition
  const hamburgerPosition = {
    position: 'fixed' as const,
    top: '40px',
    right: '40px',
    // bottom: 'auto', // Uncomment and set value to position from bottom
    // left: 'auto',   // Uncomment and set value to position from left
  };

  useEffect(() => {
    const html = document.documentElement;
    if (open) {
      html.classList.add('vm-locked');
    } else {
      html.classList.remove('vm-locked');
    }
    return () => html.classList.remove('vm-locked');
  }, [open]);

  const toggle = () => setOpen((v) => !v);
  const close = () => setOpen(false);

  return (
    <>
      <button
        className={`vm-btn ${open ? 'vm-open' : ''}`}
        aria-label={open ? t('aria_close_menu') : t('aria_open_menu')}
        aria-expanded={open}
        onClick={toggle}
        style={hamburgerPosition}
      >
        <span className="vm-line" />
        <span className="vm-line" />
        <span className="vm-line" />
      </button>

      <div
        className={`vm-overlay ${open ? 'is-active' : ''}`}
        aria-hidden={!open}
        onClick={(e) => {
          if (e.currentTarget === e.target) close();
        }}
      >
        <div className="vm-overlay__inner">
          <nav className={`vm-nav ${open ? 'vm-animate' : ''}`} role="navigation" aria-label="Main">
            <Link href="/" onClick={close}>{t('nav_home')}</Link>
            <Link href="/services" onClick={close}>{t('nav_services')}</Link>
            <Link href="/about" onClick={close}>{t('nav_about')}</Link>
            <Link href="/contact" onClick={close}>{t('nav_contact')}</Link>
          </nav>
        </div>
      </div>
    </>
  );
}
