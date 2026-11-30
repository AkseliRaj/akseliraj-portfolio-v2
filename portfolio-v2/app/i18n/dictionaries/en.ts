const en = {
    metadata: {
        description:
            "This is going to be my portfolio where i showcase projects ranging from graphics design to web development.",
    },
    navbar: {
        about: "About",
        projects: "Projects",
        photography: "Photography",
        contact: "Contact",
        // The language button always offers the *other* language.
        switchLanguage: "In finnish",
        nightMode: "Night mode",
        openMenu: "Open menu",
        closeMenu: "Close menu",
    },
    about: {
        intro: "Helsinki based programmer & designer who emphasizes user experience in their work.",
        currentJob: "Currently working as a web developer & the head of marketing in AR Isännöinti Oy.",
        copy: "Copy",
        technologies: "Technologies",
        experienceTitle: "Experience & Studies",
        present: "Present",
        experience: [
            {
                place: "AR Isännöinti Oy",
                role: "Web developer, Marketing director",
                note: "",
                start: "2023",
                end: null,
            },
            {
                place: "Metropolia Ammattikorkeakoulu",
                role: "Tieto- ja viestintätekniikka, insinööri",
                note: "(Avoin AMK)",
                start: "2026",
                end: null,
            },
            {
                place: "Oulu Ammattikorkeakoulu",
                role: "Tietojenkäsittelyn tradenomi tutkinto",
                note: "",
                start: "2022",
                end: "2025",
            },
        ] as { place: string; role: string; note: string; start: string; end: string | null }[],
    },
};

export type Dictionary = typeof en;
export default en;
