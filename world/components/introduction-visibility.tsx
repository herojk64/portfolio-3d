"use client";

import type { ReactNode } from "react";
import { useWorld } from "../providers/world-provider";

interface IntroductionVisibilityProps {
    children: ReactNode;
}

export default function IntroductionVisibility({
    children,
}: IntroductionVisibilityProps) {
    const { activeView } = useWorld();

    const visible =
        activeView === "entrance" ||
        activeView === "workstation";

    return (
        <div
            data-view={activeView}
            aria-hidden={!visible}
            className={`
                world-intro-frame
                pointer-events-none absolute inset-0 z-40
                transition-opacity duration-700 ease-in-out
                motion-reduce:transition-none
                motion-reduce:delay-0
                ${visible ? "opacity-100" : "opacity-0"}
                ${activeView === "workstation"
                    ? "delay-[1800ms]"
                    : "delay-0"
                }
            `}
        >
            {children}
        </div>
    );
}
