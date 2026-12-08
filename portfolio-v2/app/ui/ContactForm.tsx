'use client'
import type { FormEvent } from "react";
import Image from "next/image";
import { navbarButtonClass } from "./NavbarButton";
import arrowIcon from "../../public/svg/arrow.svg";

type ContactFormProps = {
    labels: {
        name: string;
        email: string;
        phone: string;
        message: string;
        send: string;
    };
};

const fieldClass =
    "w-full px-4 py-2 border bg-input-background border-outline rounded-xl outline-none transition focus:border-foreground";

export default function ContactForm({ labels }: ContactFormProps) {
    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        // Stop the browser from reloading the page; sending comes later.
        event.preventDefault();
        console.log("Message submitted");
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1">
                {labels.name}
                <input className={fieldClass} type="text" name="name" autoComplete="name" required />
            </label>
            <label className="flex flex-col gap-1">
                {labels.email}
                <input className={fieldClass} type="email" name="email" autoComplete="email" required />
            </label>
            <label className="flex flex-col gap-1">
                {labels.phone}
                <input className={fieldClass} type="tel" name="phone" autoComplete="tel" />
            </label>
            <label className="flex flex-col gap-1">
                {labels.message}
                <textarea className={`${fieldClass} resize-y`} name="message" rows={6} required />
            </label>
            <button type="submit" className={`${navbarButtonClass} self-start`}>
                {labels.send}
                <Image className="size-4 dark:invert" src={arrowIcon} alt="" />
            </button>
        </form>
    )
}
