export interface Experience {
    id: string;
    company: string;
    role: string;
    location: string;
    startDate: string;
    endDate: string | null;
    summary: string;
    responsibilities: string[];
    technologies: string[];
}

export const EXPERIENCE: Experience[] = [
    {
        id: "geofinity",
        company: "Geofinity Solutions Pvt. Ltd.",
        role: "Software Developer",
        location: "Kathmandu, Nepal",
        startDate: "2025-06",
        endDate: null,
        summary:
            "Engineering production backend systems, transaction workflows, integrations and deployment infrastructure.",
        responsibilities: [
            "Developing ticketing, reservation and donation systems.",
            "Designing booking and transaction workflows.",
            "Implementing payment gateway integrations.",
            "Optimizing PostgreSQL queries and database architecture.",
            "Implementing Redis-backed session management.",
            "Migrating legacy business logic and application data.",
            "Managing production deployments and server infrastructure.",
        ],
        technologies: [
            "Python",
            "Django",
            "PostgreSQL",
            "Redis",
            "Stripe",
            "Docker",
            "Nginx",
            "Frappe",
            "Laravel",
            "Go",
        ],
    },
    {
        id: "mobizila",
        company: "Mobizila",
        role: "Software Developer",
        location: "Kathmandu, Nepal",
        startDate: "2024-11",
        endDate: "2025-06",
        summary:
            "Maintaining production applications and taking responsibility for application infrastructure.",
        responsibilities: [
            "Developed backend functionality for production applications.",
            "Managed hosting environments and deployments.",
            "Improved application reliability and performance.",
            "Maintained existing features and resolved production issues.",
        ],
        technologies: [
            "Backend Development",
            "Linux",
            "Server Administration",
        ],
    },
    {
        id: "phu-technologies",
        company: "Phu Technologies Ltd.",
        role: "Laravel Developer",
        location: "Kathmandu, Nepal",
        startDate: "2024-07",
        endDate: "2024-08",
        summary:
            "Integrated banking and payment services into a live Laravel application.",
        responsibilities: [
            "Implemented Nabil Bank payment integration.",
            "Developed secure payment processing workflows.",
            "Configured external service integrations.",
            "Tested and troubleshot transaction processing.",
        ],
        technologies: [
            "PHP",
            "Laravel",
            "REST APIs",
            "Payment Integration",
        ],
    },
    {
        id: "studio-matrix",
        company: "Studio Matrix Pvt. Ltd.",
        role: "Laravel Developer Intern",
        location: "Kathmandu, Nepal",
        startDate: "2023-11",
        endDate: "2024-06",
        summary:
            "Built practical backend engineering experience through production-oriented application development.",
        responsibilities: [
            "Developed Laravel application features and APIs.",
            "Worked with relational databases and business logic.",
            "Participated in debugging and code reviews.",
            "Collaborated with frontend developers.",
        ],
        technologies: [
            "PHP",
            "Laravel",
            "MySQL",
            "REST APIs",
        ],
    },
    {
        id: "digital-pathshala",
        company: "Digital Pathshala",
        role: "Full Stack PHP Developer",
        location: "Kathmandu, Nepal",
        startDate: "2023-09",
        endDate: "2023-10",
        summary:
            "Developed interactive functionality for a digital education platform.",
        responsibilities: [
            "Implemented quiz and educational content features.",
            "Developed frontend and backend functionality.",
            "Created APIs for application interactions.",
            "Contributed to database and application performance improvements.",
        ],
        technologies: [
            "PHP",
            "REST APIs",
            "Web Development",
        ],
    },
];
