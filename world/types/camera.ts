import type { Vector3Tuple } from "three";

export interface CameraView {
    position: Vector3Tuple;
    target: Vector3Tuple;
    fov?: number;
    duration?: number;
    ease?: string;
}

export interface ResponsiveCameraView {
    desktop: CameraView;

    tablet?: Partial<CameraView>;
    tabletLandscape?: Partial<CameraView>;

    mobile?: Partial<CameraView>;
    mobileLandscape?: Partial<CameraView>;
}

export type CameraViewport = keyof ResponsiveCameraView;
