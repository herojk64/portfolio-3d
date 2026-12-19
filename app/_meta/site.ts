import type { Metadata } from "next";

export const siteUrl = new URL(
    process.env.SITE_URL ?? "http://localhost:3000"
);

export const siteMetadata: Metadata = {
    metadataBase: siteUrl,

    title: {
        default: "Amit Dhakal | Software Engineer",
        template: "%s | Amit Dhakal",
    },

    description:
        "Software engineer specializing in backend development, microservices, API architecture and full-stack engineering.",

    authors: [{ name: "Amit Dhakal" }],
    creator: "Amit Dhakal",
};
