'use client'
import { usePathname } from "next/navigation"
import { useEffect } from "react";

// These live outside the component on purpose: switching language rebuilds the whole [lang] layout,
// ScrollToTop included, and anything kept inside the component would start over.
let cameFromBackOrForward = false;
let savedScrollY: number | null = null;
let lastPathname: string | null = null;
const positionWhenLeft = new Map<string, number>();

type NavigationApi = {
    addEventListener(type: "navigate", listener: (event: { navigationType: string }) => void): void;
};

if (typeof window !== "undefined") {
    const navigation = (window as Window & { navigation?: NavigationApi }).navigation;
    if (navigation) {
        navigation.addEventListener("navigate", (event) => {
            if (event.navigationType === "traverse") cameFromBackOrForward = true;
            if (event.navigationType === "push") cameFromBackOrForward = false;
        });
    } else {
        // Older browsers: "popstate" means back/forward. capture: true makes this run before Next.js's own handler.
        window.addEventListener("popstate", () => { cameFromBackOrForward = true; }, { capture: true });
    }
}

export function keepScrollPosition() {
    savedScrollY = window.scrollY;
}

export default function ScrollToTop() {
    const pathname = usePathname();

    useEffect(() => {
        if (pathname === lastPathname) return;
        const isFirstLoad = lastPathname === null;
        lastPathname = pathname;
        // On the first load (or a refresh) the browser decides the scroll position itself.
        if (isFirstLoad) return;

        if (cameFromBackOrForward) {
            cameFromBackOrForward = false;
            const previousY = positionWhenLeft.get(pathname);
            if (previousY === undefined) return; // the browser's own restore is right
            const restore = () => window.scrollTo({ top: previousY, behavior: "instant" });
            restore();
            // The browser also restores this history entry's own position (0, because PageLink scrolled up
            // before leaving). In some browsers that happens with "popstate", after this effect, so restore again then.
            window.addEventListener("popstate", restore, { once: true });
            setTimeout(() => window.removeEventListener("popstate", restore), 500);
            return;
        }
        if (savedScrollY !== null) {
            window.scrollTo({ top: savedScrollY, behavior: "instant" });
            savedScrollY = null;
            return;
        }
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [pathname]);

    return null;
}

// How long the scroll to the top takes: longer for longer distances, within these bounds (milliseconds).
const SCROLL_MIN_MS = 250;
const SCROLL_MAX_MS = 450;

// Smoothly scrolls to the top and resolves once the scroll has finished.
// PageLink waits for this before navigating, so the page transition starts at the top of the page.
export function scrollToTopSmoothly(): Promise<void> {
    return new Promise((resolve) => {
        if (window.scrollY === 0) return resolve();
        positionWhenLeft.set(window.location.pathname, window.scrollY);

        // Visitors who asked for less motion get an instant jump instead.
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            window.scrollTo({ top: 0, behavior: "instant" });
            return resolve();
        }

        // We animate the scroll ourselves instead of using behavior: "smooth": the browser's smooth scroll
        // has a speed we can't set (and differs between browsers), and it's hard to tell exactly when it ends.
        // Here we know both, so the transition starts the moment the page reaches the top.
        const startY = window.scrollY;
        const duration = Math.min(SCROLL_MAX_MS, Math.max(SCROLL_MIN_MS, startY * 0.15));
        const startTime = performance.now();
        let expectedY = startY;
        let finished = false;

        function done() {
            if (finished) return;
            finished = true;
            clearTimeout(safety);
            resolve();
        }
        function step(now: number) {
            if (finished) return;
            // The visitor scrolled themselves (wheel, touch) mid-animation: stop fighting them and go on.
            if (Math.abs(window.scrollY - expectedY) > 2) return done();

            const progress = Math.min(1, (now - startTime) / duration);
            // Ease in and out: starts gently, moves fast in the middle, settles at the top.
            const eased = progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
            expectedY = Math.round(startY * (1 - eased));
            window.scrollTo({ top: expectedY, behavior: "instant" });

            if (progress < 1) requestAnimationFrame(step);
            else done();
        }
        // Last resort so a click can never get stuck, e.g. in a background tab where frames don't run.
        const safety = setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "instant" });
            done();
        }, duration + 500);
        requestAnimationFrame(step);
    });
}