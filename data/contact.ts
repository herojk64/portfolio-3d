export interface ContactLink {
    id: string;
    label: string;
    href: string;
}

export const CONTACT = {
    email: "herojk64@gmail.com",
    location: "Kathmandu, Nepal",

    links: [
        {
            id: "email",
            label: "Email",
            href: "mailto:herojk64@gmail.com",
        },
        {
            id: "github",
            label: "GitHub",
            href: "https://github.com/herojk64",
        },
        {
            id: "linkedin",
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/herojk64/",
        },
    ] satisfies ContactLink[],
};
