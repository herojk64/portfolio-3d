import Link from "next/link";

const LINKS = [
    { label: "Home", href: "/" },
    { label: "Technical Skills", href: "/skills" },
    { label: "Professional Experience", href: "/experience" },
    { label: "Engineering Projects", href: "/projects" },
];

export default function AccessibleNavigation() {
    return (
        <nav
            aria-label="Quick portfolio navigation"
            className="fixed bottom-4 left-4 z-[100]"
        >
            {LINKS.map(({ label, href }) => (
                <Link
                    key={href}
                    href={href}
                    scroll={false}
                    className="
                        sr-only
                        focus:not-sr-only
                        focus:block
                        focus:border
                        focus:border-signal
                        focus:bg-black
                        focus:px-4
                        focus:py-3
                        focus:font-mono
                        focus:text-sm
                        focus:text-signal
                    "
                >
                    {label}
                </Link>
            ))}
        </nav>
    );
}
