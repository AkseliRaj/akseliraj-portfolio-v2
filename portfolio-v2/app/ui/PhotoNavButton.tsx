import Image, { StaticImageData } from "next/image";
import PageLink from "./PageLink";

type PhotoNavButtonProps = {
    icon: StaticImageData;
    label: string;
    link: string;
    iconAfter?: boolean;
    keepLabelOnPhones?: boolean;
};

export default function PhotoNavButton({ icon, label, link, iconAfter = false, keepLabelOnPhones = false }: PhotoNavButtonProps) {
    return (
        <PageLink
            href={link}
            className={`flex items-center justify-center gap-2 ${keepLabelOnPhones ? "p-2 px-5 max-[343px]:size-10 max-[343px]:p-0" : "size-10 sm:size-auto sm:p-2 sm:px-5"} border bg-surface border-outline rounded-full drop-shadow-lg transition hover:bg-hover-background active:scale-97 ${iconAfter ? "flex-row-reverse" : ""}`}
        >
            <Image className="size-4 dark:invert" src={icon} alt="" />
            <span className={keepLabelOnPhones ? "max-[343px]:sr-only" : "sr-only sm:not-sr-only"}>{label}</span>
        </PageLink>
    );
}
