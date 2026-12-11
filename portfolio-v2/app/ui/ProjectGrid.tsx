import Image from "next/image";
import PageLink from "./PageLink";
import { getLocale } from "../i18n/dictionaries";
import missingImage from "@/public/svg/missingImage.svg";
import missingImageDark from "@/public/svg/missingImageDark.svg";

// Temporary: placeholder tiles until the real project images are ready.
const placeholderCount = 5;

export default async function ProjectGrid() {
    const locale = await getLocale();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Array.from({ length: placeholderCount }, (_, i) => (
                <PageLink
                    key={i}
                    // Temporary: every tile opens the same project page.
                    href={`/${locale}/project`}
                    // Same hover/press scaling as the photography grid.
                    className="flex items-center justify-center aspect-4/3 rounded-2xl bg-image-placeholder transition-transform duration-200 ease-out motion-safe:hover:scale-[1.015] motion-safe:active:scale-[0.985]"
                >
                    {/* Both are rendered; the theme decides which one shows. */}
                    <Image className="w-1/4 h-auto dark:hidden" src={missingImage} alt="" />
                    <Image className="w-1/4 h-auto hidden dark:block" src={missingImageDark} alt="" />
                </PageLink>
            ))}
        </div>
    );
}
