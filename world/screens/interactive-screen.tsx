"use client";

import {
    useCallback,
    useMemo,
    type ReactNode,
} from "react";

import { Html } from "@react-three/drei";

import {
    Box3,
    Mesh,
    Matrix4,
    Quaternion,
    Vector3,
    type Group,
} from "three";

interface InteractiveScreenProps {
    scene: Group;
    name: string;
    children: ReactNode;

    active?: boolean;
    inset?: number;
    pixelWidth?: number;
    offset?: number;
    enterDelay?: number;
    yaw?: number;
    surfaceAligned?: boolean;
}

export default function InteractiveScreen({
    scene,
    name,
    children,
    active = true,
    inset = 1,
    pixelWidth = 512,
    offset = 0.002,
    enterDelay = 0,
    yaw = 0,
    surfaceAligned = false,
}: InteractiveScreenProps) {
    const screen = useMemo(() => {
        const object = scene.getObjectByName(name);

        if (!object) {
            console.warn(
                `[InteractiveScreen] Missing object: ${name}`
            );

            return null;
        }

        object.updateWorldMatrix(true, true);

        const expectedNormal = new Vector3(
            Math.sin(yaw),
            0,
            Math.cos(yaw)
        );

        const normal = expectedNormal.clone();

        // Detect the primary surface orientation.
        if (surfaceAligned) {
            let largestArea = 0;

            const a = new Vector3();
            const b = new Vector3();
            const c = new Vector3();

            const ab = new Vector3();
            const ac = new Vector3();
            const faceNormal = new Vector3();

            object.traverse((child) => {
                if (!(child instanceof Mesh)) return;

                const geometry = child.geometry;
                const position =
                    geometry.getAttribute("position");

                const index = geometry.getIndex();

                if (!position) return;

                const count = index
                    ? index.count
                    : position.count;

                for (let i = 0; i + 2 < count; i += 3) {
                    a.fromBufferAttribute(
                        position,
                        index ? index.getX(i) : i
                    ).applyMatrix4(child.matrixWorld);

                    b.fromBufferAttribute(
                        position,
                        index ? index.getX(i + 1) : i + 1
                    ).applyMatrix4(child.matrixWorld);

                    c.fromBufferAttribute(
                        position,
                        index ? index.getX(i + 2) : i + 2
                    ).applyMatrix4(child.matrixWorld);

                    ab.subVectors(b, a);
                    ac.subVectors(c, a);

                    faceNormal.crossVectors(ab, ac);

                    const area = faceNormal.length();

                    if (area <= largestArea) continue;

                    faceNormal.normalize();

                    const alignment =
                        faceNormal.dot(expectedNormal);

                    if (Math.abs(alignment) < 0.5) {
                        continue;
                    }

                    largestArea = area;

                    normal.copy(faceNormal);

                    if (alignment < 0) {
                        normal.negate();
                    }
                }
            });
        }

        const right = new Vector3(0, 1, 0)
            .cross(normal)
            .normalize();

        const up = new Vector3()
            .crossVectors(normal, right)
            .normalize();

        const rotation = new Matrix4().makeBasis(
            right,
            up,
            normal
        );

        const inverseRotation = rotation.clone().invert();

        const bounds = new Box3();

        if (!surfaceAligned && yaw === 0) {
            bounds.setFromObject(object);
        } else {
            const point = new Vector3();

            object.traverse((child) => {
                if (!(child instanceof Mesh)) return;

                const position =
                    child.geometry.getAttribute("position");

                if (!position) return;

                for (let i = 0; i < position.count; i++) {
                    point
                        .fromBufferAttribute(position, i)
                        .applyMatrix4(child.matrixWorld)
                        .applyMatrix4(inverseRotation);

                    bounds.expandByPoint(point);
                }
            });
        }

        if (bounds.isEmpty()) return null;

        const center = bounds.getCenter(new Vector3());
        const size = bounds.getSize(new Vector3());

        if (size.x <= 0 || size.y <= 0) {
            return null;
        }

        const worldWidth = size.x * inset;
        const worldHeight = size.y * inset;

        center.z = bounds.max.z + offset;
        center.applyMatrix4(rotation);

        return {
            position: center,
            quaternion:
                new Quaternion().setFromRotationMatrix(rotation),
            width: pixelWidth,
            height:
                pixelWidth * (worldHeight / worldWidth),
            scale: (worldWidth * 400) / pixelWidth,
        };
    }, [
        scene,
        name,
        inset,
        pixelWidth,
        offset,
        yaw,
        surfaceAligned,
    ]);

    // Handle scrolling before it reaches OrbitControls.
    const attachScreen = useCallback(
        (element: HTMLDivElement | null) => {
            if (!element) return;

            function handleWheel(event: WheelEvent) {
                event.stopPropagation();
                event.preventDefault();

                const target =
                    event.target instanceof Element
                        ? event.target
                        : null;

                const container =
                    target?.closest<HTMLElement>(
                        "[data-screen-scroll]"
                    ) ??
                    element?.querySelector<HTMLElement>(
                        "[data-screen-scroll]"
                    );

                if (!container) return;

                let delta = event.deltaY;

                if (event.deltaMode === 1) {
                    delta *= 16;
                } else if (event.deltaMode === 2) {
                    delta *= container.clientHeight;
                }

                container.scrollTop += delta;
            }

            element.addEventListener(
                "wheel",
                handleWheel,
                { passive: false }
            );

            return () => {
                element.removeEventListener(
                    "wheel",
                    handleWheel
                );
            };
        },
        []
    );

    if (!screen) return null;

    return (
        <Html
            transform
            position={screen.position}
            quaternion={screen.quaternion}
            distanceFactor={1}
            scale={screen.scale}
            zIndexRange={[40, 0]}
            pointerEvents={active ? "auto" : "none"}
        >
            <div
                ref={attachScreen}
                aria-hidden={!active}
                inert={!active}
                style={{
                    width: screen.width,
                    height: screen.height,
                    transitionDelay: active
                        ? `${enterDelay}ms`
                        : "0ms",
                    pointerEvents: active ? "auto" : "none",
                }}
                className={`
                    overflow-hidden bg-[#090f15] text-white
                    transition-opacity duration-700 ease-in-out
                    motion-reduce:transition-none
                    ${active ? "opacity-100" : "opacity-0"}
                `}
                onPointerDown={(event) => event.stopPropagation()}
                onPointerUp={(event) => event.stopPropagation()}
                onContextMenu={(event) => event.preventDefault()}
            >
                {children}
            </div>
        </Html>
    );
}
