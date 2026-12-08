import Image from "next/image";
import ClipboardButton from "@/app/ui/ClipboardButton";
import ContactForm from "@/app/ui/ContactForm";
import { getDictionary } from "@/app/i18n/dictionaries";

export default async function Contact() {
    const { common, contact: t } = await getDictionary();

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-15">
            <div className="flex flex-col gap-4 sm:gap-6 w-full max-w-md justify-self-center pt-[max(0px,(100%_-_var(--container-md))/2)]">
                <h1 className="text-3xl sm:text-4xl">{common.contact}</h1>
                <div className="flex flex-col gap-1">
                    <div className="flex flex-row gap-4">
                        <p className="font-bold min-w-0 break-words">akseli.rajahalme@gmail.com</p>
                        <ClipboardButton textToCopy="akseli.rajahalme@gmail.com" label={common.copy} copiedMessage={common.copied} />
                    </div>
                    <div className="flex flex-row gap-4">
                        <p className="font-bold">+358 044 993 7101</p>
                        <ClipboardButton textToCopy="+358 044 993 7101" label={common.copy} copiedMessage={common.copied} />
                    </div>
                </div>
                <ContactForm labels={t.form} />
            </div>
            <div className="flex justify-center pt-[max(0px,(100%_-_361px)/2)]">
                <Image
                    className="dark:invert"
                    src="/svg/koiAscii.svg"
                    width={361}
                    height={501}
                    alt="ASCII koi fish artwork"
                />
            </div>
        </div>
    )
}
