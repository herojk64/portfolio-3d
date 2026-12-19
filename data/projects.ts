export type ProjectCategory = "professional" | "personal";

export interface Project {
    slug: string;
    title: string;
    category: ProjectCategory;
    summary: string;
    description: string;
    technologies: string[];
    highlights: string[];
    featured: boolean;
    status?: "production" | "in-development" | "completed";
    repository?: string;
    website?: string;
    image?: string;
}

export const PROJECTS: Project[] = [
    {
        slug: "ticketing-platform",
        title: "Ticket Management & Booking Platform",
        category: "professional",
        status: "production",
        featured: true,

        summary:
            "Production backend systems for event ticketing, reservations and transaction processing.",

        description:
            "Contributed to the development and modernization of a ticketing platform, focusing on reliable booking workflows, transaction architecture, payment integrations and backend performance.",

        technologies: [
            "Python",
            "Django",
            "PostgreSQL",
            "Redis",
            "Svelte",
            "Stripe",
            "Docker",
            "Nginx",
        ],

        highlights: [
            "Booking and inventory management",
            "Redis-backed booking sessions",
            "Payment gateway integrations",
            "Legacy data migration",
            "Database query optimization",
            "Production deployment infrastructure",
        ],
    },
    {
        slug: "taskpilot-cli",
        title: "TaskPilot CLI",
        category: "personal",
        featured: true,

        summary:
            "An extensible, local-first task orchestration and synchronization tool.",

        description:
            "A command-line application designed to connect developer workflows with external task management platforms through a pluggable integration architecture.",

        technologies: [
            "CLI",
            "API Integration",
            "Local Persistence",
            "Workflow Automation",
        ],

        highlights: [
            "Pluggable task providers",
            "Unified task mapping",
            "External platform synchronization",
            "Local-first workflow management",
            "AI-assisted context integration",
        ],
    },
    {
        slug: "tomb-wave",
        title: "Tomb Wave",
        category: "personal",
        featured: true,

        summary:
            "A multi-tenant digital library management system.",

        description:
            "A platform designed to allow independent institutions to manage digital resources within shared infrastructure while maintaining organizational data isolation.",

        technologies: [
            "Multi-Tenancy",
            "Database Architecture",
            "Web Development",
        ],

        highlights: [
            "Tenant-level data isolation",
            "Digital resource management",
            "eBook and audiobook organization",
            "Search and filtering",
            "Institutional library management",
        ],

        repository:
            "https://github.com/herojk64/multi-tenant-e-library",
    },
    {
        slug: "distributed-services",
        title: "Distributed Microservice Architecture",
        category: "personal",
        status: "in-development",
        featured: true,

        summary:
            "A service-oriented backend architecture built around Go and gRPC.",

        description:
            "An ongoing engineering project exploring independently deployable services, centralized API access and clearly separated service responsibilities.",

        technologies: [
            "Go",
            "gRPC",
            "Protocol Buffers",
            "PostgreSQL",
            "Redis",
            "Docker",
        ],

        highlights: [
            "API gateway architecture",
            "Independent authentication service",
            "gRPC service communication",
            "Service-level data ownership",
            "Centralized middleware",
        ],
    },
];

export const FEATURED_PROJECTS = PROJECTS.filter(
    (project) => project.featured
);

export function getProjectBySlug(slug: string) {
    return PROJECTS.find((project) => project.slug === slug);
}
