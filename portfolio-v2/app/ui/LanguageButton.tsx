'use client'
import Link from "next/link";
import Image, { StaticImageData } from "next/image";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, switchLocaleInPath, type Locale } from "../i18n/config";
import { navbarButtonClass, navbarLabelClass } from "./NavbarButton";
import { keepScrollPosition } from "./ScrollToTop";

type LanguageButtonProps = {
    buttonText: string;
    altText: string;
    buttonIcon: StaticImageData;
    targetLocale: Locale;
};

// Looks like the other navbar buttons, but is a link to the same page in the other language.
export default function LanguageButton({ buttonText, altText, buttonIcon, targetLocale }: LanguageButtonProps) {
    const pathname = usePathname();

    function rememberChoice() {
        // Stay at the same spot on the page in the other language.
        keepScrollPosition();
        // The proxy reads this cookie, so the next visit to "/" opens in the picked language.
        document.cookie = `${LOCALE_COOKIE}=${targetLocale}; path=/; max-age=31536000; samesite=lax`;
    }

    return (
        <Link
            href={switchLocaleInPath(pathname, targetLocale)}
            hrefLang={targetLocale}
            onClick={rememberChoice}
            className={navbarButtonClass}
        >
            <Image className="size-4 dark:invert" src={buttonIcon} alt={altText} />
            <span className={navbarLabelClass}>{buttonText}</span>
        </Link>
    )
}
