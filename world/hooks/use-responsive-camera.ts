"use client";

import { useMemo } from "react";
import { useThree } from "@react-three/fiber";

import type {
    CameraView,
    CameraViewport,
    ResponsiveCameraView,
} from "../types/camera";

export function getCameraViewport(
    width: number,
    height: number
): CameraViewport {
    if (width <= 0 || height <= 0) {
        return "desktop";
    }

    const aspectRatio = width / height;
    const isLandscape = aspectRatio > 1;

    const shortSide = Math.min(width, height);
    const longSide = Math.max(width, height);

    // Narrow viewports and landscape phones.
    if (
        width < 768 ||
        (shortSide < 600 && longSide < 1200)
    ) {
        return isLandscape
            ? "mobileLandscape"
            : "mobile";
    }

    // Medium-sized portrait and landscape viewports.
    if (width < 1280) {
        return isLandscape
            ? "tabletLandscape"
            : "tablet";
    }

    return "desktop";
}

export function useResponsiveCamera(
    view: ResponsiveCameraView
): CameraView {
    const { width, height } = useThree(
        (state) => state.size
    );

    return useMemo(() => {
        const viewport = getCameraViewport(width, height);

        const cameraView = {
            ...view.desktop,
            ...view[viewport],
        };

        // Preserve manually configured responsive views.
        if (
            viewport === "mobile" ||
            viewport === "mobileLandscape"
        ) {
            return cameraView;
        }
        if (height <= 0 || width <= 0) {
            return cameraView;
        }

        const aspect = width / height;
        const referenceAspect = 1.89;

        const compensation = Math.max(
            1,
            referenceAspect / aspect
        );

        const originalFov = cameraView.fov ?? 55;

        const adjustedFov =
            2 *
            Math.atan(
                Math.tan((originalFov * Math.PI) / 360) *
                compensation
            ) *
            (180 / Math.PI);

        return {
            ...cameraView,
            fov: adjustedFov,
        };
    }, [view, width, height]);
}
