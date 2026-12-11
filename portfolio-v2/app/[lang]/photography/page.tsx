import SocialLink from "@/app/ui/SocialLink";
import CategoryPill from "@/app/ui/CategoryPill";
import PhotoGrid from "@/app/ui/PhotoGrid";
import { getDictionary } from "@/app/i18n/dictionaries";
import InstagramIcon from "@/public/svg/InstagramIcon.svg";

export default async function Photography() {
    const { common, photography: t } = await getDictionary();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-15">
            <div className="flex flex-col items-start gap-4 sm:gap-6">
                <h1 className="text-3xl sm:text-4xl">{common.photography}</h1>
                <p className="max-w-md">
                    {t.intro}
                    <br />
                    {t.about}
                </p>
                <SocialLink
                    icon={InstagramIcon}
                    linkText="Instagram"
                    link="https://www.instagram.com/askeli.png"
                />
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
                <PhotoGrid />
            </div>
        </div>
    )
}
