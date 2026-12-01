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
        <div className="relative flex flex-col bg-background border border-outline min-h-screen drop-shadow-lg rounded-t-4xl mx-2 min-[480px]:mx-4 sm:mx-6 lg:mx-10">

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 md:gap-y-0 lg:gap-x-8">

                <div className="p-6 pb-0 min-[480px]:p-8 min-[480px]:pb-0 sm:p-10 sm:pb-0 md:pb-8 lg:p-12 lg:pb-8 xl:p-14 2xl:p-18 flex flex-col gap-5">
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

                <div className="p-6 pb-0 min-[480px]:p-8 min-[480px]:pb-0 sm:p-10 sm:pb-0 md:pb-8 lg:p-12 lg:pb-8 xl:p-14 2xl:p-18 flex flex-col gap-5">
                    <h1 className="text-3xl sm:text-4xl max-xl:text-end">{t.technologies}</h1>
                    <div className="flex flex-wrap gap-1.5 min-[480px]:gap-2 md:gap-2.5 lg:gap-3 max-xl:justify-end">
                        {technologies.map((technology) => (
                            <SkillPill key={technology} skillName={technology} />
                        ))}
                    </div>
                </div>

                <div className="p-6 min-[480px]:p-8 sm:p-10 lg:p-12 xl:p-14 2xl:p-18 md:col-span-2 xl:col-span-1 xl:text-end flex flex-col gap-4">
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
        </div>
    )
}