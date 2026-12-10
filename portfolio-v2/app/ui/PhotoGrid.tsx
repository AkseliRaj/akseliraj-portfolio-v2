import PageLink from "./PageLink";
import { getLocale } from "../i18n/dictionaries";
import Image, { StaticImageData } from "next/image";
import sample2 from "@/public/png/samplePictures/Rectangle 2.png";
import sample2a from "@/public/png/samplePictures/Rectangle 2-1.png";
import sample2b from "@/public/png/samplePictures/Rectangle 2-2.png";
import sample3 from "@/public/png/samplePictures/Rectangle 3.png";
import sample3a from "@/public/png/samplePictures/Rectangle 3-1.png";
import sample3b from "@/public/png/samplePictures/Rectangle 3-2.png";
import sample3c from "@/public/png/samplePictures/Rectangle 3-3.png";
import sample4 from "@/public/png/samplePictures/Rectangle 4.png";
import sample6 from "@/public/png/samplePictures/Rectangle 6.png";
import sample6a from "@/public/png/samplePictures/Rectangle 6-1.png";
import sample6b from "@/public/png/samplePictures/Rectangle 6-2.png";

type Photo = { src: StaticImageData; alt: string };

const photos: Photo[] = [
    { src: sample2, alt: "Sample photo" },
    { src: sample3, alt: "Sample photo" },
    { src: sample6, alt: "Sample photo" },
    { src: sample6a, alt: "Sample photo" },
    { src: sample2a, alt: "Sample photo" },
    { src: sample3a, alt: "Sample photo" },
    { src: sample3b, alt: "Sample photo" },
    { src: sample6b, alt: "Sample photo" },
    { src: sample2b, alt: "Sample photo" },
    { src: sample3c, alt: "Sample photo" },
    { src: sample4, alt: "Sample photo" },
];

export default async function PhotoGrid() {
    const locale = await getLocale();

    return (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
            {photos.map((photo, i) => (
                <PageLink
                    key={i}
                    // Temporary: every other photo opens the horizontal sample, the rest the vertical one.
                    href={`/${locale}/photo/${i % 2 === 0 ? "horizontal" : "vertical"}`}
                    className="block mb-4 break-inside-avoid rounded-2xl"
                >
                    <Image
                        src={photo.src}
                        alt={photo.alt}
                        placeholder="blur"
                        sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="w-full h-auto rounded-2xl transition-transform duration-200 ease-out motion-safe:hover:scale-[1.015] motion-safe:active:scale-[0.985]"
                    />
                </PageLink>
            ))}
        </div>
    );
}
