"use client";

import { useEffect, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { PerspectiveCamera, type Vector3Tuple } from "three";

interface PointerControlsProps {
    target: Vector3Tuple;
}

export default function PointerControls({
    target,
}: PointerControlsProps) {
    const controls = useRef<OrbitControlsImpl>(null);
    const camera = useThree((state) => state.camera);

    useEffect(() => {
        if (process.env.NODE_ENV !== "development") return;

        async function handleKeyDown(event: KeyboardEvent) {
            if (event.repeat) return;
            if (event.ctrlKey || event.metaKey || event.altKey) return;

            if (
                event.target instanceof HTMLElement &&
                (event.target.isContentEditable ||
                    ["INPUT", "TEXTAREA", "SELECT"].includes(
                        event.target.tagName
                    ))
            ) {
                return;
            }

            const key = event.key.toLowerCase();

            if (key !== "p" && key !== "c") return;
            if (!controls.current) return;
            if (!(camera instanceof PerspectiveCamera)) return;

            const round = (value: number) =>
                Number(value.toFixed(3));

            const view = {
                position: camera.position.toArray().map(round),
                target: controls.current.target.toArray().map(round),
                fov: round(camera.fov),
                duration: 2.5,
                ease: "power2.inOut",
            };

            const output = JSON.stringify(view, null, 4);

            console.log("Camera View:", output);

            if (key === "c") {
                try {
                    await navigator.clipboard.writeText(output);
                    console.log("Camera configuration copied.");
                } catch {
                    console.warn("Copy failed. Use the console output.");
                }
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [camera]);

    return (
        <OrbitControls
            ref={controls}
            makeDefault
            target={target}
            enableDamping
            dampingFactor={0.08}
            enabled={process.env.NODE_ENV !== 'production'}
            enableZoom
            enablePan
            enableRotate
        />
    );
}
