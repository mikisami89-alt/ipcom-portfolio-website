'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion';
import { useRouter } from 'next/navigation';

const testimonials = [
    {
        logo: "/testimonials/aau.png",
        title: "Addis Abeba University",
        text: "Addis Ababa University has partnered with IPCOM to Establish an Open Computer Lab Facility for Medical and Health Science College. The computer center Comprises 350 Thinclient system delivered using VMware Virtual desktop Infrastructure. The University is impressed with project management efficiency and quality of implementation IPCOM has demonstrated."
    },
    {
        logo: "/testimonials/zemen.png",
        title: "Zemen Bank",
        text: "IPCOM has partnered with our bank in different project for Data Center Upgrade, Server & Storage, Surveillance Camera and Building Automation Services. We are very happy with Implementation and Support services we are receiving."
    },
    {
        logo: "/testimonials/gonder.png",
        title: "Gonder University",
        text: "In a project titled Turnkey Delivery of IP Surveillance Security Camera System for University of Gondar, IPCOM Technologies Trading has been contracted to deliver complete solution. We have received best quality professional services and solution. We are glad to have partnered with IPCOM."
    }
];

function CTAButton() {
    const btnRef = useRef<HTMLButtonElement>(null);
    const [isHovered, setIsHovered] = useState(false);
    const router = useRouter();

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springConfig = { damping: 15, stiffness: 150, mass: 0.1 };
    const smoothX = useSpring(x, springConfig);
    const smoothY = useSpring(y, springConfig);

    const textX = useTransform(smoothX, (v) => v * 0.4);
    const textY = useTransform(smoothY, (v) => v * 0.4);

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
        if (!btnRef.current) return;
        const rect = btnRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const shiftX = (e.clientX - centerX) * 0.4;
        const shiftY = (e.clientY - centerY) * 0.4;

        x.set(shiftX);
        y.set(shiftY);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        x.set(0);
        y.set(0);
    };

    return (
        <motion.button
            ref={btnRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleMouseLeave}
            style={{ x: smoothX, y: smoothY }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push('/contact')}
            className="relative px-12 py-5 bg-black border border-gray-800 rounded-full overflow-hidden group transition-all duration-500 shadow-xl hover:shadow-2xl"
        >
            <motion.div
                className="absolute inset-0 bg-gray-800 blur-md"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: isHovered ? 2 : 0, opacity: isHovered ? 0.5 : 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                style={{ borderRadius: "50%" }}
            />
            <motion.span
                style={{ x: textX, y: textY, display: 'inline-block' }}
                className="relative z-10 font-bold text-white tracking-widest uppercase text-base"
            >
                Contact Us
            </motion.span>
        </motion.button>
    );
}

function TestimonialCard({
    testimonial,
    index,
    scrollYProgress
}: {
    testimonial: any,
    index: number,
    scrollYProgress: any
}) {
    const cardRef = useRef<HTMLDivElement>(null);

    // Magnetic coordinates for 3D tilt
    const mx = useMotionValue(0);
    const my = useMotionValue(0);

    const springConfig = { damping: 20, stiffness: 100, mass: 0.5 };
    const smoothX = useSpring(mx, springConfig);
    const smoothY = useSpring(my, springConfig);

    const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
    const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);

    const [isHovered, setIsHovered] = useState(false);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        // Normalize coordinates from -0.5 to 0.5
        const xPct = (mouseX / width) - 0.5;
        const yPct = (mouseY / height) - 0.5;

        mx.set(xPct);
        my.set(yPct);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        mx.set(0);
        my.set(0);
    };

    // Extremely subtle parallax scroll offset to prevent grid overlapping
    const offsetMultiplier = index === 1 ? -5 : 5;
    const yScrollOffset = useTransform(scrollYProgress, [0, 1], [offsetMultiplier, -offsetMultiplier]);

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
            className="relative w-full h-full"
            style={{ y: yScrollOffset, perspective: "1500px" }}
        >
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d"
                }}
                animate={{
                    y: isHovered ? 0 : [0, -8, 0],
                    boxShadow: isHovered
                        ? "0 25px 50px rgba(0,0,0,0.1), 0 0 30px rgba(0,0,0,0.05)"
                        : "0 10px 30px rgba(0,0,0,0.05)"
                }}
                transition={{
                    y: {
                        duration: 5,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: index * 0.5
                    },
                    boxShadow: { duration: 0.4, ease: "easeOut" }
                }}
                className="w-full h-full p-5 rounded-2xl bg-white border border-gray-100 flex flex-col items-center text-center space-y-3"
            >
                <div style={{ transform: "translateZ(30px)" }} className="flex items-center justify-center">
                    <img
                        src={testimonial.logo}
                        className="h-8 w-auto object-contain drop-shadow-sm"
                    />
                </div>

                <div style={{ transform: "translateZ(20px)" }} className="w-full">
                    <h3 className="text-base font-semibold text-black">{testimonial.title}</h3>
                </div>

                <div style={{ transform: "translateZ(10px)" }} className="w-full flex-grow">
                    <p className="text-xs leading-relaxed text-gray-600">
                        "{testimonial.text}"
                    </p>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function Testimonials3D() {
    const sectionRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start end", "end start"]
    });

    return (
        <section
            ref={sectionRef}
            className="w-full py-24 bg-gray-50 overflow-hidden"
        >
            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-center mb-16"
                >
                    <h2 className="text-sm font-semibold tracking-widest text-gray-500 uppercase mb-4">
                        WHAT OUR CUSTOMERS SAY
                    </h2>
                    <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-black tracking-tight leading-tight max-w-4xl mx-auto">
                        "Our Customers are satisfied with the implementations and support we give."
                    </h3>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch relative">
                    {testimonials.map((t, i) => (
                        <TestimonialCard
                            key={t.title}
                            testimonial={t}
                            index={i}
                            scrollYProgress={scrollYProgress}
                        />
                    ))}
                </div>

                {/* CTA Module */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                    className="mt-24 w-full flex flex-col items-center justify-center text-center stretch"
                >
                    <h4 className="text-3xl md:text-4xl font-bold text-black mb-4 uppercase tracking-wide">
                        Get in Touch
                    </h4>
                    <p className="text-gray-500 mb-10 text-lg md:text-xl uppercase tracking-widest">
                        GO AHEAD! Feel Free To Contact Us…
                    </p>

                    <CTAButton />
                </motion.div>
            </div>
        </section>
    );
}
