import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";

// Each language is its own chunk, and this only runs on the server,
// so visitors never download translations they don't need.
const dictionaries = {
    en: () => import("./dictionaries/en").then((module) => module.default),
    fi: () => import("./dictionaries/fi").then((module) => module.default),
} satisfies Record<Locale, unknown>;

// Reads the language from the URL (/en/... or /fi/...), so callers don't need to pass it in.
export async function getLocale(): Promise<Locale> {
    const locale = await lang();
    if (!hasLocale(locale)) notFound();
    return locale;
}

export async function getDictionary() {
    return dictionaries[await getLocale()]();
}
