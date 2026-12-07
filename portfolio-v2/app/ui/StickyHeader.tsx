'use client'
import { useEffect, useRef, useState, type ReactNode } from "react";

// Ignore scroll movements smaller than this, so tiny jitters don't make the bar flicker.
const SCROLL_THRESHOLD = 8;

// Keeps the navbar stuck to the top of the screen.
// Below lg it slides up out of view while scrolling down, and back in when scrolling up.
export default function StickyHeader({ children }: { children: ReactNode }) {
    const headerRef = useRef<HTMLElement>(null);
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        let lastY = window.scrollY;

        function onScroll() {
            const header = headerRef.current;
            if (!header) return;

            const y = window.scrollY;
            const delta = y - lastY;
            if (Math.abs(delta) < SCROLL_THRESHOLD) return;
            lastY = y;

            // Stay visible near the top of the page and while the hamburger menu is open.
            const nearTop = y <= header.offsetHeight;
            const menuOpen = header.querySelector('[aria-expanded="true"]') !== null;
            setHidden(delta > 0 && !nearTop && !menuOpen);
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            ref={headerRef}
            // Tabbing into the navbar brings it back, so keyboard users never focus something off-screen.
            onFocusCapture={() => setHidden(false)}
            // Named so page transitions leave the navbar in place and above the sliding page (see globals.css).
            style={{ viewTransitionName: "site-header" }}
            className={`sticky top-0 z-40 py-5 lg:py-7 transition-transform duration-300 ease-out motion-reduce:transition-none ${
                hidden ? "max-lg:-translate-y-full" : ""
            }`}
        >
            {children}
        </header>
    );
}
