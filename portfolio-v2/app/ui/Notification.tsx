'use client'
import Image, { StaticImageData } from "next/image";
import { useEffect, useState } from "react";

import closeIcon from "../../public/svg/xmark.svg";

type NotificationProps = {
    icon: StaticImageData;
    message: string;
    closeLabel: string;
    // Called once the exit animation has finished, so the parent can remove this notification.
    onClose: () => void;
    // How long it stays on screen, in milliseconds.
    duration?: number;
};

export default function Notification({ icon, message, closeLabel, onClose, duration = 4000 }: NotificationProps) {
    const [leaving, setLeaving] = useState(false);
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused || leaving) return;
        const timer = setTimeout(() => setLeaving(true), duration);
        return () => clearTimeout(timer);
    }, [paused, leaving, duration]);

    return (
        <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onAnimationEnd={(event) => {
                if (event.animationName === "notification-out") onClose();
            }}
            className={`pointer-events-auto flex w-full sm:w-auto sm:max-w-sm items-center gap-3 rounded-xl border border-outline bg-surface px-4 py-3 text-foreground shadow-lg ${
                leaving ? "animate-notification-out" : "animate-notification-in"
            }`}
        >
            <Image className="size-6 shrink-0 dark:invert" src={icon} alt="" />
            <p className="flex-1">{message}</p>
            <button
                type="button"
                onClick={() => setLeaving(true)}
                aria-label={closeLabel}
                className="shrink-0 rounded-full p-1 transition hover:bg-hover-background active:scale-95"
            >
                <Image className="size-4 dark:invert" src={closeIcon} alt="" />
            </button>
        </div>
    );
}
