'use client';

import { usePathname } from 'next/navigation';
import { SwitchTransition, CSSTransition } from 'react-transition-group';
import { ReactNode, useRef } from 'react';
import '@/app/animations.css';

interface PageTransitionProps {
    children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
    const pathname = usePathname();
    const nodeRef = useRef(null);

    return (
        <SwitchTransition mode="out-in">
            <CSSTransition
                key={pathname}
                nodeRef={nodeRef}
                timeout={350}
                classNames="page-transition"
                unmountOnExit
                appear={false}
            >
                <div ref={nodeRef} className="w-full">
                    {children}
                </div>
            </CSSTransition>
        </SwitchTransition>
    );
}
