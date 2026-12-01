export default function SkillPill ({skillName}: {skillName: string} ) {
    return (
        <p className="py-1 px-4 rounded-full bg-tech-pill-background whitespace-nowrap">{skillName}</p>
    )
}