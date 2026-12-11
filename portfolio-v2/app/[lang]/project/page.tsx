import PhotoNavButton from "@/app/ui/PhotoNavButton";
import { getDictionary, getLocale } from "@/app/i18n/dictionaries";

import BackArrow from "@/public/svg/backArrow.svg";
import LeftArrow from "@/public/svg/leftArrow.svg";
import RightArrow from "@/public/svg/rightArrow.svg";

// Temporary: placeholder until the project pages have real content.
export default async function Project() {
    const locale = await getLocale();
    const { common, project: t } = await getDictionary();

    // Temporary: there is only one project page, so previous and next lead back to it.
    const projectLink = `/${locale}/project`;

    return (
        <div className="flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-[calc(var(--page-pad)*0.75)]">
                <PhotoNavButton icon={BackArrow} label={t.backToGallery} link={`/${locale}/projects`} keepLabelOnPhones />
                <div className="flex flex-wrap gap-4">
                    <PhotoNavButton icon={LeftArrow} label={t.previousProject} link={projectLink} labelFromMd />
                    <PhotoNavButton icon={RightArrow} label={t.nextProject} link={projectLink} iconAfter labelFromMd />
                </div>
            </div>
            <h1 className="text-3xl sm:text-4xl">{common.projects}</h1>
        </div>
    )
}
