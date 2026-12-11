import type { Dictionary } from "./en";

// Typed as Dictionary, so TypeScript complains if a key from en.ts is missing here.
const fi: Dictionary = {
    metadata: {
        description:
            "Portfolioni, jossa esittelen projekteja graafisesta suunnittelusta web-kehitykseen.",
    },
    // Strings used on more than one page live here, so each is translated only once.
    common: {
        copy: "Kopioi",
        contact: "Yhteystiedot",
        copied: "Kopioitu leikepöydälle.",
        close: "Sulje",
        photography: "Valokuvaus",
        projects: "Projektit",
        categories: "Kategoriat",
    },
    navbar: {
        about: "Esittely",
        projects: "Projektit",
        photography: "Valokuvaus",
        switchLanguage: "In English",
        nightMode: "Yötila",
        openMenu: "Avaa valikko",
        closeMenu: "Sulje valikko",
    },
    about: {
        intro: "Helsinkiläinen ohjelmoija ja suunnittelija, joka painottaa työssään käyttäjäkokemusta.",
        currentJob: "Tällä hetkellä työllistynyt web-kehittäjänä ja markkinointipäällikkönä AR Isännöinti Oy:ssä.",
        technologies: "Teknologiat",
        experienceTitle: "Kokemus & Opinnot",
        present: "nyt",
        experience: [
            {
                place: "AR Isännöinti Oy",
                role: "Web-kehittäjä, markkinointipäällikkö",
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
                place: "Oulun ammattikorkeakoulu",
                role: "Tietojenkäsittelyn tradenomitutkinto",
                note: "",
                start: "2022",
                end: "2025",
            },
        ],
    },
    contact: {
        form: {
            name: "Nimi / Yritys",
            email: "Sähköposti",
            phone: "Puhelinnumero",
            message: "Viesti",
            send: "Lähetä viesti",
        },
    },
    photography: {
        intro: "Kokoelma sekä filmi- että digikuvia. Akseli on Nuoret Valokuvaajat ry:n jäsen.",
        about: "Lisää ajankohtaisia ​​valokuvausprojekteja löytyy Instagram-sivulta.",
        categoryList: [
            { id: "editorial", label: "Editoriaali" },
            { id: "street", label: "Katuvalokuvaus" },
            { id: "portrait", label: "Muotokuva" },
            { id: "real-estate", label: "Kiinteistövalokuvaus" },
            { id: "miscellaneous", label: "Sekalaiset" },
        ],
    },
    photo: {
        backToGallery: "Takaisin",
        nextImage: "Seuraava kuva",
        previousImage: "Edellinen kuva",
        mode: "Kameran malli",
        focalLength: "Polttoväli",
        fStop: "Aukko",
        exposure: "Valotusaika",
        iso: "ISO",
        copyright: "© 2026 Akseli Rajahalme. Kaikki oikeudet pidätetään.",
        rights: "Valokuvien kopiointi tai käyttö ilman kirjallista lupaa on kielletty."
    },
    projects: {
        intro: "Lähetä minulle viesti ja varaa ilmainen arvio suunnittelemastasi projektista.",
        contactMe: "Ota yhteyttä",
        categoryList: [
            { id: "webdev", label: "Web-kehitys" },
            { id: "graphic-design", label: "Graafinen suunnittelu" },
            { id: "marketing", label: "Markkinointi" },
            { id: "coding", label: "Ohjelmointi" },
            { id: "miscellaneous", label: "Muut" },
        ]
    },
    project: {
        backToGallery: "Takaisin",
        nextProject: "Seuraava projekti",
        previousProject: "Edellinen projekti",
    }
};

export default fi;
