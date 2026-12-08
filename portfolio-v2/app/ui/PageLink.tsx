'use client'
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { scrollToTopSmoothly } from "./ScrollToTop";

type PageLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

// A Link for moving between pages. When the visitor is scrolled down, it first scrolls smoothly
// to the top and only then navigates, so the page transition plays at the top of the page.
export default function PageLink({ href, onClick, ...props }: PageLinkProps) {
    const router = useRouter();
    const pathname = usePathname();

    async function handleClick(event: MouseEvent<HTMLAnchorElement>) {
        onClick?.(event);
        if (event.defaultPrevented) return;

        // Leave new-tab and other modified clicks to the browser, and do nothing special
        // when already at the top or already on this page.
        const modifiedClick = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
        if (modifiedClick || window.scrollY === 0 || href === pathname) return;

        event.preventDefault(); // stops Link from navigating right away
        // Start loading the next page while we scroll, so it's ready to slide in once we're at the top.
        router.prefetch(href);
        await scrollToTopSmoothly();
        router.push(href, { scroll: false });
    }

    return <Link {...props} href={href} onClick={handleClick} />;
}
