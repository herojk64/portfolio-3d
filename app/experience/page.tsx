import { experienceMetadata } from "../_meta/experience";
import { EXPERIENCE } from "@/data/experience";
import { profile } from "@/data/profile";
import type { Metadata } from "next";

export const metadata: Metadata = experienceMetadata;
export default function ExperiencePage() {
    return (
        <article
            className="sr-only"
            aria-labelledby="experience-heading"
        >
            <header>
                <h1 id="experience-heading">
                    Professional Experience — {profile.name}
                </h1>

                <p>
                    Explore the professional journey of {profile.name},
                    including employment history, engineering
                    responsibilities, technical contributions and
                    technologies used throughout each role.
                </p>
            </header>

            <ol>
                {EXPERIENCE.map((experience) => (
                    <li key={experience.id}>
                        <section
                            aria-labelledby={`experience-${experience.id}`}
                        >
                            <header>
                                <h2 id={`experience-${experience.id}`}>
                                    {experience.role} at {experience.company}
                                </h2>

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

                            {experience.responsibilities.length > 0 && (
                                <>
                                    <h3>Key Responsibilities</h3>

                                    <ul>
                                        {experience.responsibilities.map(
                                            (responsibility) => (
                                                <li key={responsibility}>
                                                    {responsibility}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </>
                            )}

                            {experience.technologies.length > 0 && (
                                <>
                                    <h3>Technologies Used</h3>

                                    <ul>
                                        {experience.technologies.map(
                                            (technology) => (
                                                <li key={technology}>
                                                    {technology}
                                                </li>
                                            )
                                        )}
                                    </ul>
                                </>
                            )}
                        </section>
                    </li>
                ))}
            </ol>
        </article>
    );
}
