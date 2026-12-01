'use client'
import Image from "next/image"
import clipboardIcon from "../../public/svg/copyIcon.svg"

export default function ClipboardButton({ textToCopy, label = "Copy" }: { textToCopy: string; label?: string }) {

    return (
        <button className="transition hover:scale-105 active:scale-95" aria-label={`${label} ${textToCopy}`}>
            <Image className="size-4 dark:invert" src={clipboardIcon} alt="" />
        </button>
    )
}