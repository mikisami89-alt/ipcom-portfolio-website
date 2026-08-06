"use client";

import Header from "@/components/ui/header";
import OurProcess from "@/components/sections/our-process";
import { useEffect, useRef, useState } from "react";
import { Star, Lightbulb, Users, Shield, Award } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

// Service Data
const services = [
    { titleKey: "svc_title_data_center", descriptionKeys: ["svc_dc_p1", "svc_dc_p1_ext", "svc_dc_p2"], image: "/datacenters.png", imageAltKey: "svc_title_data_center" },
    { titleKey: "svc_title_core_networking", descriptionKeys: ["svc_core_p1", "svc_core_p2", "svc_core_p3"], image: "/images/services/core-network.jpg", imageAltKey: "svc_title_core_networking" },
    { titleKey: "svc_title_virtualization", descriptionKeys: ["svc_virt_p1", "svc_virt_p2", "svc_virt_p3", "svc_virt_p4", "svc_virt_p5"], image: "/images/services/virtualization.jpg", imageAltKey: "svc_title_virtualization" },
    { titleKey: "svc_title_unified_comm", descriptionKeys: ["svc_uc_p1", "svc_uc_p2"], image: "/images/services/unified-communication.jpg", imageAltKey: "svc_title_unified_comm" },
    { titleKey: "svc_title_safety_security", descriptionKeys: ["svc_sec_p1", "svc_sec_p2", "svc_sec_p3"], image: "/images/services/security.jpg", imageAltKey: "svc_title_safety_security" },
    { titleKey: "svc_title_performance", descriptionKeys: ["svc_perf_p1", "svc_perf_p2", "svc_perf_p3"], image: "/images/services/performance.jpg", imageAltKey: "svc_title_performance" },
    { titleKey: "svc_title_it_support", descriptionKeys: ["svc_support_p1", "svc_support_p2"], image: "/images/services/it-support.jpg", imageAltKey: "svc_title_it_support" },
    { titleKey: "svc_title_building_automation", descriptionKeys: ["svc_building_p1"], image: "/images/services/building-automation.jpg", imageAltKey: "svc_title_building_automation" },
    { titleKey: "svc_title_smart_systems", descriptionKeys: ["svc_smart_p1", "svc_smart_p2", "svc_smart_p3"], image: "/smart classrooms.png", imageAltKey: "svc_title_smart_systems" },
    { titleKey: "svc_title_consulting", descriptionKeys: ["svc_consult_p1", "svc_consult_p2"], image: "/images/services/consulting.jpg", imageAltKey: "svc_title_consulting" }
];

const ServiceItem = ({ service, index }: { service: typeof services[0], index: number }) => {
    const [isVisible, setIsVisible] = useState(false);
    const [isFlipped, setIsFlipped] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const { t } = useLanguage();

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

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) observer.unobserve(ref.current);
        };
    }, []);

    const delay = (index % 3) * 0.15;

    return (
        <>
            <style jsx>{`
                .interactive-card {
                    perspective: 1000px;
                    height: 550px; /* Fixed height for flip effect */
                }

                .card-inner {
                    position: relative;
                    width: 100%;
                    height: 100%;
                    border-radius: 24px;
                    transition: transform 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                    transform-style: preserve-3d;
                    cursor: pointer;
                    box-shadow: 0 20px 60px rgba(0,0,0,0.08);
                }

                .interactive-card.active .card-inner {
                    transform: rotateY(180deg);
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
                    margin-top: 24px;
                    margin-bottom: 16px;
                    font-size: 26px;
                    font-weight: 700;
                    color: #000;
                    text-transform: uppercase;
                }

                .card-front p {
                    color: #555;
                    font-size: 14px;
                    line-height: 1.5;
                    word-break: break-word;
                }

                .card-back {
                    transform: rotateY(180deg);
                    background: #fafafa;
                    align-items: flex-start;
                    text-align: left;
                    overflow-y: auto;
                }

                .card-image-wrapper {
                    width: 100%;
                    height: 280px;
                    border-radius: 16px;
                    overflow: hidden;
                    margin-bottom: 20px;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.05);
                }
                
                .card-image-wrapper img {
                    width: 100%;
                    height: 100%;
                    object-fit: cover;
                    transition: transform 0.5s ease;
                }
                
                .interactive-card:hover .card-image-wrapper img {
                    transform: scale(1.05);
                }

                .click-hint {
                    margin-top: 20px;
                    font-size: 12px;
                    font-weight: 600;
                    color: #888;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }
                
                .back-content {
                    width: 100%;
                }

                @media (max-width: 768px) {
                    .interactive-card {
                        height: 600px; /* Taller on mobile for text */
                    }
                    .card-front, .card-back {
                        padding: 24px;
                    }
                    .card-image-wrapper {
                        height: 200px;
                    }
                    .card-front h3 {
                        font-size: 20px;
                    }
                }
            `}</style>

            <div
                ref={ref}
                style={{ transitionDelay: `${delay}s` }}
                className={`
                    relative w-full min-w-0 max-w-full transition-all duration-[800ms] ease-out
                    ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-[40px]"}
                    interactive-card ${isFlipped ? 'active' : ''}
                `}
                onClick={() => setIsFlipped(!isFlipped)}
            >
                <div className="card-inner w-full">
                    {/* Front Face */}
                    <div className="card-front">
                        <div className="card-image-wrapper">
                            <img src={service.image} alt={t(service.imageAltKey)} />
                        </div>
                        <h3>{t(service.titleKey)}</h3>
                        <p>{t(service.descriptionKeys[0])}</p>
                        <div className="click-hint">{t("click_for_details")}</div>
                    </div>

                    {/* Back Face */}
                    <div className="card-back">
                        <div className="back-content">
                            <h3 className="text-[20px] font-bold mb-6 text-black border-b pb-4">{t(service.titleKey)}</h3>
                            <div className="space-y-4 text-[#444] text-[14px] leading-relaxed">
                                {service.descriptionKeys.map((key, i) => (
                                    <p key={i}>{t(key)}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};



const coreValues = [
    { titleKey: "cv_quality_title", descKey: "cv_quality_desc", icon: Star },
    { titleKey: "cv_innovation_title", descKey: "cv_innovation_desc", icon: Lightbulb },
    { titleKey: "cv_customer_title", descKey: "cv_customer_desc", icon: Users },
    { titleKey: "cv_integrity_title", descKey: "cv_integrity_desc", icon: Shield },
    { titleKey: "cv_teamwork_title", descKey: "cv_teamwork_desc", icon: Award }
];

export default function ServicesPage() {
    const [activeValue, setActiveValue] = useState<number | null>(null);
    const { t } = useLanguage();

    return (
        <div className="bg-[#ffffff] min-h-screen font-sans text-[#111111] flex flex-col">
            <Header />

            {/* Nav spacer - Increased */}
            <div className="h-[120px]"></div>

            <main className="max-w-[1000px] mx-auto px-[24px] md:px-[40px] pb-[60px]">
                {/* Page Header - Typography Update */}
                <div className="mb-[60px] animate-fade-in-up">
                    <h1 className="text-[48px] md:text-[64px] font-bold tracking-tight text-black uppercase mb-[16px]">{t("services_page_title")}</h1>
                    <p className="text-[18px] font-medium text-[#222] mb-[8px]">{t("services_page_sub")}</p>
                    <p className="text-[16px] text-[#555] max-w-[600px] leading-relaxed">{t("services_page_intro")}</p>
                </div>

                <section className="w-full py-24">
                    <div className="mx-auto w-full max-w-7xl px-6">
                        <div className="grid w-full grid-cols-2 gap-20 border-4 border-red-500">
                            {services.map((service, index) => (
                                <div key={index} className="w-full">
                                    <ServiceItem service={service} index={index} />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>

            <OurProcess />

            {/* Core Values Section - Mimicking Our Process */}
            <section className="core-values-section">
                <style jsx>{`
                    .core-values-section {
                        position: relative;
                        width: 100%;
                        padding: 100px 0;
                        color: #ffffff;
                        background: #000000;
                        overflow: hidden;
                        display: flex;
                        flex-direction: column;
                        justify-content: center;
                    }

                    .values-container {
                        max-width: 1200px;
                        margin: 0 auto;
                        padding: 0 24px;
                        text-align: center;
                        position: relative;
                        z-index: 1;
                    }

                    .values-title-wrapper {
                        margin-bottom: 80px;
                        position: relative;
                        display: inline-block;
                    }

                    .values-title {
                        font-size: 2.5rem;
                        line-height: 1.2;
                        font-weight: 700;
                        text-transform: uppercase;
                        letter-spacing: 0.05em;
                        margin: 0 0 20px 0;
                        color: #ffffff;
                    }

                    .values-divider {
                        width: 100%;
                        height: 1px;
                        background: rgba(255, 255, 255, 0.15);
                        position: relative;
                        margin: 0 auto;
                    }

                    .values-accent-dot {
                        width: 6px;
                        height: 6px;
                        background-color: #ff0000;
                        border-radius: 50%;
                        position: absolute;
                        left: 50%;
                        top: 50%;
                        transform: translate(-50%, -50%);
                        box-shadow: 0 0 10px rgba(255, 0, 0, 0.4);
                    }

                    .values-grid {
                        display: flex;
                        justify-content: space-between;
                        align-items: flex-start;
                        gap: 20px;
                        width: 100%;
                        flex-wrap: wrap; /* Ensure wrapping on smaller screens */
                    }

                    .value-step {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        justify-content: center;
                        position: relative;
                        padding: 20px;
                        transition: all 0.4s ease;
                        border-radius: 12px;
                        cursor: pointer;
                        flex: 1;
                        min-width: 200px;
                    }

                    .value-step:hover {
                        background-color: rgba(220, 20, 20, 0.9);
                        transform: scale(1.05);
                    }

                    .value-icon-circle {
                        width: 80px;
                        height: 80px;
                        border-radius: 50%;
                        background-color: #000000;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        margin-bottom: 24px;
                        transition: transform 0.4s ease, box-shadow 0.4s ease;
                        position: relative;
                        z-index: 3;
                        border: 1px solid #333; /* Adding subtle border for visibility against black bg if needed, or just relying on shadow/contrast */
                    }

                    .value-step:hover .value-icon-circle {
                        transform: translateY(-5px);
                        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
                    }

                    /* Active State Styling */
                    .value-step.active {
                        background-color: rgba(255, 255, 255, 0.05);
                        padding-bottom: 30px;
                    }
                    .value-step.active .value-step-label {
                        color: #ffffff;
                        font-weight: 800;
                    }
                    .value-step.active .value-icon-circle {
                        background-color: #ff0000;
                    }
                    .value-step.active .value-icon {
                        color: #ffffff;
                    }
                    
                    /* Detail Panel */
                    .value-detail {
                        max-height: 0;
                        overflow: hidden;
                        opacity: 0;
                        transition: all 0.4s ease;
                        font-size: 14px;
                        line-height: 1.6;
                        margin-top: 12px;
                        color: #dddddd;
                        text-align: center;
                        max-width: 250px;
                    }
                    .value-step.active .value-detail {
                        max-height: 200px;
                        opacity: 1;
                        margin-top: 20px;
                    }

                    .value-step-label {
                        font-size: 0.9rem;
                        font-weight: 700;
                        text-transform: uppercase;
                        letter-spacing: 0.05em;
                        color: rgba(255, 255, 255, 0.6);
                        transition: color 0.3s ease;
                        margin-top: 8px;
                    }

                    .value-step:hover .value-step-label {
                        color: #ffffff;
                    }
                    
                    .value-icon {
                        color: #ffffff;
                        width: 32px;
                        height: 32px;
                        transition: color 0.3s ease;
                    }

                    @media (max-width: 1024px) {
                        .values-grid {
                            justify-content: center;
                            gap: 40px;
                        }
                        .value-step {
                             flex: 0 0 calc(33.333% - 40px);
                        }
                    }
                    @media (max-width: 768px) {
                        .value-step {
                             flex: 0 0 calc(50% - 40px);
                        }
                        .values-title {
                            font-size: 2rem;
                        }
                    }
                    @media (max-width: 480px) {
                        .values-grid {
                            flex-direction: column;
                            align-items: center;
                        }
                        .value-step {
                            width: 100%;
                            max-width: 300px;
                            flex: 0 0 auto;
                        }
                    }
                `}</style>

                <div className="values-container">
                    <div className="values-title-wrapper">
                        <h2 className="values-title">{t("core_values_title")}</h2>
                        <div className="values-divider">
                            <div className="values-accent-dot"></div>
                        </div>
                    </div>

                    <div className="values-grid">
                        {coreValues.map((value, index) => {
                            const isActive = activeValue === index;
                            return (
                                <div
                                    key={index}
                                    className={`value-step ${isActive ? 'active' : ''}`}
                                    onClick={() => setActiveValue(isActive ? null : index)}
                                >
                                    <div className="value-icon-circle">
                                        <value.icon className="value-icon" strokeWidth={1.5} />
                                    </div>
                                    <span className="value-step-label">{t(value.titleKey)}</span>
                                    <div className="value-detail">
                                        {t(value.descKey)}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>
        </div >
    );
}
