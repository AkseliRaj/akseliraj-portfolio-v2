import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, hasLocale, LOCALE_COOKIE, locales, type Locale } from "./app/i18n/config";

// Picks a language for visitors who open a URL without one (e.g. "/" or "/projects").
// Order: the language they picked earlier with the navbar button, then their browser language, then English.
function getPreferredLocale(request: NextRequest): Locale {
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    if (saved && hasLocale(saved)) return saved;

    // Accept-Language looks like "fi-FI,fi;q=0.9,en;q=0.8"
    const header = request.headers.get("accept-language") ?? "";
    const preferred = header
        .split(",")
        .map((part) => {
            const [tag, q] = part.trim().split(";q=");
            return { language: tag.split("-")[0].toLowerCase(), quality: q ? Number(q) : 1 };
        })
        .sort((a, b) => b.quality - a.quality)
        .find(({ language }) => hasLocale(language));

    return (preferred?.language as Locale | undefined) ?? defaultLocale;
}

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const hasLocalePrefix = locales.some(
        (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
    );
    if (hasLocalePrefix) return;

    request.nextUrl.pathname = `/${getPreferredLocale(request)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(request.nextUrl);
}

export const config = {
    // Skip Next.js internals and any file with an extension (images, icons, svgs in /public...).
    matcher: ["/((?!_next|.*\\..*).*)"],
};
