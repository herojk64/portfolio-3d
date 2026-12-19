import World from "@/world/world";

export default function ImmersiveWorld() {
    return (
        <section
            id="immersive-world"
            aria-label="Interactive developer world"
            className="relative h-dvh w-full"
        >
            <World />
        </section>
    );
}
