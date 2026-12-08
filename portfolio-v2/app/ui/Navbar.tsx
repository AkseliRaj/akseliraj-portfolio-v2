import NavbarMenu from "./NavbarMenu";
import NavbarLogo from "./NavbarLogo";
import LanguageButton from "./LanguageButton";
import ThemeButton from "./ThemeButton";
import MobileMenu from "./MobileMenu";
import StickyHeader from "./StickyHeader";
import { getDictionary, getLocale } from "../i18n/dictionaries";

import languageIcon from "../../public/svg/languageIcon.svg";
import nightIcon from "../../public/svg/moonIcon.svg";
import dayIcon from "../../public/svg/sunIcon.svg";
import Logo from "../../public/svg/catIcon.svg";


export default async function Navbar() {
    const locale = await getLocale();
    const { navbar: t, common } = await getDictionary();

    // Every link carries the current language, e.g. /fi/projects
    const links = [
        { link: `/${locale}`, linkText: t.about },
        { link: `/${locale}/projects`, linkText: t.projects },
        { link: `/${locale}/photography`, linkText: t.photography },
        { link: `/${locale}/contact`, linkText: common.contact },
    ];

    return (
        <StickyHeader>
            {/* relative: the mobile menu panel is positioned against the navbar. */}
            <nav className="relative flex items-center justify-between gap-2 mx-4 sm:mx-8 lg:justify-around lg:mx-0">
                {/* Hamburger (below lg) sits to the left of the logo. */}
                <div className="flex shrink-0 items-center gap-2">
                    <MobileMenu links={links} openLabel={t.openMenu} closeLabel={t.closeMenu} />
                    {/* No room for the logo on very narrow screens (under 375px). */}
                    <div className="max-[374px]:hidden">
                        <NavbarLogo
                        Logo={Logo}
                        altText=""
                        logoText="Akseli Rajahalme"
                        link={`/${locale}`}
                        />
                    </div>
                </div>

                {/* Desktop: the pill menu. */}
                <div className="hidden lg:block">
                    <NavbarMenu links={links} />
                </div>

                <div className="flex gap-2 sm:gap-3">
                    <LanguageButton buttonIcon={languageIcon}
                        altText=""
                        buttonText={t.switchLanguage}
                        targetLocale={locale === "fi" ? "en" : "fi"}
                    />
                    <ThemeButton darkIcon={nightIcon}
                        lightIcon={dayIcon}
                        altText=""
                        buttonText={t.nightMode}
                    />
                </div>
            </nav>
        </StickyHeader>
    )
}
