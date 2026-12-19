export interface SkillCategory {
    name: string;
    technologies: string[];
}

export const SKILLS: SkillCategory[] = [
    {
        name: "Backend",
        technologies: [
            "Python",
            "Go",
            "PHP",
            "Django",
            "FastAPI",
            "Laravel",
            "REST",
            "gRPC",
        ],
    },
    {
        name: "Databases",
        technologies: [
            "PostgreSQL",
            "MariaDB",
            "MySQL",
            "Redis",
        ],
    },
    {
        name: "Frontend",
        technologies: [
            "TypeScript",
            "React",
            "Next.js",
            "Svelte",
        ],
    },
    {
        name: "Infrastructure",
        technologies: [
            "Docker",
            "Linux",
            "Nginx",
            "CI/CD",
        ],
    },
];
