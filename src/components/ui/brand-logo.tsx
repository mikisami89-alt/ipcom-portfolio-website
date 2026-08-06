'use client';

import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

export default function BrandLogo() {
  const { t } = useLanguage();
  return (
    <div
      className="inline-flex flex-col items-center justify-center select-none"
      aria-label={t('brand_aria')}
      style={{ color: 'inherit' }}
    >
      <div
        className="flex items-center leading-none text-[128px] font-bold uppercase"
        style={{
          fontFamily: 'var(--font-brand)',
          letterSpacing: '-0.02em',
        }}
      >
        <span>I</span>
        <span>P</span>
        <span>C</span>
        <span
          aria-hidden
          className="inline-flex items-center justify-center w-[112px] h-[112px] rounded-full bg-red-600 text-white align-middle relative top-[-4px]"
        >
          <span
            style={{
              position: 'absolute',
              inset: 0,
              borderRadius: '50%',
              background: '#e11919',
            }}
          />
          <span
            style={{
              position: 'absolute',
              inset: '20%',
              borderRadius: '50%',
              background: '#ffffff',
            }}
          />
          <span
            style={{
              position: 'absolute',
              inset: '36%',
              borderRadius: '50%',
              background: '#e11919',
            }}
          />
        </span>
        <span>M</span>
      </div>
      <div
        className="tracking-[3px] uppercase"
        style={{
          fontFamily: 'var(--font-brand)',
          fontWeight: 600,
          fontSize: '20px',
          color: 'inherit',
          opacity: 0.9,
        }}
      >
        {t('brand_suffix')}
      </div>
    </div>
  );
}
