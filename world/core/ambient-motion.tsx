"use client";

import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Mesh, MeshStandardMaterial, type Group } from "three";

interface AmbientMotionProps {
    scene: Group;
}

export default function AmbientMotion({
    scene,
}: AmbientMotionProps) {
    const materials = useRef<
        { material: MeshStandardMaterial; intensity: number }[]
    >([]);

    const elapsed = useRef(0);
    const reducedMotion = useRef(false);

    useEffect(() => {
        const media = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        reducedMotion.current = media.matches;

        const handleChange = () => {
            reducedMotion.current = media.matches;
        };

        media.addEventListener("change", handleChange);

        const cleanup: (() => void)[] = [];

        scene.traverse((object) => {
            if (!(object instanceof Mesh)) return;

            if (!/^Accent_LED_(Left|Right)$/.test(object.name)) return;

            if (!(object.material instanceof MeshStandardMaterial)) {
                return;
            }

            const original = object.material;
            const material = original.clone();

            object.material = material;

            materials.current.push({
                material,
                intensity: material.emissiveIntensity,
            });

            cleanup.push(() => {
                object.material = original;
                material.dispose();
            });

            console.log("[AmbientMotion] Animated:", object.name);
        });

        if (!materials.current.length) {
            console.warn("[AmbientMotion] LED mesh not found");
        }

        return () => {
            media.removeEventListener("change", handleChange);
            cleanup.forEach((dispose) => dispose());
            materials.current = [];
        };
    }, [scene]);

    useFrame((_, delta) => {
        elapsed.current += delta;

        const time = elapsed.current;

        materials.current.forEach(({ material, intensity }, index) => {
            const pulse = reducedMotion.current
                ? 1
                : 0.6 + Math.sin(time * 1.2 + index * 2.5) * 0.4;

            material.emissiveIntensity = intensity * pulse;
        });

    });

    return null;
}
