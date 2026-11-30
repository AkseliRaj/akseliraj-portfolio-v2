// Shared by the server, the client and the proxy, so keep this file free of server-only imports.
export const locales = ["en", "fi"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

// Remembers the language the visitor picked with the navbar button.
export const LOCALE_COOKIE = "NEXT_LOCALE";

export const hasLocale = (value: string): value is Locale =>
    (locales as readonly string[]).includes(value);

// Swaps the language part of a path: ("/en/projects", "fi") -> "/fi/projects"
export function switchLocaleInPath(pathname: string, locale: Locale) {
    const segments = pathname.split("/");
    if (hasLocale(segments[1] ?? "")) {
        segments[1] = locale;
        return segments.join("/");
    }
    return `/${locale}${pathname === "/" ? "" : pathname}`;
}
