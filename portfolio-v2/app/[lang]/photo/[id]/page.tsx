import PhotoNavButton from "@/app/ui/PhotoNavButton";
import { getDictionary, getLocale } from "@/app/i18n/dictionaries";
import Image from "next/image";

import BackArrow from "@/public/svg/backArrow.svg";
import LeftArrow from "@/public/svg/leftArrow.svg";
import RightArrow from "@/public/svg/rightArrow.svg";

import horizontal from "@/public/png/samplePictures/Rectangle 6.png";
import vertical from "@/public/png/samplePictures/Rectangle 2.png";

// Temporary: /photo/horizontal and /photo/vertical, each linking to the other.
export const instant = false;

export async function generateStaticParams() {
    return [{ id: "horizontal" }, { id: "vertical" }];
}

export default async function Photo({ params }: PageProps<"/[lang]/photo/[id]">) {
    const { id } = await params;
    const locale = await getLocale();
    const { photo: t } = await getDictionary();

    const photo = id === "vertical" ? vertical : horizontal;
    const other = id === "vertical" ? "horizontal" : "vertical";

    return (
        <div className="flex flex-col">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-[calc(var(--page-pad)*0.75)]">
                <PhotoNavButton icon={BackArrow} label={t.backToGallery} link={`/${locale}/photography`} keepLabelOnPhones />
                <div className="flex flex-wrap gap-4">
                    <PhotoNavButton icon={LeftArrow} label={t.previousImage} link={`/${locale}/photo/${other}`} />
                    <PhotoNavButton icon={RightArrow} label={t.nextImage} link={`/${locale}/photo/${other}`} iconAfter />
                </div>
            </div>
            <div className="flex flex-row gap-10">
                <div className="basis-2/3 min-w-0">
                    <Image
                        src={photo}
                        alt="Sample photo"
                        placeholder="blur"
                        fetchPriority="high"
                        loading="eager"
                        sizes="66vw"
                        style={{ maxWidth: `calc(80svh * ${photo.width / photo.height})` }}
                        className="block w-full h-auto mx-auto rounded-2xl"
                    />
                </div>
                <div className="basis-1/3 flex flex-col gap-5 sm:gap-7">
                    <h1 className="text-3xl sm:text-4xl">5298.jpg</h1>
                    <p className="font-bold">13.6.2026 - Riga, Latvia</p>
                </div>
            </div>
        </div>
    );
}
