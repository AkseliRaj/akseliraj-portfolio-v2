'use client'
import Image from "next/image"
import { useNotification } from "./NotificationProvider"
import clipboardIcon from "../../public/svg/copyIcon.svg"
import checkIcon from "../../public/svg/check-circle.svg"

type ClipboardButtonProps = {
    textToCopy: string;
    label?: string;
    // Shown in a notification after copying, e.g. "Message copied to clipboard."
    copiedMessage: string;
};

export default function ClipboardButton({ textToCopy, label = "Copy", copiedMessage }: ClipboardButtonProps) {
    const notify = useNotification();

    async function copy() {
        try {
            await navigator.clipboard.writeText(textToCopy);
            notify({ icon: checkIcon, message: copiedMessage });
        } catch {
            // The browser can block the clipboard (no permission, or not on https); then nothing was copied.
        }
    }

    return (
        <button
            type="button"
            onClick={copy}
            className="transition hover:scale-105 active:scale-95"
            aria-label={`${label} ${textToCopy}`}
        >
            <Image className="size-4 dark:invert" src={clipboardIcon} alt="" />
        </button>
    )
}
