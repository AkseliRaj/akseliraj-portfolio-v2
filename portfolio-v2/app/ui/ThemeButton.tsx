'use client'
import Image, { StaticImageData } from "next/image";
import { useLayoutEffect, useSyncExternalStore } from "react";
import { navbarButtonClass, navbarLabelClass } from "./NavbarButton";

export const THEME_STORAGE_KEY = "theme";

// Runs in <head> before the page is painted, so a saved dark theme never flashes white first.
// With nothing saved yet, it follows the visitor's system setting.
const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

type Theme = "light" | "dark";

// Put this in <head>. The script only runs when the HTML first loads; on the client it is rendered
// as text/plain so React doesn't warn about a <script> it can't run.
export function ThemeScript() {
    return (
        <script
            type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: themeScript }}
        />
    );
}

function readTheme(): Theme {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

// Tells React when data-theme on <html> changes.
function subscribeToTheme(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
}

type ThemeButtonProps = {
    buttonText: string;
    altText: string;
    darkIcon: StaticImageData;   // shown while the page is light: "switch to dark"
    lightIcon: StaticImageData;  // shown while the page is dark: "switch to light"
};

export default function ThemeButton({ buttonText, altText, darkIcon, lightIcon }: ThemeButtonProps) {
    // Reads the theme straight from <html>, so it always matches what is on screen.
    // On the server there is no <html> to read, so aria-pressed is left out until the page loads.
    const theme = useSyncExternalStore(subscribeToTheme, readTheme, () => null);

    useLayoutEffect(() => {
        // The head script already set data-theme. In development React clears it once on remount,
        // so put it back from the same sources the script used.
        const saved = localStorage.getItem(THEME_STORAGE_KEY);
        const current: Theme =
            saved === "light" || saved === "dark"
                ? saved
                : matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", current);
    }, []);

    function toggle() {
        const next: Theme = theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        try {
            localStorage.setItem(THEME_STORAGE_KEY, next);
        } catch {
            // Private mode can block storage; the switch still works for this visit.
        }
    }

    return (
        <button
            type="button"
            onClick={toggle}
            aria-pressed={theme === null ? undefined : theme === "dark"}
            className={navbarButtonClass}
        >
            {/* Both icons are in the HTML and CSS shows the right one, so the icon is correct
                even before React has loaded. */}
            <Image className="size-4 dark:hidden" src={darkIcon} alt={altText} />
            <Image className="size-4 hidden dark:block dark:invert" src={lightIcon} alt={altText} />
            <span className={navbarLabelClass}>{buttonText}</span>
        </button>
    );
}
