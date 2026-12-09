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

// Sample pictures for now. Static imports give Next the width and height, so nothing jumps while loading.
// The columns fill top to bottom, left to right, so the order decides which pictures end up side by side.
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

// A bento-style picture wall: pictures keep their own shape and stack into columns,
// so tall and short ones fit together without cropping.
export default function PhotoGrid() {
    return (
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
            {photos.map((photo, i) => (
                <Image
                    key={i}
                    src={photo.src}
                    alt={photo.alt}
                    placeholder="blur"
                    sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    // Grows 1.5% on hover, a few pixels on each side.
                    className="mb-4 w-full h-auto rounded-2xl break-inside-avoid cursor-pointer transition-transform duration-300 ease-out motion-safe:hover:scale-[1.015]"
                />
            ))}
        </div>
    );
}
