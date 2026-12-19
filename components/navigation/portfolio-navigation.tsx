"use client";

import { useState } from "react";
import {
    ArrowLeft,
    ArrowUpRight,
    Mail,
    X,
} from "lucide-react";

import { useWorld } from "../../world/providers/world-provider";
import { CONTACT } from "../../data/contact";

export default function PortfolioNavigation() {
    const { activeView, navigateTo, isReady } = useWorld();

    const [contactOpen, setContactOpen] = useState(false);

    if (!isReady || activeView === "entrance") {
        return null;
    }

    const isWorkstation = activeView === "workstation";

    return (
        <div className="pointer-events-none fixed inset-x-0 top-0 z-[70]">

            <div className="flex items-start justify-between p-6 md:p-10">

                {/* Return navigation */}
                {!isWorkstation ? (
                    <button
                        type="button"
                        onClick={() => {
                            setContactOpen(false);
                            navigateTo("workstation");
                        }}
                        className="
                            pointer-events-auto group flex
                            cursor-pointer items-center gap-3
                            border border-white/15 bg-black/40
                            px-4 py-3 font-mono text-xs text-white/80
                            backdrop-blur-md transition-colors
                            hover:border-signal/50 hover:text-signal
                        "
                    >
                        <ArrowLeft
                            size={16}
                            className="transition-transform group-hover:-translate-x-1"
                        />

                        Back to workstation
                    </button>
                ) : (
                    <div />
                )}

                {/* Contact */}
                <div
                    className="pointer-events-auto relative"
                    onKeyDown={(event) => {
                        if (event.key === "Escape") {
                            setContactOpen(false);
                        }
                    }}
                >
                    <button
                        type="button"
                        aria-expanded={contactOpen}
                        aria-controls="contact-panel"
                        onClick={() =>
                            setContactOpen((open) => !open)
                        }
                        className="
                            flex cursor-pointer items-center gap-3
                            border border-white/15 bg-black/40
                            px-4 py-3 font-mono text-xs
                            text-white/80 backdrop-blur-md
                            transition-colors
                            hover:border-signal/50 hover:text-signal
                        "
                    >
                        {contactOpen ? (
                            <X size={16} />
                        ) : (
                            <Mail size={16} />
                        )}

                        Contact
                    </button>

                    {contactOpen && (
                        <section
                            id="contact-panel"
                            aria-label="Contact information"
                            className="
                                absolute right-0 top-full mt-3
                                w-72 max-w-[calc(100vw-3rem)]
                                border border-white/15
                                bg-background/95 p-5
                                shadow-2xl backdrop-blur-xl
                                animate-in fade-in slide-in-from-top-2
                                duration-200
                            "
                        >
                            <h2 className="text-lg font-medium">
                                Get in touch
                            </h2>

                            <div className="mt-5 flex flex-col gap-2">
                                {CONTACT.links.map((link) => (
                                    <a
                                        key={link.id}
                                        href={link.href}
                                        target={
                                            link.id === "email"
                                                ? undefined
                                                : "_blank"
                                        }
                                        rel={
                                            link.id === "email"
                                                ? undefined
                                                : "noopener noreferrer"
                                        }
                                        className="
                                            group flex items-center
                                            justify-between gap-3
                                            border border-border
                                            px-3 py-3 text-sm
                                            transition-colors
                                            hover:border-signal
                                            hover:text-signal
                                        "
                                    >
                                        <span className="break-all">
                                            {link.id === "email"
                                                ? CONTACT.email
                                                : link.label}
                                        </span>

                                        <ArrowUpRight
                                            size={14}
                                            className="shrink-0 text-muted-foreground group-hover:text-signal"
                                        />
                                    </a>
                                ))}
                            </div>
                        </section>
                    )}
                </div>

            </div>
        </div>
    );
}
