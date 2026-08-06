'use client';

import { motion } from 'framer-motion';
import { MessageCircle, Send, Mail, Phone, Linkedin } from 'lucide-react';
import React from 'react';
import { useLanguage } from '@/context/LanguageContext';

type ConnectionItem = {
  href: string;
  external: boolean;
  Icon: React.ComponentType<{ size?: number; className?: string }>;
  colorClass: string;
  nameKey: string;
  descKey: string;
};

const items: ConnectionItem[] = [
  {
    href: 'https://wa.me/251911641076',
    external: true,
    Icon: MessageCircle,
    colorClass: 'text-green-600',
    nameKey: 'conn_whatsapp_name',
    descKey: 'conn_whatsapp_desc',
  },
  {
    href: 'https://t.me/ipcomtechnologies',
    external: true,
    Icon: Send,
    colorClass: 'text-blue-600',
    nameKey: 'conn_telegram_name',
    descKey: 'conn_telegram_desc',
  },
  {
    href: 'mailto:info@ipcomtechnologies.com',
    external: false,
    Icon: Mail,
    colorClass: 'text-neutral-700',
    nameKey: 'conn_email_name',
    descKey: 'conn_email_desc',
  },
  {
    href: 'tel:+251116611598',
    external: false,
    Icon: Phone,
    colorClass: 'text-neutral-800',
    nameKey: 'conn_phone_name',
    descKey: 'conn_phone_desc',
  },
  {
    href: 'https://www.linkedin.com/company/ipcom-technologies',
    external: true,
    Icon: Linkedin,
    colorClass: 'text-blue-600',
    nameKey: 'conn_linkedin_name',
    descKey: 'conn_linkedin_desc',
  },
];

import type { Variants } from 'framer-motion';

const containerVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function ContactConnectionsSection() {
  const { t } = useLanguage();
  return (
    <section className="relative py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900">{t('connections_section_title')}</h2>
          <p className="text-neutral-600 text-lg mt-4">{t('connections_section_sub')}</p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '0px 0px -20% 0px' }}
          className="flex flex-wrap justify-center gap-10"
        >
          {items.map(({ nameKey, descKey, href, external, Icon, colorClass }, idx) => {
            const content = (
              <motion.div
                variants={itemVariants}
                className="w-[180px] h-[180px] rounded-2xl bg-neutral-50 border border-neutral-200 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-neutral-400 hover:bg-white"
                aria-label={t(nameKey)}
              >
                <Icon size={44} className={colorClass} />
                <div className="mt-4">
                  <div className="font-medium text-lg text-neutral-900">{t(nameKey)}</div>
                  <div className="text-sm text-neutral-500 mt-1">{t(descKey)}</div>
                </div>
              </motion.div>
            );

            return external ? (
              <a
                key={idx}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="no-underline"
              >
                {content}
              </a>
            ) : (
              <a key={idx} href={href} className="no-underline">
                {content}
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
