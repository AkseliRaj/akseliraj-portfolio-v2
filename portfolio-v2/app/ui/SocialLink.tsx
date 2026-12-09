import Image, { StaticImageData } from "next/image";

type SocialLinkProps = {
    icon: StaticImageData;
    linkText: string;
    link: string;
};

export default function SocialLink({ icon, linkText, link }: SocialLinkProps) {
    return (
        <a
            href={link}
            target="_blank"            
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 p-2 px-5 max-[329px]:px-2 border bg-surface border-outline rounded-full drop-shadow-lg transition hover:bg-hover-background active:scale-97"
        >
            <Image className="size-4 dark:invert" src={icon} alt="" />
            <span className="max-[329px]:sr-only">{linkText}</span>
        </a>
    );  
}
