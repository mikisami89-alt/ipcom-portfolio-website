'use client';

import { ReactNode } from 'react';

export default function SmoothScroll({ children }: { children: ReactNode }) {
    // Lenis removed to restore natural browser scrolling and eliminate delayed animation/double scroll feel.
    return <>{children}</>;
}
