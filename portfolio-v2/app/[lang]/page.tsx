import ClipboardButton from "../ui/ClipboardButton";
import SocialLink from "../ui/SocialLink";
import SkillPill from "../ui/SkillPill";
import PhysicsLetters from "../ui/PhysicsLetters";
import { getDictionary } from "../i18n/dictionaries";

import InstagramIcon from "../../public/svg/InstagramIcon.svg";
import GithubIcon from "../../public/svg/githubIcon.svg";

const technologies = [
    "React",
    "Wordpress",
    "Javascript",
    "Figma",
    "Photoshop",
    "Unity",
    "Unreal Engine",
    "Blender",
    "Premiere pro",
    "Tailwind",
    "Nextjs",
    "Firebase",
];

export default async function About() {
    const { about: t } = await getDictionary();

    return (
        // A fragment, so the columns, the spacer and the physics layer sit straight inside the Page card (see Page.tsx).
        <>
            {/* The card's padding is around the edges, so the gaps here also stand in for the space each column used to pad itself with. */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-y-12 min-[480px]:gap-y-14 sm:gap-y-16 md:gap-y-18 md:gap-x-26 lg:gap-y-20 lg:gap-x-32 xl:gap-x-36 2xl:gap-x-44">

                <div className="flex flex-col gap-5">
                    <div>
                        <h1 className="text-3xl sm:text-4xl mb-4">Akseli Rajahalme</h1>
                        {/* text-balance evens out the line lengths, so a line never ends with just a word or two. */}
                        <p className="text-balance">{t.intro}</p>
                        <p className="text-balance">{t.currentJob}</p>
                    </div>
                    <div className="flex flex-col gap-1">
                        <div className="flex flex-row gap-4">
                            <p className="font-bold min-w-0 break-words">akseli.rajahalme@gmail.com</p>
                            <ClipboardButton textToCopy="akseli.rajahalme@gmail.com" label={t.copy} />
                        </div>
                        <div className="flex flex-row gap-4">
                            <p className="font-bold">+358 044 993 7101</p>
                            <ClipboardButton textToCopy="+358 044 993 7101" label={t.copy} />
                        </div>
                    </div>
                    <div className="flex flex-row flex-wrap gap-4">
                        <SocialLink
                            icon={InstagramIcon}
                            linkText="Instagram"
                            link="https://www.instagram.com/askeli.png"
                        />
                        <SocialLink
                            icon={GithubIcon}
                            linkText="Github"
                            link="https://github.com/AkseliRaj"
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-5">
                    <h1 className="text-3xl sm:text-4xl max-xl:text-end">{t.technologies}</h1>
                    <div className="flex flex-wrap gap-1.5 min-[480px]:gap-2 md:gap-2.5 lg:gap-3 max-xl:justify-end">
                        {technologies.map((technology) => (
                            <SkillPill key={technology} skillName={technology} />
                        ))}
                    </div>
                </div>

                <div className="md:col-span-2 xl:col-span-1 xl:text-end flex flex-col gap-4">
                    <h1 className="text-3xl sm:text-4xl">{t.experienceTitle}</h1>
                    {t.experience.map(({ place, role, note, start, end }) => (
                        <div key={place}>
                            <p>{place}: <span className="font-bold">{role}</span>{note && ` ${note}`}</p>
                            <p>{start} - {end ?? t.present}</p>
                        </div>
                    ))}
                </div>

            </div>

            {/* Empty space so the letters have room to land below the columns */}
            <div className="flex-1 min-h-80" />

            {/* Physics layer covers the whole white container; only the letters catch clicks */}
            <div className="absolute inset-0 z-10 rounded-t-4xl overflow-hidden pointer-events-none">
                <PhysicsLetters />
            </div>
        </>
    )
}