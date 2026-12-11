'use client'
import { useEffect, useId, useRef, useState } from "react";
import PageLink from "./PageLink";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getActiveLink } from "./activeLink";

import menuIcon from "../../public/svg/menu.svg";
import closeIcon from "../../public/svg/xmark.svg";

type MenuLink = { link: string; linkText: string };

type MobileMenuProps = {
    links: MenuLink[];
    openLabel: string;
    closeLabel: string;
};

// Hamburger button + dropdown panel. Only shown below lg; the desktop menu takes over from there.
export default function MobileMenu({ links, openLabel, closeLabel }: MobileMenuProps) {
    const pathname = usePathname();

    // Remembers which page the menu was opened on. After any navigation (a link, the language
    // switch, the back button) the pathname no longer matches, so the menu closes by itself.
    const [openOn, setOpenOn] = useState<string | null>(null);
    const isOpen = openOn === pathname;

    // The link for this page or the section it belongs to (a photo page highlights Photography).
    const activeLink = getActiveLink(pathname, links.map(({ link }) => link));

    const rootRef = useRef<HTMLDivElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const panelId = useId();

    // While open: Escape or a tap outside the menu closes it.
    useEffect(() => {
        if (!isOpen) return;

        function onKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setOpenOn(null);
                buttonRef.current?.focus();
            }
        }
        function onPointerDown(event: PointerEvent) {
            if (!rootRef.current?.contains(event.target as Node)) setOpenOn(null);
        }

        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("pointerdown", onPointerDown);
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("pointerdown", onPointerDown);
        };
    }, [isOpen]);

    return (
        <div ref={rootRef} className="lg:hidden">
            <button
                ref={buttonRef}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-label={isOpen ? closeLabel : openLabel}
                onClick={() => setOpenOn(isOpen ? null : pathname)}
                className="flex size-10.5 items-center justify-center border bg-surface border-outline rounded-full drop-shadow-lg transition hover:bg-hover-background active:scale-97"
            >
                <Image className="size-5 dark:invert" src={isOpen ? closeIcon : menuIcon} alt="" />
            </button>

            {/* Positioned against the <nav> (which is relative): lines up with its left edge, half the screen wide
                (on very narrow phones, under 375px, the full navbar width).
                invisible takes the closed panel out of the tab order and away from screen readers. */}
            <div
                id={panelId}
                className={`absolute left-0 w-[50vw] max-[374px]:w-full top-full z-50 mt-3 rounded-3xl border border-outline bg-background p-2 drop-shadow-lg transition-all duration-200 ease-out ${
                    isOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"
                }`}
            >
                <ul className="flex flex-col">
                    {links.map(({ link, linkText }) => (
                        <li key={link}>
                            <PageLink
                                href={link}
                                aria-current={activeLink === link ? "page" : undefined}
                                // Tapping the page you're already on doesn't navigate, so close it here too.
                                onClick={() => setOpenOn(null)}
                                className={`block rounded-full px-4 py-3 transition hover:bg-navbar-pill-background ${
                                    activeLink === link ? "bg-navbar-pill-background" : ""
                                }`}
                            >
                                {linkText}
                            </PageLink>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
