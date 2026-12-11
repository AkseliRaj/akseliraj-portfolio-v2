// Pages that belong to a navbar section but live under a different URL.
// e.g. a single photo (/en/photo/...) is part of Photography (/en/photography).
const sectionAliases: Record<string, string> = {
    photo: "photography",
};

// Finds which navbar link should be highlighted for the current page.
// Exact match first; otherwise the section the page sits under (/en/projects/x -> /en/projects).
// Returns null when the page isn't part of any section (e.g. a 404).
export function getActiveLink(pathname: string, links: string[]): string | null {
    if (links.includes(pathname)) return pathname;

    const [, lang, section] = pathname.split("/");
    const sectionPath = `/${lang}/${sectionAliases[section] ?? section}`;
    if (links.includes(sectionPath)) return sectionPath;

    return null;
}
