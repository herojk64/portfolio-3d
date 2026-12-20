import { profile } from "@/data/profile";

export default function Introduction() {
    return (
        <section
            className="
                pointer-events-none
                absolute inset-x-0 bottom-0 z-[60]
                flex flex-col items-center
                bg-linear-to-t from-black/90 via-black/50 to-transparent
                px-6 pb-10 pt-28
                text-center
                md:pb-14
            "
        >
            <p className="mb-3 font-mono text-xs tracking-[0.3em] text-signal uppercase">
                {profile.role}
            </p>

            <h1 className="text-4xl font-light tracking-tight md:text-6xl lg:text-7xl">
                {profile.name}
            </h1>

            <p className="mt-4 max-w-lg text-xs leading-relaxed text-metallic md:text-sm">
                {profile.philosophy}
            </p>

            <p className="sr-only">
                {profile.summary}
            </p>
        </section>
    );
}
