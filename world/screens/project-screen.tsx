"use client";

import { useState } from "react";
import {
    ArrowLeft,
    ChevronRight,
    ExternalLink,
    Folder,
    Code2,
} from "lucide-react";


import type { Group } from "three";

import InteractiveScreen from "./interactive-screen";
import { PROJECTS } from "../../data/projects";

interface ProjectScreenProps {
    scene: Group;
    active: boolean;
}

export default function ProjectScreen({
    scene,
    active,
}: ProjectScreenProps) {
    const [selectedSlug, setSelectedSlug] =
        useState<string | null>(null);

    const selected = PROJECTS.find(
        (project) => project.slug === selectedSlug
    );

    return (

        <InteractiveScreen
            scene={scene}
            name="data_terminal_fittings_lod1_2"
            active={active}
            pixelWidth={320}
            inset={0.90}
            offset={0.0015}
            yaw={(-25 * Math.PI) / 180}
            surfaceAligned
            enterDelay={1400}
        >
            <div className="flex h-full min-h-0 flex-col border border-signal/30 bg-[#090f15] font-mono">

                {/* Terminal header */}
                <header className="flex shrink-0 items-center gap-3 border-b border-white/10 bg-[#121b24] px-3 py-3">
                    {selected && (
                        <button
                            type="button"
                            aria-label="Back to project list"
                            onClick={() => setSelectedSlug(null)}
                            className="cursor-pointer text-signal"
                        >
                            <ArrowLeft size={16} />
                        </button>
                    )}

                    <span className="text-xs text-signal">
                        {selected
                            ? "Project record"
                            : "Project Explorer"}
                    </span>
                </header>

                {/* Terminal content */}

                <div
                    key={selectedSlug ?? "projects"}
                    data-screen-scroll
                    className="
        min-h-0 flex-1 overflow-y-auto
        overscroll-contain touch-pan-y p-3
        scrollbar-thin
        scrollbar-thumb-white/20
        scrollbar-track-transparent
    "
                >
                    {!selected ? (
                        <div className="space-y-2">
                            {PROJECTS.map((project) => (
                                <button
                                    key={project.slug}
                                    type="button"
                                    onClick={() =>
                                        setSelectedSlug(project.slug)
                                    }
                                    className="
                                        group flex w-full cursor-pointer
                                        items-center gap-3 border
                                        border-white/10 p-3 text-left
                                        transition-colors
                                        hover:border-signal/50
                                        hover:bg-signal/5
                                    "
                                >
                                    <Folder
                                        size={18}
                                        className="shrink-0 text-signal"
                                    />

                                    <div className="min-w-0 flex-1">
                                        <h3 className="text-xs font-medium text-white group-hover:text-signal">
                                            {project.title}
                                        </h3>

                                        <p className="mt-1 text-[10px] capitalize text-white/50">
                                            {project.category} project
                                        </p>
                                    </div>

                                    <ChevronRight
                                        size={14}
                                        className="shrink-0 text-signal/50"
                                    />
                                </button>
                            ))}
                        </div>
                    ) : (
                        <div className="space-y-4">

                            <section className="space-y-2">
                                <h2 className="text-lg font-semibold text-white">
                                    {selected.title}
                                </h2>

                                {selected.status && (
                                    <span className="text-xs capitalize text-signal">
                                        {selected.status.replaceAll("-", " ")}
                                    </span>
                                )}

                                <p className="text-xs leading-relaxed text-white/70">
                                    {selected.description}
                                </p>
                            </section>

                            <section className="space-y-2 border-t border-white/10 pt-3">
                                <h3 className="text-xs text-signal">
                                    Highlights
                                </h3>

                                <ul className="space-y-2">
                                    {selected.highlights.map(
                                        (highlight) => (
                                            <li
                                                key={highlight}
                                                className="flex gap-2 text-xs leading-relaxed text-white/80"
                                            >
                                                <span className="text-signal">
                                                    →
                                                </span>

                                                {highlight}
                                            </li>
                                        )
                                    )}
                                </ul>
                            </section>

                            <section className="space-y-2 border-t border-white/10 pt-3">
                                <h3 className="text-xs text-signal">
                                    Technology stack
                                </h3>

                                <div className="flex flex-wrap gap-2">
                                    {selected.technologies.map(
                                        (technology) => (
                                            <span
                                                key={technology}
                                                className="border border-signal/20 bg-signal/5 px-2 py-1 text-[10px] text-signal"
                                            >
                                                {technology}
                                            </span>
                                        )
                                    )}
                                </div>
                            </section>

                            {selected.repository && (
                                <a
                                    href={selected.repository}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 border border-white/15 p-3 text-xs text-white hover:border-signal hover:text-signal"
                                >

                                    <Code2 size={14} />

                                    Source repository
                                    <ExternalLink
                                        size={12}
                                        className="ml-auto"
                                    />
                                </a>
                            )}

                            {selected.website && (
                                <a
                                    href={selected.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 border border-white/15 p-3 text-xs text-white hover:border-signal hover:text-signal"
                                >
                                    <ExternalLink size={14} />
                                    Visit project
                                </a>
                            )}
                        </div>
                    )}
                </div>

                {/* Terminal footer */}
                <footer className="shrink-0 border-t border-white/10 px-3 py-2 text-[10px] text-signal">
                    {selected
                        ? "PROJECTS / RECORD"
                        : `${PROJECTS.length} PROJECT RECORDS`}
                </footer>

            </div>
        </InteractiveScreen>
    );
}
