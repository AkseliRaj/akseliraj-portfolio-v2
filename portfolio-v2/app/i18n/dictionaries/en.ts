const en = {
    metadata: {
        description:
            "This is going to be my portfolio where i showcase projects ranging from graphics design to web development.",
    },
    // Strings used on more than one page live here, so each is translated only once.
    common: {
        copy: "Copy",
        contact: "Contact",
        copied: "Copied to clipboard.",
        close: "Close",
        photography: "Photography",
        projects: "Projects",
        categories: "Categories",

    },
    navbar: {
        about: "About",
        projects: "Projects",
        photography: "Photography",
        // The language button always offers the *other* language.
        switchLanguage: "In finnish",
        nightMode: "Night mode",
        openMenu: "Open menu",
        closeMenu: "Close menu",
    },
    about: {
        intro: "Helsinki based programmer & designer who emphasizes user experience in their work.",
        currentJob: "Currently working as a web developer & the head of marketing in AR Isännöinti Oy.",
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
    contact: {
        form: {
            name: "Name / Company",
            email: "Email",
            phone: "Phone number",
            message: "Message",
            send: "Send message",
        },
    },
    photography: {
        intro: "A collection of both film and digital photography. Akseli is a member of Nuoret Valokuvaajat ry. ",
        about: "More current photography projects can be found on the Instagram page.",
        categoryList: [
            { id: "editorial", label: "Editorial" },
            { id: "street", label: "Street Photography" },
            { id: "portrait", label: "Portrait" },
            { id: "real-estate", label: "Real Estate Photography" },
            { id: "miscellaneous", label: "Miscellaneous" },
        ],
    },
    photo: {
        backToGallery: "Back",
        nextImage: "Next image",
        previousImage: "Previous image",
        mode: "Camera model",
        focalLength: "Focal length",
        fStop: "F-Stop",
        exposure: "Exposure time",
        iso: "ISO",
        copyright: "© 2026 Akseli Rajahalme. All rights reserved.",
        rights: "Photographs may not be copied, reproduced or used without written permission."
    },
    projects: {
        intro: "Send me a message and book a free evalution on the project you’re thinking about.",
        contactMe: "Contact me",
        categoryList: [
            { id: "webdev", label: "Web development" },
            { id: "graphic-design", label: "Graphic design" },
            { id: "marketing", label: "Marketing" },
            { id: "coding", label: "Coding" },
            { id: "miscellaneous", label: "Miscellaneous" },
        ]
    },
    project: {
        backToGallery: "Back",
        nextProject: "Next project",
        previousProject: "Previous project",
    }
};

export type Dictionary = typeof en;
export default en;
