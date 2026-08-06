
'use client';

import { useLanguage } from "@/context/LanguageContext";

export default function ProjectsPage() {
    const { t } = useLanguage();
    return (
        <div className="min-h-screen pt-32 px-6 md:px-12">
            <h1 className="text-6xl md:text-8xl font-black mb-8">{t('projects_title')}</h1>
            <p className="text-xl max-w-2xl">{t('projects_intro')}</p>
        </div>
    );
}
