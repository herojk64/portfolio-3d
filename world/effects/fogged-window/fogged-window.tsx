"use client";

import {
    BACKEND_SKILLS,
    FRONTEND_SKILLS,
} from "./skills-layout";
import {
    useLayoutEffect,
    useMemo,
    useRef,
} from "react";

import { useFrame } from "@react-three/fiber";

import {
    Box3,
    Vector3,
    type Group,
    type MeshBasicMaterial,
    type Vector3Tuple,
} from "three";

import {
    createCondensationTexture,
    type HandwrittenLine,
} from "./condensation-texture";

interface WindowPane {
    position: Vector3Tuple;
    width: number;
    height: number;
}

interface FoggedWindowProps {
    scene: Group;
    active: boolean;
}

interface FogPaneProps {
    pane: WindowPane;
    lines: HandwrittenLine[];
    seed: number;
    delay: number;
    active: boolean;
}

function getWindowPanes(scene: Group): WindowPane[] {
    scene.updateWorldMatrix(true, true);

    function getBounds(name: string) {
        const object = scene.getObjectByName(name);

        if (!object) {
            console.warn(
                `[FoggedWindow] Missing frame: ${name}`
            );

            return null;
        }

        return new Box3().setFromObject(object);
    }

    const mullions = [
        getBounds("Window_Mullion_-16"),
        getBounds("Window_Mullion_0"),
        getBounds("Window_Mullion_16"),
    ];

    const horizontals = [
        getBounds("Window_Horizontal_11"),
        getBounds("Window_Horizontal_27"),
    ];

    if (
        mullions.some((box) => !box) ||
        horizontals.some((box) => !box)
    ) {
        return [];
    }

    const verticalFrames = mullions
        .filter((box): box is Box3 => box !== null)
        .sort(
            (a, b) =>
                a.getCenter(new Vector3()).x -
                b.getCenter(new Vector3()).x
        );

    const horizontalFrames = horizontals
        .filter((box): box is Box3 => box !== null)
        .sort(
            (a, b) =>
                a.getCenter(new Vector3()).y -
                b.getCenter(new Vector3()).y
        );

    const [left, middle, right] = verticalFrames;
    const [bottom, top] = horizontalFrames;

    const padding = 0.002;

    const minY = bottom.max.y + padding;
    const maxY = top.min.y - padding;

    const height = maxY - minY;

    // Keep the condensation just inside the frame.
    const z = middle.max.z - 0.004;

    function createPane(
        minX: number,
        maxX: number
    ): WindowPane {
        return {
            position: [
                (minX + maxX) / 2,
                (minY + maxY) / 2,
                z,
            ],

            width: maxX - minX,
            height,
        };
    }

    return [
        createPane(
            left.max.x + padding,
            middle.min.x - padding
        ),

        createPane(
            middle.max.x + padding,
            right.min.x - padding
        ),
    ].filter(
        (pane) => pane.width > 0 && pane.height > 0
    );
}

function FogPane({
    pane,
    lines,
    seed,
    delay,
    active,
}: FogPaneProps) {
    const material = useRef<MeshBasicMaterial>(null);

    const effect = useRef<
        ReturnType<typeof createCondensationTexture> | null
    >(null);

    const elapsed = useRef(0);
    const previousProgress = useRef(-1);
    const accumulator = useRef(0);

    const reducedMotion = useRef(false);

    const fogDuration = 1.2;
    const writingDuration = 3.5;
    const reverseSpeed = 3;

    const totalDuration =
        delay + fogDuration + writingDuration;

    useLayoutEffect(() => {
        const mat = material.current;

        if (!mat) return;

        const condensation =
            createCondensationTexture(lines, seed);

        const media = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        function updateMotionPreference() {
            reducedMotion.current = media.matches;
        }

        updateMotionPreference();

        media.addEventListener(
            "change",
            updateMotionPreference
        );

        elapsed.current = 0;
        previousProgress.current = 0;
        accumulator.current = 0;

        effect.current = condensation;

        mat.map = condensation.texture;
        mat.opacity = 0;
        mat.needsUpdate = true;

        return () => {
            media.removeEventListener(
                "change",
                updateMotionPreference
            );

            effect.current = null;

            mat.map = null;
            mat.needsUpdate = true;

            condensation.texture.dispose();
        };
    }, [lines, seed]);

    useFrame((_, delta) => {
        const mat = material.current;
        const condensation = effect.current;

        if (!mat || !condensation) return;

        if (reducedMotion.current) {
            elapsed.current = active ? totalDuration : 0;

            mat.opacity = active ? 1 : 0;

            const progress = active ? 1 : 0;

            if (previousProgress.current !== progress) {
                condensation.draw(progress);
                previousProgress.current = progress;
            }

            return;
        }

        // Advance or reverse the same animation timeline.
        const direction = active ? 1 : -reverseSpeed;

        elapsed.current = Math.max(
            0,
            Math.min(
                totalDuration,
                elapsed.current + delta * direction
            )
        );

        const time = Math.max(
            0,
            elapsed.current - delay
        );

        // Condensation opacity.
        mat.opacity = Math.min(
            1,
            time / fogDuration
        );

        // Handwriting progression.
        const progress = Math.max(
            0,
            Math.min(
                1,
                (time - fogDuration) / writingDuration
            )
        );

        if (progress === previousProgress.current) {
            return;
        }

        accumulator.current += delta;

        // Limit texture updates during animation.
        if (
            accumulator.current < 1 / 15 &&
            progress !== 0 &&
            progress !== 1
        ) {
            return;
        }

        accumulator.current = 0;

        condensation.draw(progress);

        previousProgress.current = progress;
    });

    return (
        <mesh position={pane.position}>
            <planeGeometry
                args={[pane.width, pane.height]}
            />

            <meshBasicMaterial
                ref={material}
                transparent
                opacity={0}
                depthWrite={false}
                toneMapped={false}
            />
        </mesh>
    );
}


export default function FoggedWindow({
    scene,
    active,
}: FoggedWindowProps) {
    const panes = useMemo(
        () => getWindowPanes(scene),
        [scene]
    );

    return (
        <>
            {panes.map((pane, index) => (
                <FogPane
                    key={index}
                    pane={pane}
                    lines={
                        index === 0
                            ? BACKEND_SKILLS
                            : FRONTEND_SKILLS
                    }
                    seed={index === 0 ? 42 : 84}
                    delay={index === 0 ? 1.6 : 1.9}
                    active={active}
                />
            ))}
        </>
    );
}
