import type { MetadataRoute } from "next";
import { siteUrl } from "./_meta/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const routes = [
        "/",
        "/skills",
        "/experience",
        "/projects",
    ];

    return routes.map((route) => ({
        url: new URL(route, siteUrl).href,
    }));
}
