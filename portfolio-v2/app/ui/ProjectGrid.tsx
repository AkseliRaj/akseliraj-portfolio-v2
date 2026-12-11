import Image from "next/image";
import missingImage from "@/public/svg/missingImage.svg";
import missingImageDark from "@/public/svg/missingImageDark.svg";

// Temporary: placeholder tiles until the real project images are ready.
const placeholderCount = 5;

export default function ProjectGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Array.from({ length: placeholderCount }, (_, i) => (
                <div
                    key={i}
                    className="flex items-center justify-center aspect-4/3 rounded-2xl bg-image-placeholder"
                >
                    {/* Both are rendered; the theme decides which one shows. */}
                    <Image className="w-1/4 h-auto dark:hidden" src={missingImage} alt="" />
                    <Image className="w-1/4 h-auto hidden dark:block" src={missingImageDark} alt="" />
                </div>
            ))}
        </div>
    );
}
