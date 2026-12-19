import type { Metadata } from "next";

interface RouteMetadata {
    title: string;
    description: string;
    url: string;
    image: string;
}

export function createMetadata({
    title,
    description,
    url,
    image,
}: RouteMetadata): Metadata {
    const siteName = "Amit Dhakal";

    const socialTitle =
        url === "/"
            ? title
            : `${title} | ${siteName}`;

    return {
        title: {
            absolute: socialTitle,
        },

        description,

        alternates: {
            canonical: url,
        },

        openGraph: {
            title: socialTitle,
            description,
            url,
            siteName,
            type: "website",

            images: [
                {
                    url: image,
                    alt: socialTitle,
                },
            ],
        },

        twitter: {
            card: "summary_large_image",
            title: socialTitle,
            description,
            images: [image],
        },
    };
}
