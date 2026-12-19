"use client";

import { useEffect, useRef, type ComponentRef } from "react";
import { useThree } from "@react-three/fiber";
import type { OrbitControls } from "@react-three/drei";
import { PerspectiveCamera } from "three";
import gsap from "gsap";

import {
    CAMERA_VIEWS,
    type CameraViewName,
} from "../config/camera-views";

import { useResponsiveCamera } from "../hooks/use-responsive-camera";

interface CameraControllerProps {
    view: CameraViewName;
}

type Controls = ComponentRef<typeof OrbitControls>;

export default function CameraController({
    view,
}: CameraControllerProps) {
    const camera = useThree((state) => state.camera);
    const controls = useThree(
        (state) => state.controls
    ) as Controls | null;

    const config = useResponsiveCamera(CAMERA_VIEWS[view]);
    const initialized = useRef(false);

    const [px, py, pz] = config.position;
    const [tx, ty, tz] = config.target;

    const fov = config.fov ?? 55;
    const duration = config.duration ?? 2;
    const ease = config.ease ?? "power2.inOut";

    useEffect(() => {
        if (!controls || !(camera instanceof PerspectiveCamera)) {
            return;
        }

        const reducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (!initialized.current || reducedMotion) {
            camera.position.set(px, py, pz);
            controls.target.set(tx, ty, tz);

            camera.fov = fov;
            camera.updateProjectionMatrix();
            controls.update();

            initialized.current = true;
            return;
        }

        const previouslyEnabled = controls.enabled;
        controls.enabled = false;

        const timeline = gsap.timeline({
            defaults: {
                duration,
                ease,
            },
            onUpdate: () => {
                camera.updateProjectionMatrix();
                controls.update();
            },
            onComplete: () => {
                controls.enabled = previouslyEnabled;
            },
        });

        timeline.to(
            camera.position,
            { x: px, y: py, z: pz },
            0
        );

        timeline.to(
            controls.target,
            { x: tx, y: ty, z: tz },
            0
        );

        timeline.to(camera, { fov }, 0);

        return () => {
            timeline.kill();
            controls.enabled = previouslyEnabled;
        };
    }, [
        camera,
        controls,
        px,
        py,
        pz,
        tx,
        ty,
        tz,
        fov,
        duration,
        ease,
    ]);

    return null;
}
