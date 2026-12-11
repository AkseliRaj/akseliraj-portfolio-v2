import Image, { StaticImageData } from "next/image";
import PageLink from "./PageLink";

type PhotoNavButtonProps = {
    icon: StaticImageData;
    label: string;
    link: string;
    iconAfter?: boolean;
    keepLabelOnPhones?: boolean;
    // Hide the label until md instead of sm, for labels too long to fit in one row at sm.
    labelFromMd?: boolean;
};

export default function PhotoNavButton({ icon, label, link, iconAfter = false, keepLabelOnPhones = false, labelFromMd = false }: PhotoNavButtonProps) {
    // Written out in full so Tailwind can find the class names.
    const sizeClass = keepLabelOnPhones
        ? "p-2 px-5 max-[343px]:size-10 max-[343px]:p-0"
        : labelFromMd
            ? "size-10 md:size-auto md:p-2 md:px-5"
            : "size-10 sm:size-auto sm:p-2 sm:px-5";
    const labelClass = keepLabelOnPhones
        ? "max-[343px]:sr-only"
        : labelFromMd
            ? "sr-only md:not-sr-only"
            : "sr-only sm:not-sr-only";

    return (
        <PageLink
            href={link}
            className={`flex items-center justify-center gap-2 ${sizeClass} border bg-surface border-outline rounded-full drop-shadow-lg transition hover:bg-hover-background active:scale-97 ${iconAfter ? "flex-row-reverse" : ""}`}
        >
            <Image className="size-4 dark:invert" src={icon} alt="" />
            <span className={labelClass}>{label}</span>
        </PageLink>
    );
}
