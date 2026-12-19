"use client";

import { useState } from "react";
import type { Group } from "three";

import InteractiveScreen from "./interactive-screen";
import { EXPERIENCE } from "../../data/experience";
import { useThree } from "@react-three/fiber";
import { getCameraViewport } from "../hooks/use-responsive-camera";

interface ExperienceScreenProps {
    scene: Group;
    active: boolean;
}

function formatDate(value: string | null) {
    if (!value) return "Present";

    return new Intl.DateTimeFormat("en", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
    }).format(new Date(`${value}-01T00:00:00Z`));
}

export default function ExperienceScreen({
    scene,
    active,
}: ExperienceScreenProps) {
    const { width, height } = useThree(
        (state) => state.size
    );

    const viewport = getCameraViewport(width, height);

    const pixelWidth =
        viewport === "mobile"
            ? 190
            : viewport === "mobileLandscape"
                ? 240
                : 320;


    const [selectedId, setSelectedId] = useState(
        EXPERIENCE[0]?.id ?? ""
    );

    const selected =
        EXPERIENCE.find(
            (experience) => experience.id === selectedId
        ) ?? EXPERIENCE[0];

    if (!selected) return null;

    return (
        <>
            {/* Left rack — Experience navigation */}
            <InteractiveScreen
                scene={scene}
                name="Backend_Rack"
                active={active}
                inset={0.86}
                pixelWidth={pixelWidth}
                offset={0.012}
                enterDelay={1200}
            >
                <div className="flex h-full min-h-0 flex-col border border-signal/30 bg-[#090f15] font-mono">

                    <header className="shrink-0 border-b border-white/10 bg-[#121b24] px-4 py-3">
                        <h2 className="text-sm text-signal">
                            Career history
                        </h2>
                    </header>

                    <nav
                        aria-label="Career history"
                        className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain p-3"
                    >
                        {EXPERIENCE.map((experience) => {
                            const isSelected =
                                selectedId === experience.id;

                            return (
                                <button
                                    key={experience.id}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() =>
                                        setSelectedId(experience.id)
                                    }
                                    className={`
                                        w-full cursor-pointer border
                                        p-3 text-left transition-colors
                                        ${isSelected
                                            ? "border-signal/50 bg-signal/10"
                                            : "border-white/10 hover:bg-white/5"
                                        }
                                    `}
                                >
                                    <h3
                                        className={`
                                            text-sm font-medium
                                            ${isSelected
                                                ? "text-signal"
                                                : "text-white"
                                            }
                                        `}
                                    >
                                        {experience.company}
                                    </h3>

                                    <p className="mt-2 text-xs text-white/70">
                                        {experience.role}
                                    </p>

                                    <p className="mt-2 text-[10px] text-white/50">
                                        {formatDate(experience.startDate)}
                                        {" — "}
                                        {formatDate(experience.endDate)}
                                    </p>
                                </button>
                            );
                        })}
                    </nav>

                </div>
            </InteractiveScreen>

            {/* Right rack — Selected experience */}
            <InteractiveScreen
                scene={scene}
                name="Backend_Rack_Secondary"
                active={active}
                inset={0.86}
                pixelWidth={pixelWidth}
                offset={0.012}
                enterDelay={1450}
            >
                <div className="flex h-full min-h-0 flex-col border border-signal/30 bg-[#090f15] font-mono">

                    <header className="shrink-0 border-b border-white/10 bg-[#121b24] px-4 py-3">
                        <h2 className="text-sm text-signal">
                            Role details
                        </h2>
                    </header>

                    <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-4">

                        <section className="space-y-2">
                            <h2 className="text-xl font-semibold text-white">
                                {selected.role}
                            </h2>

                            <p className="text-sm text-signal">
                                {selected.company}
                            </p>

                            <p className="text-xs text-white/50">
                                {formatDate(selected.startDate)}
                                {" — "}
                                {formatDate(selected.endDate)}
                            </p>

                            <p className="text-xs leading-relaxed text-white/70">
                                {selected.summary}
                            </p>
                        </section>

                        <section className="space-y-3 border-t border-white/10 pt-4">
                            <h3 className="text-sm text-signal">
                                Responsibilities
                            </h3>

                            <ul className="space-y-3">
                                {selected.responsibilities.map(
                                    (responsibility) => (
                                        <li
                                            key={responsibility}
                                            className="flex gap-2 text-xs leading-relaxed text-white/80"
                                        >
                                            <span className="text-signal">
                                                →
                                            </span>

                                            {responsibility}
                                        </li>
                                    )
                                )}
                            </ul>
                        </section>

                        <section className="space-y-3 border-t border-white/10 pt-4">
                            <h3 className="text-sm text-signal">
                                Technology stack
                            </h3>

                            <div className="flex flex-wrap gap-2">
                                {selected.technologies.map(
                                    (technology) => (
                                        <span
                                            key={technology}
                                            className="border border-signal/20 bg-signal/5 px-3 py-2 text-xs text-signal"
                                        >
                                            {technology}
                                        </span>
                                    )
                                )}
                            </div>
                        </section>

                    </div>
                </div>
            </InteractiveScreen>
        </>
    );
}
