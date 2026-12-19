"use client";

import { Environment } from "@react-three/drei";
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import type { PointLight } from "three";


export default function Lighting() {

    const accentLight = useRef<PointLight>(null);

    useFrame(({ clock }) => {
        if (!accentLight.current) return;

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            accentLight.current.intensity = 3;
            return;
        }

        const time = clock.getElapsedTime();

        accentLight.current.intensity =
            3 +
            Math.sin(time * 1.4) * 0.12 +
            Math.sin(time * 2.1) * 0.08;
    });

    return (
        <>
            <Environment
                files="/environment/modern_buildings_night_1k.hdr"
                background
                environmentIntensity={0.1}
                backgroundIntensity={0.15}
            />

            <ambientLight intensity={0.12} />

            <hemisphereLight
                args={["#a6b8d0", "#18191c", 0.2]}
            />

            {/* Soft frontal illumination */}
            <pointLight
                position={[0, 2.1, 2.2]}
                color="#c5d4ed"
                intensity={6}
                distance={9}
                decay={2}
            />

            {/* Infrastructure accent */}
            <pointLight
                ref={accentLight}
                position={[-2.8, 1.9, -0.5]}
                color="#9975ff"
                intensity={3}
                distance={5}
                decay={2}
            />

            {/* Right wall illumination */}
            <pointLight
                position={[2.7, 1.8, 0.5]}
                color="#8daac8"
                intensity={3}
                distance={5}
                decay={2}
            />

            {/* Workstation focal point */}
            <pointLight
                position={[0, 1.8, -1.5]}
                color="#ffd3a0"
                intensity={5}
                distance={4}
                decay={2}
            />
        </>
    );
}
