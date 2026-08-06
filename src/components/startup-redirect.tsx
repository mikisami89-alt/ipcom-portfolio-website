"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function StartupRedirect() {
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        // Only redirect if we are NOT on the homepage
        if (pathname !== "/") {
            router.replace("/");
        }
        // Dependency array is empty so this runs ONLY on mount (refresh/initial load).
        // It does NOT run on subsequent client-side navigation because this component
        // will be placed in the Root Layout, which persists across routes.
    }, []);

    return null;
}
