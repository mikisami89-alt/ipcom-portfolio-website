"use client";

import React, { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Handshake, PencilRuler, Settings, GraduationCap, Headset } from "lucide-react";
import styles from "./our-process.module.css";
import { useLanguage } from "@/context/LanguageContext";

const steps = [
    { icon: Handshake, labelKey: "step_meet", id: 1, detailKey: "step_meet_detail" },
    { icon: PencilRuler, labelKey: "step_design", id: 2, detailKey: "step_design_detail" },
    { icon: Settings, labelKey: "step_implement", id: 3, detailKey: "step_implement_detail" },
    { icon: GraduationCap, labelKey: "step_train", id: 4, detailKey: "step_train_detail" },
    { icon: Headset, labelKey: "step_support", id: 5, detailKey: "step_support_detail" },
];

export default function OurProcess() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.2 });
    const [activeStep, setActiveStep] = useState<number | null>(null);
    const { t } = useLanguage();

    return (
        <section className={styles["process-section"]} ref={ref}>
            <div className={styles["process-container"]}>
                {/* Title Section */}
                <div
                    className={styles["process-title-wrapper"]}
                    style={{
                        opacity: isInView ? 1 : 0,
                        transform: isInView ? "translateY(0)" : "translateY(20px)",
                        transition: "opacity 0.6s ease-out, transform 0.6s ease-out"
                    }}
                >
                    <h2 className={styles["process-title"]}>{t("process_title")}</h2>
                    <div className={styles["process-divider"]}>
                        <div className={styles["process-accent-dot"]}></div>
                    </div>
                </div>

                {/* Steps Grid */}
                <div className={styles["process-steps"]}>
                    {steps.map((step, index) => {
                        const delay = index * 0.15 + 0.2;
                        const isActive = activeStep === step.id;

                        return (
                            <div
                                key={step.id}
                                className={`${styles["process-step"]} ${isActive ? styles.active : ""}`}
                                onClick={() => setActiveStep(isActive ? null : step.id)}
                                style={{
                                    opacity: isInView ? 1 : 0,
                                    transform: isInView ? "translateY(0)" : "translateY(40px)",
                                    transition: `opacity 0.6s ease-out ${delay}s, transform 0.6s ease-out ${delay}s`
                                }}
                            >
                                <div className={styles["process-icon-circle"]}>
                                    <step.icon
                                        className={styles["process-icon"]}
                                        strokeWidth={1.5}
                                    />
                                </div>
                                <span className={styles["process-step-label"]}>{t(step.labelKey)}</span>
                                <div className={styles["process-detail"]}>{t(step.detailKey)}</div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
