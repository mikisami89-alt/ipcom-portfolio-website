'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import TextReveal from '@/components/animations/text-reveal';
import { useLanguage } from '@/context/LanguageContext';

const services = [
    { categoryKey: 'svc_cat_infrastructure', titleKey: 'svc_title_data_center', descKey: 'svc_desc_data_center' },
    { categoryKey: 'svc_cat_connectivity', titleKey: 'svc_title_core_networking', descKey: 'svc_desc_core_networking' },
    { categoryKey: 'svc_cat_compute', titleKey: 'svc_title_virtualization', descKey: 'svc_desc_virtualization' },
    { categoryKey: 'svc_cat_collaboration', titleKey: 'svc_title_unified_comm', descKey: 'svc_desc_unified_comm' },
    { categoryKey: 'svc_cat_protection', titleKey: 'svc_title_safety_security', descKey: 'svc_desc_safety_security' },
    { categoryKey: 'svc_cat_efficiency', titleKey: 'svc_title_performance', descKey: 'svc_desc_performance' },
    { categoryKey: 'svc_cat_reliability', titleKey: 'svc_title_it_support', descKey: 'svc_desc_it_support' },
];

export default function Services() {
    const { t } = useLanguage();
    return (
        <section id="services" className="bg-white text-black py-32">
            <div className="max-w-[1800px] mx-auto px-6">
                <TextReveal text={t('services_title')} className="text-6xl md:text-9xl font-black tracking-tighter mb-24 uppercase" />

                <div className="flex flex-col border-t border-black">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.titleKey}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative border-b border-black py-12 md:py-20 flex flex-col md:flex-row justify-between items-start md:items-center hover:bg-neutral-50 transition-colors duration-500 cursor-pointer overflow-hidden"
                        >
                            <div className="md:w-1/4 mb-4 md:mb-0">
                                <span className="text-xs font-bold tracking-widest uppercase text-neutral-400 group-hover:text-black transition-colors">{t(service.categoryKey)}</span>
                            </div>

                            <div className="md:w-1/2">
                                <h3 className="text-4xl md:text-7xl font-bold tracking-tighter group-hover:translate-x-4 transition-transform duration-500">{t(service.titleKey)}</h3>
                            </div>

                            <div className="md:w-1/4 flex justify-between items-center w-full md:justify-end mt-4 md:mt-0">
                                <p className="max-w-xs text-neutral-500 text-lg group-hover:text-black transition-colors hidden md:block opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 duration-500 delay-100">{t(service.descKey)}</p>
                                <ArrowUpRight size={48} className="transform group-hover:rotate-45 transition-transform duration-500" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
