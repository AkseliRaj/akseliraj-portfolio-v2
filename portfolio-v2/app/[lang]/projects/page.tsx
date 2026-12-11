import Image from "next/image";
import PageLink from "@/app/ui/PageLink";
import CategoryPill from "@/app/ui/CategoryPill";
import ProjectGrid from "@/app/ui/ProjectGrid";
import { navbarButtonClass } from "@/app/ui/NavbarButton";
import ArrowIcon from "@/public/svg/arrow.svg";
import { getDictionary, getLocale } from "@/app/i18n/dictionaries";


export default async function Projects() {
    const locale = await getLocale();
    const { common, projects: t } = await getDictionary();
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-15">
            <div className="flex flex-col items-start gap-4 sm:gap-6">
                <h1 className="text-3xl sm:text-4xl">{common.projects}</h1>
                <p className="max-w-sm">
                    {t.intro}
                </p>
                <PageLink href={`/${locale}/contact`} className={navbarButtonClass}>
                    {t.contactMe}
                    <Image className="size-4 dark:invert" src={ArrowIcon} alt="" />
                </PageLink>
            </div>
            <div className="flex flex-col items-start gap-4 sm:gap-6">
                <h2 className="text-3xl sm:text-4xl">{common.categories}</h2>
                <div className="flex flex-wrap gap-2 max-w-sm">
                    {t.categoryList.map((category) => (
                        <CategoryPill key={category.id} label={category.label} />
                    ))}
                </div>
            </div>
            {/* Spans both columns so the pictures use the full page width. */}
            <div className="md:col-span-2">
                <ProjectGrid />
            </div>
        </div>
    )
}
