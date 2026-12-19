import { experienceMetadata } from "../_meta/experience";
import { EXPERIENCE } from "@/data/experience";

export const metadata = experienceMetadata;

export default function ExperiencePage() {
    return (
        <article
            className="sr-only"
            aria-labelledby="experience-heading"
        >
            <header>
                <h1 id="experience-heading">
                    Professional Experience
                </h1>

                <p>
                    Professional software engineering experience
                    and career history of Amit Dhakal.
                </p>
            </header>

            {EXPERIENCE.map((experience) => (
                <section key={experience.id}>
                    <header>
                        <h2>{experience.role}</h2>
                        <p>{experience.company}</p>
                        <p>{experience.location}</p>

                        <p>
                            <time dateTime={experience.startDate}>
                                {experience.startDate}
                            </time>

                            {" — "}

                            {experience.endDate ? (
                                <time dateTime={experience.endDate}>
                                    {experience.endDate}
                                </time>
                            ) : (
                                "Present"
                            )}
                        </p>
                    </header>

                    <p>{experience.summary}</p>

                    <h3>Responsibilities</h3>

                    <ul>
                        {experience.responsibilities.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>

                    <h3>Technologies</h3>

                    <ul>
                        {experience.technologies.map((technology) => (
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
