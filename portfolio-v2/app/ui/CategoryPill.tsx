'use client'
import Image from "next/image";
import { useState } from "react";
import closeIcon from "../../public/svg/xmark.svg";

type CategoryPillProps = {
    label: string;
};

export default function CategoryPill({ label }: CategoryPillProps) {
    const [active, setActive] = useState(false);

    return (
        <button
            type="button"
            onClick={() => setActive(!active)}
            aria-pressed={active}
            className={`flex items-center gap-1.5 py-1 px-4 border rounded-full whitespace-nowrap transition active:scale-97 ${
                active
                    ? "bg-tech-pill-background border-tech-pill-background dark:bg-foreground dark:text-background dark:border-foreground pr-2.5"
                    : "bg-surface border-outline hover:bg-hover-background"
            }`}
        >
            <span>{label}</span>
            {/* Decorative: aria-pressed already tells screen readers the pill is on. */}
            {active && <Image className="size-4" src={closeIcon} alt="" />}
        </button>
    );
}
