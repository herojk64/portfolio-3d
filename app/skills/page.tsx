import type { Metadata } from "next";
import { skillsMetadata } from "../_meta/skills";
import { SKILLS } from "@/data/skills";
import { profile } from "@/data/profile";

export const metadata: Metadata = skillsMetadata;

export default function SkillsPage() {
    return (
        <article
            className="sr-only"
            aria-labelledby="skills-heading"
        >
            <header>
                <h1 id="skills-heading">
                    Technical Skills — {profile.name}
                </h1>

                <p>
                    Technical expertise spanning backend engineering,
                    frontend development, database management and
                    infrastructure. These technologies support the
                    development, integration, deployment and maintenance
                    of reliable software systems.
                </p>
            </header>

            {SKILLS.map((category, index) => (
                <section
                    key={category.name}
                    aria-labelledby={`skill-category-${index}`}
                >
                    <h2 id={`skill-category-${index}`}>
                        {category.name}
                    </h2>

                    <ul>
                        {category.technologies.map((technology) => (
                            <li key={technology}>
                                {technology}
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </article>
    );
}
