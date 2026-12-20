import type { Metadata } from "next";
import { projectsMetadata } from "../_meta/projects";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = projectsMetadata;

export default function ProjectsPage() {
    return (
        <article
            className="sr-only"
            aria-labelledby="projects-heading"
        >
            <header>
                <h1 id="projects-heading">
                    Engineering Projects
                </h1>

                <p>
                    Software engineering projects and technical
                    implementations by Amit Dhakal.
                </p>
            </header>

            {PROJECTS.map((project) => (
                <section key={project.slug}>
                    <header>
                        <h2>{project.title}</h2>
                        <p>{project.category}</p>
                    </header>

                    <p>{project.description}</p>

                    <h3>Project highlights</h3>

                    <ul>
                        {project.highlights.map((highlight) => (
                            <li key={highlight}>
                                {highlight}
                            </li>
                        ))}
                    </ul>

                    <h3>Technologies</h3>

                    <ul>
                        {project.technologies.map((technology) => (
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
