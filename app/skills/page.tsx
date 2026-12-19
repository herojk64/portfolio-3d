import { skillsMetadata } from "../_meta/skills";
import { SKILLS } from "@/data/skills";

export const metadata = skillsMetadata;

export default function SkillsPage() {
    return (
        <article
            className="sr-only"
            aria-labelledby="skills-heading"
        >
            <header>
                <h1 id="skills-heading">
                    Technical Skills
                </h1>

                <p>
                    Technical expertise and engineering
                    capabilities of Amit Dhakal.
                </p>
            </header>

            {SKILLS.map((category) => (
                <section key={category.name}>
                    <h2>{category.name}</h2>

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
