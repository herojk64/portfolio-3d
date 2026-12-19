"use client";

import type { Group } from "three";
import type { CameraViewName } from "../config/camera-views";

import InteractiveScreen from "./interactive-screen";

interface WorkstationScreensProps {
    scene: Group;
    active: boolean;
    onNavigate: (view: CameraViewName) => void;
}

interface Destination {
    name: string;
    description: string;
    view: CameraViewName;
    href: string;
}

const DESTINATIONS: Destination[] = [
    {
        name: "Projects",
        description: "Applications and engineering case studies",
        view: "projects",
        href: "/projects",
    },
    {
        name: "Experience",
        description: "Professional journey",
        view: "experience",
        href: "/experience",
    },
    {
        name: "Skills",
        description: "Technologies and engineering capabilities",
        view: "skills",
        href: "/skills",
    },
];

export default function WorkstationScreens({
    scene,
    active,
    onNavigate,
}: WorkstationScreensProps) {
    return (
        <InteractiveScreen
            scene={scene}
            active={active}
            name="screen001"
        >
            <div className="flex h-full min-h-0 flex-col font-mono">

                <header className="flex shrink-0 items-center justify-between border-b border-white/10 bg-[#121b24] px-4 py-3">
                    <span className="text-xs text-signal">
                        amit@world
                    </span>

                    <span className="text-[10px] text-white/40">
                        PORTFOLIO
                    </span>
                </header>

                <nav
                    data-screen-scroll
                    aria-label="Workstation navigation"
                    className="
                        min-h-0 flex-1 space-y-2
                        overflow-y-auto overscroll-contain p-4
                    "
                >
                    {DESTINATIONS.map(
                        ({ name, description, view, href }) => (
                            <a
                                key={href}
                                href={href}
                                onClick={(event) => {
                                    if (
                                        event.defaultPrevented ||
                                        event.button !== 0 ||
                                        event.ctrlKey ||
                                        event.metaKey ||
                                        event.shiftKey ||
                                        event.altKey
                                    ) {
                                        return;
                                    }

                                    event.preventDefault();
                                    onNavigate(view);
                                }}
                                className="
                                    group flex w-full cursor-pointer
                                    items-center justify-between
                                    border border-white/10
                                    p-3 text-left no-underline
                                    transition-colors
                                    hover:border-signal
                                    hover:bg-signal/5
                                    focus-visible:border-signal
                                    focus-visible:outline-none
                                "
                            >
                                <div>
                                    <p className="text-sm text-white group-hover:text-signal">
                                        {name}
                                    </p>

                                    <p className="mt-1 text-[10px] text-white/50">
                                        {description}
                                    </p>
                                </div>

                                <span
                                    aria-hidden="true"
                                    className="text-signal"
                                >
                                    →
                                </span>
                            </a>
                        )
                    )}
                </nav>

                <footer className="shrink-0 border-t border-white/10 px-4 py-2 text-[10px] text-signal">
                    DEVELOPER WORLD / NAVIGATION
                </footer>

            </div>
        </InteractiveScreen>
    );
}
