'use client';

import { useEffect } from 'react';

export default function ExtensionGuard() {
    useEffect(() => {
        // 1. Global Error Handler (Capture Phase)
        const handleError = (event: ErrorEvent) => {
            if (
                event.message?.includes('Talisman') ||
                event.filename?.includes('chrome-extension')
            ) {
                event.stopImmediatePropagation();
                event.preventDefault();
            }
        };

        // 2. Promise Rejection Handler (Capture Phase)
        const handleRejection = (event: PromiseRejectionEvent) => {
            if (
                event.reason?.message?.includes('Talisman') ||
                event.reason?.stack?.includes('chrome-extension')
            ) {
                event.stopImmediatePropagation();
                event.preventDefault();
            }
        };

        window.addEventListener('error', handleError, true);
        window.addEventListener('unhandledrejection', handleRejection, true);

        // 3. Monkey patch console.error to prevent Next.js overlay from showing it
        const originalConsoleError = console.error;
        console.error = (...args) => {
            const msg = args.map(a => String(a)).join(' ');
            if (msg.includes('Talisman') || msg.includes('chrome-extension')) {
                return;
            }
            originalConsoleError.apply(console, args);
        };

        return () => {
            window.removeEventListener('error', handleError, true);
            window.removeEventListener('unhandledrejection', handleRejection, true);
            console.error = originalConsoleError;
        };
    }, []);

    return null;
}
