import Image, { StaticImageData } from "next/image";

// Shared with LanguageButton so both pills look the same.
export const navbarButtonClass =
    "flex items-center justify-center h-10.5 gap-2 whitespace-nowrap px-3 sm:px-5 border bg-white border-outline rounded-full drop-shadow-lg transition hover:bg-gray-100 active:scale-97";

// Icon only on phones; the text stays readable for screen readers.
export const navbarLabelClass = "sr-only sm:not-sr-only";

export default function NavbarButton({ buttonText, altText, buttonIcon }: {buttonText: string; altText: string; buttonIcon: StaticImageData} ) {
    {/* Will add onclick event here later, focusing on the styling for now. */}
    return (
        <button className={navbarButtonClass}>
            <Image className="size-4" src={buttonIcon} alt={altText} />
            <span className={navbarLabelClass}>{buttonText}</span>
        </button>
    )
}
