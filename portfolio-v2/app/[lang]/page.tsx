import ClipboardButton from "../ui/ClipboardButton";
import SocialLink from "../ui/SocialLink";
import SkillPill from "../ui/SkillPill";
import PhysicsLetters from "../ui/PhysicsLetters";
import { getDictionary } from "../i18n/dictionaries";

import InstagramIcon from "../../public/InstagramIcon.svg";
import GithubIcon from "../../public/githubIcon.svg";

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
        <div className="relative grid grid-cols-3 grid-rows-[auto_minmax(320px,1fr)] gap-5 bg-white border border-outline min-h-screen drop-shadow-lg rounded-t-4xl mx-10">

            <div className="p-18 flex flex-col gap-5">
                <div>
                    <h1 className="text-4xl mb-4">Akseli Rajahalme</h1>
                    <p>{t.intro}</p>
                    <p>{t.currentJob}</p>
                </div>
                <div className="flex flex-col gap-1">
                    <div className="flex flex-row gap-4">
                        <p className="font-bold">akseli.rajahalme@gmail.com</p>
                        <ClipboardButton textToCopy="akseli.rajahalme@gmail.com" label={t.copy} />
                    </div>
                    <div className="flex flex-row gap-4">
                        <p className="font-bold">+358 044 993 7101</p>
                        <ClipboardButton textToCopy="+358 044 993 7101" label={t.copy} />
                    </div>
                </div>
                <div className="flex flex-row gap-4">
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

            <div className="p-18 flex flex-col gap-5">
                <h1 className="text-4xl">{t.technologies}</h1>
                <div className="flex flex-wrap gap-3">
                    {technologies.map((technology) => (
                        <SkillPill key={technology} skillName={technology} />
                    ))}
                </div>
            </div>

            <div className="p-18 text-end flex flex-col gap-4">
                <h1 className="text-4xl">{t.experienceTitle}</h1>
                {t.experience.map(({ place, role, note, start, end }) => (
                    <div key={place}>
                        <p>{place}: <span className="font-bold">{role}</span>{note && ` ${note}`}</p>
                        <p>{start} - {end ?? t.present}</p>
                    </div>
                ))}
            </div>

            {/* Empty row so the letters have room to land below the columns */}
            <div className="col-span-3" />

            {/* Physics layer covers the whole white container; only the letters catch clicks */}
            <div className="absolute inset-0 z-10 rounded-t-4xl overflow-hidden pointer-events-none">
                <PhysicsLetters />
            </div>
        </div>
    )
}