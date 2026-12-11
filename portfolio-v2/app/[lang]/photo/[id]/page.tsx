import PhotoNavButton from "@/app/ui/PhotoNavButton";
import { getDictionary, getLocale } from "@/app/i18n/dictionaries";
import { notFound } from "next/navigation";
import Image, { StaticImageData } from "next/image";

import BackArrow from "@/public/svg/backArrow.svg";
import LeftArrow from "@/public/svg/leftArrow.svg";
import RightArrow from "@/public/svg/rightArrow.svg";

import horizontal from "@/public/png/samplePictures/Rectangle 6.png";
import vertical from "@/public/png/samplePictures/Rectangle 2.png";

export const instant = false;

type PhotoDetails = {
    src: StaticImageData;
    title: string;
    date: string;
    location: string;
    specs: {
        mode: string;
        focalLength: string;
        fStop: string;
        exposure: string;
        iso: string;
    };
};

// Sample details for now; both use the same camera info.
const sampleSpecs: PhotoDetails["specs"] = {
    mode: "Panasonic DC-TZ95D",
    focalLength: "7,2 mm",
    fStop: "ƒ/4.5",
    exposure: "1/320 sec",
    iso: "ISO 200",
};

const photos: Record<string, PhotoDetails> = {
    horizontal: { src: horizontal, title: "5298.jpg", date: "13.6.2026", location: "Riga, Latvia", specs: sampleSpecs },
    vertical: { src: vertical, title: "5298.jpg", date: "13.6.2026", location: "Riga, Latvia", specs: sampleSpecs },
};

const specOrder = ["mode", "focalLength", "fStop", "exposure", "iso"] as const;

export async function generateStaticParams() {
    return Object.keys(photos).map((id) => ({ id }));
}

export default async function Photo({ params }: PageProps<"/[lang]/photo/[id]">) {
    const { id } = await params;
    const locale = await getLocale();
    const { photo: t } = await getDictionary();

    const photo = photos[id];
    if (!photo) notFound();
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
            <div className="flex flex-col md:flex-row gap-10 md:gap-20">
                <div className="md:basis-2/3 min-w-0">
                    <Image
                        src={photo.src}
                        alt="Sample photo"
                        placeholder="blur"
                        fetchPriority="high"
                        loading="eager"
                        sizes="(min-width: 768px) 66vw, 100vw"
                        style={{ maxWidth: `calc(80svh * ${photo.src.width / photo.src.height})` }}
                        className="block w-full h-auto mx-auto rounded-xl"
                    />
                </div>
                <div className="md:basis-1/3 flex flex-col gap-5 md:gap-7">
                    <h1 className="text-3xl sm:text-4xl">{photo.title}</h1>
                    <p className="font-bold">{photo.date} - {photo.location}</p>
                    <div className="grid gap-1">
                        {specOrder.map((key) => (
                            <div key={key} className="flex justify-between gap-5">
                                <p>{t[key]}</p>
                                <p>{photo.specs[key]}</p>
                            </div>
                        ))}
                    </div>
                    <div className="gap-2">
                        <p className="font-bold">{t.copyright}</p>
                        <p>{t.rights}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
