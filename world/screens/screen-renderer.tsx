"use client";

import { useLayoutEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
    CanvasTexture,
    LinearFilter,
    Mesh,
    MeshBasicMaterial,
    SRGBColorSpace,
    type Group,
} from "three";

import { createScreenUV } from "./screen-uv";
import { drawScreen, type ScreenType } from "./screen-content";

interface ScreenRendererProps {
    scene: Group;
}

const SCREEN_CONFIG: Record<string, ScreenType> = {
    screen: "editor",
    screen001: "metrics",
    screen002: "terminal",
};

interface AnimatedScreen {
    context: CanvasRenderingContext2D;
    texture: CanvasTexture;
    type: ScreenType;
}

export default function ScreenRenderer({
    scene,
}: ScreenRendererProps) {
    const screens = useRef<AnimatedScreen[]>([]);
    const elapsed = useRef(0);
    const accumulator = useRef(0);
    const reducedMotion = useRef(false);

    useLayoutEffect(() => {
        const cleanup: (() => void)[] = [];

        const media = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const handleMotionPreference = () => {
            reducedMotion.current = media.matches;
        };

        handleMotionPreference();

        media.addEventListener("change", handleMotionPreference);

        Object.entries(SCREEN_CONFIG).forEach(([name, type]) => {
            const mesh = scene.getObjectByName(name);

            if (!(mesh instanceof Mesh)) {
                console.warn(`[ScreenRenderer] Missing mesh: ${name}`);
                return;
            }

            const canvas = document.createElement("canvas");

            canvas.width = 512;
            canvas.height = 288;

            const context = canvas.getContext("2d");

            if (!context) return;

            drawScreen(context, type, 5);

            const texture = new CanvasTexture(canvas);

            texture.colorSpace = SRGBColorSpace;
            texture.flipY = false;
            texture.generateMipmaps = false;
            texture.minFilter = LinearFilter;
            texture.magFilter = LinearFilter;

            // Preserve the original mesh resources.
            const originalMaterial = mesh.material;
            const originalGeometry = mesh.geometry;

            // Generate planar UV coordinates.
            const screenGeometry = createScreenUV(mesh);

            const material = new MeshBasicMaterial({
                map: texture,
                toneMapped: false,
            });

            // Apply animated screen geometry and material.
            mesh.geometry = screenGeometry;
            mesh.material = material;

            screens.current.push({
                context,
                texture,
                type,
            });

            // Restore original resources on unmount.
            cleanup.push(() => {
                mesh.material = originalMaterial;
                mesh.geometry = originalGeometry;

                screenGeometry.dispose();
                material.dispose();
                texture.dispose();
            });

            console.log(`[ScreenRenderer] ${name} → ${type}`);
        });

        return () => {
            media.removeEventListener(
                "change",
                handleMotionPreference
            );

            cleanup.forEach((dispose) => dispose());

            screens.current = [];
        };
    }, [scene]);

    useFrame((_, delta) => {
        if (reducedMotion.current) return;

        elapsed.current += delta;
        accumulator.current += delta;

        // Update screen textures at approximately 10 FPS.
        if (accumulator.current < 0.1) return;

        accumulator.current %= 0.1;

        screens.current.forEach(({ context, texture, type }) => {
            drawScreen(context, type, elapsed.current + 5);
            texture.needsUpdate = true;
        });
    });

    return null;
}
