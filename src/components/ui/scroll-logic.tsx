"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function ScrollLogic() {
    const [isVisible, setIsVisible] = useState(false);
    const pathname = usePathname();
    const { t } = useLanguage();

    useEffect(() => {
        // 1. Reset scroll on route change
        const scrollContainer = document.querySelector('.scroll-container');
        if (scrollContainer) {
            scrollContainer.scrollTop = 0;
            scrollContainer.scrollTo({ top: 0, behavior: "instant" }); // Instant for page changes
        }
    }, [pathname]);

    useEffect(() => {
        const scrollContainer = document.querySelector('.scroll-container');
        if (!scrollContainer) return;

        // 2. Show/Hide Button based on scroll
        const toggleVisibility = () => {
            if (scrollContainer.scrollTop > 300) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        scrollContainer.addEventListener("scroll", toggleVisibility);
        toggleVisibility(); // Initial check

        return () => scrollContainer.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        const scrollContainer = document.querySelector('.scroll-container');
        if (scrollContainer) {
            scrollContainer.scrollTo({
                top: 0,
                behavior: "smooth",
            });
        }
    };

    if (!isVisible) {
        return null;
    }

    return (
        <>
            <style jsx>{`
        .scroll-button {
          position: fixed;
          right: 30px;
          bottom: 30px;
          z-index: 9999;
          width: 50px;
          height: 50px;
          background-color: #ff0000;
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
          transition: transform 0.3s ease, background-color 0.3s ease;
          border: none;
          outline: none;
        }

        .scroll-button:hover {
          background-color: #cc0000;
          transform: scale(1.1);
        }

        .scroll-button:active {
          transform: scale(0.95);
        }
      `}</style>
            <button
                className="scroll-button"
                onClick={scrollToTop}
                aria-label={t('aria_scroll_top')}
            >
                <ChevronUp size={24} strokeWidth={2.5} />
            </button>
        </>
    );
}
