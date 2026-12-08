import PageLink from "./PageLink";
import Image, { StaticImageData } from "next/image";

export default function NavbarLogo({ Logo, altText, logoText, link }: { Logo: StaticImageData; altText: string; logoText: string; link: string }) {
    return (
        <PageLink href={link} className="group">
            <div className="relative flex items-center justify-center gap-2 p-2 px-5 border bg-background border-outline rounded-full drop-shadow-lg">
                <span
                    aria-hidden="true"
                    className="absolute -inset-px rounded-full bg-[linear-gradient(90deg,#ef4444,#f97316,#eab308,#22c55e,#3b82f6,#8b5cf6,#ec4899)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <Image className="relative size-6 transition duration-300 dark:brightness-0 dark:invert-[0.86] group-hover:brightness-0 group-hover:invert dark:group-hover:invert" src={Logo} alt={altText}></Image>
                <p className="relative transition-colors duration-300 group-hover:text-white group-hover:[-webkit-text-stroke:0.4px]">{logoText}</p>
            </div>
        </PageLink>
    )
}
