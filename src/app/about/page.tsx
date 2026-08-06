
'use client';

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Testimonials3D from "@/components/Testimonials3D";
import CompanyProcessTimeline from "@/components/sections/CompanyProcessTimeline";

export default function AboutPage() {
    const [vis, setVis] = useState([false, false, false]);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const paraRef = useRef<HTMLParagraphElement>(null);
    const highlightRef = useRef<HTMLDivElement>(null);
    const { t } = useLanguage();

    useEffect(() => {
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    const targets = [titleRef.current, paraRef.current, highlightRef.current];
                    targets.forEach((t, idx) => {
                        if (t && entry.target === t && entry.isIntersecting) {
                            setVis((v) => {
                                const nv = [...v];
                                nv[idx] = true;
                                return nv;
                            });
                            obs.unobserve(entry.target);
                        }
                    });
                });
            },
            { threshold: 0.15 }
        );
        if (titleRef.current) obs.observe(titleRef.current);
        if (paraRef.current) obs.observe(paraRef.current);
        if (highlightRef.current) obs.observe(highlightRef.current);
        return () => obs.disconnect();
    }, []);

    return (
        <section className="about-section">
            <style jsx>{`
                .about-section {
                    background: #ffffff;
                    color: #111111;
                    width: 100%;
                }
                .about-intro {
                    max-width: 1000px;
                    margin: 0 auto;
                    padding: 120px 40px;
                    text-align: center;
                }
                .about-title {
                    text-transform: uppercase;
                    font-weight: 700;
                    letter-spacing: 0.02em;
                    margin-bottom: 16px;
                    color: #000000;
                    font-size: 48px;
                }
                @media (min-width: 768px) {
                    .about-title {
                        font-size: 64px;
                    }
                }
                .about-paragraph {
                    font-size: 16px;
                    line-height: 1.6;
                    color: #555555;
                    max-width: 800px;
                    margin: 0 auto 16px;
                }
                .about-highlight {
                    font-size: 18px;
                    font-weight: 700;
                    color: #111111;
                    margin-top: 12px;
                }
                .strengths-section {
                    max-width: 1000px;
                    margin: 0 auto;
                    padding: 40px 40px 120px;
                }
                .section-title {
                    font-size: 2rem;
                    line-height: 1.2;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    margin: 0 0 32px 0;
                    color: #000000;
                    text-align: center;
                }
                .strengths-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 40px;
                }
                @media (max-width: 1024px) {
                    .strengths-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
                @media (max-width: 768px) {
                    .strengths-grid {
                        grid-template-columns: 1fr;
                    }
                }
                .experience-section {
                    max-width: 1000px;
                    margin: 0 auto;
                    padding: 40px 40px 120px;
                }
                .experience-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 40px;
                }
                @media (max-width: 1024px) {
                    .experience-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
                @media (max-width: 768px) {
                    .experience-grid {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>

            <div className="about-intro">
                <h1
                    ref={titleRef}
                    style={{ transitionDelay: "0s" }}
                    className={`about-title transition-all duration-[800ms] ease-out ${vis[0] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[40px]"
                        }`}
                >
                    {t('hero_title')}
                </h1>
                <p
                    ref={paraRef}
                    style={{ transitionDelay: "0.08s" }}
                    className={`about-paragraph transition-all duration-[800ms] ease-out ${vis[1] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[40px]"
                        }`}
                >
                    Education, Enterprise, Government, Banking and Finance, and Service Providers now have a reliable local technology partner that is right for their needs. Our goal is to revolutionize ICT performance through first-class professional services.
                </p>
                <div
                    ref={highlightRef}
                    style={{ transitionDelay: "0.16s" }}
                    className={`about-highlight transition-all duration-[800ms] ease-out ${vis[2] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[40px]"
                        }`}
                >
                    {t('hero_sub')}
                </div>
            </div>

            <CompanyProcessTimeline />
            <BeliefSection />
            <FlipCardsSection />
            <PartnersSection />
            <Testimonials3D />

        </section>
    );
}

function BeliefSection() {
    const { t } = useLanguage();
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    const [touched, setTouched] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    obs.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, []);
    return (
        <section className="w-full py-12 flex justify-center items-center bg-white">
            <style jsx>{`
                .belief-inner {
                    max-width: 1000px;
                    width: 100%;
                    margin: 0 auto;
                    padding: 0 40px 20px;
                    text-align: center;
                }
                .belief-entry {
                    transition: transform 0.8s ease-out, opacity 0.8s ease-out;
                    transform: translateY(30px);
                    opacity: 0;
                }
                .belief-entry.visible {
                    transform: translateY(0);
                    opacity: 1;
                }
                .belief-float {
                    display: inline-block;
                }
                .belief-entry.visible .belief-float {
                    animation: floatyLogo 6s ease-in-out infinite;
                }
                .belief-entry.touched .belief-float {
                    animation: floatyStrong 6s ease-in-out infinite;
                }
                @keyframes floatyLogo {
                    0% { transform: translateY(0); }
                    50% { transform: translateY(-3px); }
                    100% { transform: translateY(0); }
                }
                @keyframes floatyStrong {
                    0% { transform: translateY(0); }
                    50% { transform: translateY(-6px); }
                    100% { transform: translateY(0); }
                }
                .belief-headline {
                    font-size: 28px;
                    font-weight: 800;
                    color: #111111;
                    letter-spacing: 0.02em;
                    margin-bottom: 8px;
                }
                @media (min-width: 768px) {
                    .belief-headline { font-size: 36px; }
                }
                .belief-sub {
                    font-size: 16px;
                    color: #555555;
                    line-height: 1.6;
                    max-width: 900px;
                    margin: 0 auto;
                }
            `}</style>
            <div className="belief-inner">
                <div
                    ref={ref}
                    className={`belief-entry ${visible ? "visible" : ""} ${touched ? "touched" : ""}`}
                    style={{ transitionDelay: "0.1s" }}
                    onPointerDown={() => {
                        setTouched(true);
                        window.setTimeout(() => setTouched(false), 6000);
                    }}
                    onPointerUp={() => setTouched(false)}
                    onTouchStart={() => {
                        setTouched(true);
                        window.setTimeout(() => setTouched(false), 6000);
                    }}
                >
                    <div className="belief-float">
                        <h3 className="belief-headline">{t('collab_headline')}</h3>
                        <p className="belief-sub">{t('collab_sub')}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function FlipCardsSection() {
    const { t } = useLanguage();
    type Bar = { labelKey: string; value: number };
    const cards: { titleKey: string; bars: Bar[] }[] = [
        {
            titleKey: "about_strengths",
            bars: [
                { labelKey: "bar_smart_solutions", value: 100 },
                { labelKey: "bar_data_center_solutions", value: 100 },
                { labelKey: "bar_network_infra", value: 100 },
                { labelKey: "bar_unified_comm", value: 100 },
                { labelKey: "bar_erp", value: 100 },
                { labelKey: "bar_consultancy", value: 100 },
            ],
        },
        {
            titleKey: "about_experience",
            bars: [
                { labelKey: "bar_smart_solutions", value: 100 },
                { labelKey: "bar_data_center_solutions", value: 100 },
                { labelKey: "bar_network_infra", value: 100 },
                { labelKey: "bar_customer_support", value: 100 },
            ],
        },
        {
            titleKey: "about_business_sector",
            bars: [
                { labelKey: "sector_education", value: 100 },
                { labelKey: "sector_industry", value: 100 },
                { labelKey: "sector_health", value: 100 },
                { labelKey: "sector_banking", value: 100 },
                { labelKey: "sector_government", value: 100 },
            ],
        },
    ];

    return (
        <>
            <style jsx>{`
                .flipcards-wrap {
                    width: 100%;
                    background: #ffffff;
                }
                .flipcards-inner {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 100px 40px;
                    box-sizing: border-box;
                }
                .flipcards-grid {
                    display: grid;
                    grid-template-columns: repeat(3, 1fr);
                    gap: 32px;
                }
                @media (max-width: 1024px) {
                    .flipcards-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
                @media (max-width: 768px) {
                    .flipcards-grid {
                        grid-template-columns: 1fr;
                    }
                }
                .interactive-card {
                    perspective: 1000px;
                    height: 550px;
                }
                .card-inner {
                    position: relative;
                    width: 100%;
                    height: 100%;
                    border-radius: 24px;
                    transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.8s cubic-bezier(0.22, 1, 0.36, 1);
                    transform-style: preserve-3d;
                    cursor: pointer;
                    box-shadow: 0 10px 30px rgba(0,0,0,0.05);
                }
                @media (hover: hover) and (pointer: fine) {
                    .interactive-card:hover .card-inner {
                        transform: rotateY(180deg) translateZ(20px) scale(1.03);
                        box-shadow: 0 25px 50px rgba(0,0,0,0.15);
                    }
                }
                .interactive-card.active .card-inner {
                    transform: rotateY(180deg) translateZ(20px) scale(1.03);
                    box-shadow: 0 25px 50px rgba(0,0,0,0.15);
                }
                .card-front,
                .card-back {
                    position: absolute;
                    inset: 0;
                    padding: 40px;
                    border-radius: 24px;
                    background: #ffffff;
                    backface-visibility: hidden;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    overflow: hidden;
                    text-align: center;
                }
                .card-front h3 {
                    margin-top: auto;
                    margin-bottom: auto;
                    font-size: 32px;
                    font-weight: 700;
                    color: #000;
                    text-transform: uppercase;
                }
                .card-back {
                    transform: rotateY(180deg);
                    background: #ffffff;
                    align-items: flex-start;
                    text-align: left;
                    overflow-y: auto;
                }
                .click-hint {
                    margin-top: auto;
                    font-size: 12px;
                    font-weight: 600;
                    color: #888;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 6px;
                }
                .back-content {
                    width: 100%;
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    opacity: 0;
                    transform: scale(0.95);
                    transition: opacity 0.4s ease, transform 0.4s ease;
                }
                @media (hover: hover) and (pointer: fine) {
                    .interactive-card:hover .back-content {
                        opacity: 1;
                        transform: scale(1);
                        transition-delay: 0.2s;
                    }
                }
                .interactive-card.active .back-content {
                    opacity: 1;
                    transform: scale(1);
                    transition-delay: 0.2s;
                }
                @media (max-width: 768px) {
                    .interactive-card {
                        height: 600px;
                    }
                    .card-front, .card-back {
                        padding: 24px;
                    }
                    .card-front h3 {
                        font-size: 24px;
                    }
                }
                .bar {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                }
                .bar-label {
                    font-size: 14px;
                    font-weight: 700;
                    letter-spacing: 0.02em;
                    color: #222222;
                    text-transform: uppercase;
                    transform: translateX(-20px);
                    opacity: 0;
                    transition:
                        transform 0.8s ease-out,
                        opacity 0.8s ease-out;
                }
                .bar-label.visible {
                    transform: translateX(0);
                    opacity: 1;
                }
                .bar-head {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                }
                .bar-percent {
                    font-size: 12px;
                    font-weight: 800;
                    color: #ff2e2e;
                    transform: translateX(-20px);
                    opacity: 0;
                    transition:
                        transform 0.8s ease-out,
                        opacity 0.8s ease-out;
                }
                .bar-percent.visible {
                    transform: translateX(0);
                    opacity: 1;
                }
                .bar-track {
                    width: 100%;
                    height: 10px;
                    background: #eaeaea;
                    border-radius: 8px;
                    overflow: hidden;
                }
                .bar-fill {
                    height: 100%;
                    width: 0%;
                    background: linear-gradient(90deg, #ff2e2e, #ff4d4d);
                    border-radius: 8px;
                    transition: width 0.8s ease-out;
                    will-change: width;
                }
                .bar-fill.glow {
                    box-shadow: 0 0 10px rgba(255, 77, 77, 0.4);
                }
            `}</style>
            <FlipCardsReveal>
                <section className="flipcards-wrap">
                    <div className="flipcards-inner">
                        <div className="flipcards-grid">
                            {cards.map((card, idx) => (
                                <Flip3DCard key={card.titleKey} title={t(card.titleKey)} bars={card.bars.map(b => ({ label: t(b.labelKey), value: b.value }))} index={idx} />
                            ))}
                        </div>
                    </div>
                </section>
            </FlipCardsReveal>
        </>
    );
}

function Flip3DCard({ title, bars, index }: { title: string; bars: { label: string; value: number }[]; index: number }) {
    const { t } = useLanguage();
    const [flipped, setFlipped] = useState(false);
    const [progress, setProgress] = useState<number[]>(() => bars.map(() => 0));
    const [glow, setGlow] = useState<boolean[]>(() => bars.map(() => false));
    const [isVisible, setIsVisible] = useState(false);
    const cardRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const rafs: number[] = [];
        const timers: number[] = [];
        if (flipped) {
            bars.forEach((b, i) => {
                const delay = i * 150;
                const t = window.setTimeout(() => {
                    const duration = 1200;
                    const start = performance.now();
                    const step = (now: number) => {
                        const elapsed = now - start;
                        const tNorm = Math.min(1, elapsed / duration);
                        const eased = 1 - Math.pow(1 - tNorm, 3);
                        const val = Math.round(b.value * eased);
                        setProgress((prev) => {
                            const next = [...prev];
                            next[i] = val;
                            return next;
                        });
                        if (tNorm < 1) {
                            rafs[i] = requestAnimationFrame(step);
                        } else {
                            setGlow((prev) => {
                                const next = [...prev];
                                next[i] = true;
                                return next;
                            });
                        }
                    };
                    rafs[i] = requestAnimationFrame(step);
                }, delay);
                timers[i] = t;
            });
        }
        return () => {
            timers.forEach((t) => clearTimeout(t));
            rafs.forEach((r) => cancelAnimationFrame(r));
        };
    }, [flipped, bars]);
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );
        if (cardRef.current) observer.observe(cardRef.current);
        return () => observer.disconnect();
    }, []);

    const delay = (index % 3) * 0.15;

    return (
        <div
            ref={cardRef}
            style={{ transitionDelay: `${delay}s` }}
            className={`
                w-full min-w-0 max-w-full transition-all duration-[800ms] ease-out
                ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[40px]"}
                interactive-card ${flipped ? 'active' : ''}
            `}
            onClick={() => setFlipped((f) => !f)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFlipped((f) => !f);
                }
            }}
            aria-pressed={flipped}
            aria-label={`${title} card`}
        >
            <div className="card-inner">
                <div className="card-front">
                    <h3>{title}</h3>
                    <div className="click-hint">{t('click_for_details')}</div>
                </div>
                <div className="card-back">
                    <div className="back-content">
                        {bars.map((b, i) => (
                            <div className="bar" key={b.label}>
                                <div className="bar-head">
                                    <div
                                        className={`bar-label ${flipped ? "visible" : ""}`}
                                        style={{ transitionDelay: `${i * 0.15}s` }}
                                    >
                                        {b.label}
                                    </div>
                                    <div
                                        className={`bar-percent ${flipped ? "visible" : ""}`}
                                        style={{ transitionDelay: `${i * 0.15 + 0.05}s` }}
                                    >
                                        {progress[i]}%
                                    </div>
                                </div>
                                <div className="bar-track">
                                    <div
                                        className={`bar-fill ${glow[i] ? "glow" : ""}`}
                                        style={{
                                            width: flipped ? `${b.value}%` : "0%",
                                            transitionDelay: `${i * 0.15}s`,
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function TimelineSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [entered, setEntered] = useState(false);
    const { t } = useLanguage();
    const milestones = ["year_2010", "tl_building_automation", "tl_data_center", "tl_system_integration", "tl_complete_ict"];

    useEffect(() => {
        const node = containerRef.current;
        if (!node) return;
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setEntered(true);
                    obs.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );
        obs.observe(node);
        return () => obs.disconnect();
    }, []);

    return (
        <>
            <style jsx>{`
                .timeline-wrap {
                    width: 100%;
                    background: #f8f8f8;
                    overflow-x: auto;
                    overflow-y: hidden;
                }
                .timeline-inner {
                    max-width: 1200px;
                    margin: 0 auto;
                    padding: 60px 40px 100px 40px;
                    box-sizing: border-box;
                }
                .timeline-row {
                    display: flex;
                    align-items: center;
                    gap: 32px;
                    flex-wrap: wrap;
                }
                .milestone {
                    font-weight: 800;
                    letter-spacing: 0.02em;
                    color: #111111;
                    line-height: 1.1;
                    transform: translateY(40px);
                    opacity: 0;
                    transition:
                        transform 0.8s ease-out,
                        opacity 0.8s ease-out;
                    will-change: transform, opacity;
                }
                .milestone.visible {
                    transform: translateY(0);
                    opacity: 1;
                }
                .milestone .text {
                    display: inline-block;
                }
                .milestone.visible .text {
                    animation: floaty 6s ease-in-out infinite;
                }
                @keyframes floaty {
                    0% { transform: translateY(0); }
                    50% { transform: translateY(-6px); }
                    100% { transform: translateY(0); }
                }
                .text.size-2010 { font-size: 40px; }
                .text.size-text { font-size: 32px; }
                @media (min-width: 768px) {
                    .text.size-2010 { font-size: 56px; }
                    .text.size-text { font-size: 44px; }
                }
                .arrow {
                    font-weight: 900;
                    color: #111111;
                    line-height: 1;
                    transform: scaleX(0);
                    transform-origin: left center;
                    transition: transform 0.8s ease-out;
                    will-change: transform;
                    font-size: 42px;
                }
                @media (min-width: 768px) {
                    .arrow { font-size: 54px; }
                }
                .arrow.visible {
                    transform: scaleX(1);
                }
                @media (max-width: 768px) {
                    .arrow {
                        display: none;
                    }
                }
            `}</style>
            <section className="timeline-wrap">
                <div ref={containerRef} className="timeline-inner">
                    <div className="timeline-row">
                        {(() => {
                            const nodes: ReactNode[] = [];
                            milestones.forEach((m, i) => {
                                nodes.push(
                                    <div
                                        key={`milestone-${i}`}
                                        className={`milestone ${entered ? "visible" : ""}`}
                                        style={{ transitionDelay: `${(i % 3) * 0.15}s` }}
                                    >
                                        <span className={`text ${i === 0 ? "size-2010" : "size-text"}`}>{t(m)}</span>
                                    </div>
                                );
                                if (i < milestones.length - 1) {
                                    nodes.push(
                                        <span
                                            key={`arrow-${i}`}
                                            className={`arrow ${entered ? "visible" : ""}`}
                                            style={{ transitionDelay: `${(i % 3) * 0.15 + 0.05}s` }}
                                        >
                                            &gt;
                                        </span>
                                    );
                                }
                            });
                            return nodes;
                        })()}
                    </div>
                </div>
            </section>
        </>
    );
}

function FlipCardsReveal({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={ref}
            className={`
                w-full transition-all duration-[800ms] ease-out
                ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[40px]"}
            `}
        >
            {children}
        </div>
    );
}

function PartnersSection() {
    const partners = [
        { name: "Cisco", domain: "cisco.com" },
        { name: "Dell", domain: "dell.com" },
        { name: "Microsoft", domain: "microsoft.com" },
        { name: "Huawei", domain: "huawei.com" },
        { name: "VMware", domain: "vmware.com" },
        { name: "Red Hat", domain: "redhat.com" },
        { name: "APC", domain: "apc.com" },
        { name: "Axis", domain: "axis.com" },
        { name: "Avaya", domain: "avaya.com" },
        { name: "D-Link", domain: "dlink.com" },
        { name: "Odoo", domain: "odoo.com" },
        { name: "Molex", domain: "molex.com" },
        { name: "Panduit", domain: "panduit.com" },
        { name: "Milestone", domain: "milestonesys.com" },
        { name: "Poly", domain: "poly.com" },
        { name: "Roxtec", domain: "roxtec.com" },
        { name: "Symantec", domain: "broadcom.com" },
        { name: "Zimbra", domain: "zimbra.com" },
        { name: "SMART", domain: "smarttech.com" }
    ];

    const ref = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const obs = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    obs.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, []);

    return (
        <section className="partners-section">
            <style jsx>{`
                .partners-section {
                    width: 100%;
                    background: #ffffff;
                    padding: 100px 40px;
                }
                .partners-inner {
                    max-width: 1200px;
                    margin: 0 auto;
                    text-align: center;
                }
                .partners-title {
                    font-size: 36px;
                    font-weight: 700;
                    margin-bottom: 16px;
                    text-transform: uppercase;
                    color: #000;
                }
                .partners-sub {
                    font-size: 18px;
                    color: #555;
                    max-width: 700px;
                    margin: 0 auto 60px;
                    line-height: 1.6;
                }
                .partners-grid {
                    display: grid;
                    grid-template-columns: repeat(4, 1fr);
                    gap: 60px 40px;
                    align-items: center;
                }
                @media (max-width: 1024px) {
                    .partners-grid {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }
                @media (max-width: 768px) {
                    .partners-grid {
                        grid-template-columns: repeat(2, 1fr);
                        gap: 40px 20px;
                    }
                }
                @media (max-width: 480px) {
                    .partners-grid {
                        grid-template-columns: 1fr;
                    }
                }
                .partner-entry {
                    opacity: 0;
                    transform: translateY(40px);
                    transition: opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
                    will-change: opacity, transform;
                }
                .partner-entry.visible {
                    opacity: 1;
                    transform: translateY(0);
                }
                .partner-float {
                    height: 120px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    gap: 16px;
                }
                .partner-logo-container {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    width: 100%;
                    height: 64px;
                }
                .partner-name-label {
                    font-size: 13px;
                    font-weight: 600;
                    color: #555;
                    text-transform: uppercase;
                    letter-spacing: 0.08em;
                    opacity: 0.5;
                    transition: opacity 0.5s ease, color 0.5s ease;
                    text-align: center;
                }
                .partner-entry:hover .partner-name-label {
                    opacity: 1;
                    color: #111;
                }
                .partner-entry.visible .partner-float {
                    animation: floatyLogo 6s ease-in-out infinite;
                }
                @keyframes floatyLogo {
                    0% { transform: translateY(0); }
                    50% { transform: translateY(-3px); }
                    100% { transform: translateY(0); }
                }
                .partner-logo {
                    max-width: 180px;
                    max-height: 64px;
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    filter: grayscale(100%);
                    opacity: 0.6;
                    transition: all 0.5s cubic-bezier(0.22, 1, 0.36, 1);
                }
                .logo-panduit, .logo-milestone, .logo-poly, .logo-symantec, .logo-smart {
                    transform: scale(1.45);
                }
                .partner-logo:hover {
                    filter: grayscale(0%);
                    opacity: 1;
                    transform: translateY(-4px) scale(1.05);
                }
                .logo-panduit:hover, .logo-milestone:hover, .logo-poly:hover, .logo-symantec:hover, .logo-smart:hover {
                    transform: translateY(-4px) scale(1.52);
                }
            `}</style>
            <div className="partners-inner">
                <h2 className="partners-title">Partners</h2>
                <p className="partners-sub">
                    IPCOM has partnered with top technology solution providers, to make sure you'll have that right solution you deserve.
                </p>
                <div ref={ref} className="partners-grid">
                    {partners.map((partner, i) => {
                        const slug = partner.name.toLowerCase().replace(/ /g, '-').replace(/\./g, '');
                        return (
                            <div
                                key={partner.name}
                                className={`partner-entry ${isVisible ? "visible" : ""}`}
                                style={{ transitionDelay: `${i * 0.08}s` }}
                            >
                                <div
                                    className="partner-float"
                                    style={{
                                        animationDuration: `${6 + (i % 3)}s`,
                                        animationDelay: `${i * 0.4}s`
                                    }}
                                >
                                    <div className="partner-logo-container">
                                        <img
                                            src={`/images/partners/${slug}.svg`}
                                            alt={`${partner.name} Logo`}
                                            className={`partner-logo logo-${slug}`}
                                            loading="lazy"
                                            onError={(e) => {
                                                const img = e.currentTarget as HTMLImageElement;
                                                img.style.display = "none";
                                                if (img.nextElementSibling) {
                                                    img.nextElementSibling.classList.remove("hidden");
                                                }
                                            }}
                                        />
                                        <span className="partner-text-fallback hidden">{partner.name}</span>
                                    </div>
                                    <span className="partner-name-label">{partner.name}</span>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
