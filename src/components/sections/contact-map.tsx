'use client';

import { useState, useRef, useEffect } from 'react';
import { Map as MapIcon } from 'lucide-react';
import dynamic from 'next/dynamic';

const MapClient = dynamic(() => import('./map-client'), {
    ssr: false,
    loading: () => (
        <div className="absolute inset-0 w-full h-full bg-[#111111] flex flex-col items-center justify-center text-white/50 z-0 px-6 text-center">
            <MapIcon size={48} className="mb-4 opacity-50 animate-pulse" />
            <p className="font-semibold text-white/80 text-lg">Loading Map...</p>
        </div>
    )
});

export default function ContactMap() {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.disconnect();
            }
        }, { threshold: 0, rootMargin: '1000px' });

        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="relative w-full h-[500px] md:h-[600px] lg:h-[650px] overflow-hidden bg-black/5">
            <div className="absolute top-0 left-0 w-full h-[100px] bg-gradient-to-b from-white to-transparent opacity-100 z-10 pointer-events-none" />

            {isVisible && <MapClient />}
        </section>
    );
}

