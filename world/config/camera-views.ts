import type { ResponsiveCameraView } from "../types/camera";

export const CAMERA_VIEWS = {
    entrance: {
        desktop: {
            position: [0, 2.303, 4.305],
            target: [0, 1.45, -1.25],
            fov: 55,
            duration: 2,
            ease: "power2.inOut",
        },
        tablet: {
            position: [0, 2.1, 4.1],
            target: [0.3, 1.3, -0.5],
            fov: 60,
        },
        mobile: {
            position: [0, 1.9, 3.5],
            target: [0, 1.3, -1.5],
            fov: 65,
        },
    },

    workstation: {
        desktop: {
            position: [0.008, 1.54, -0.782],
            target: [0.005, 1.36, -1.254],
            fov: 55,
            duration: 2.5,
            ease: "power2.inOut",
        },

        tablet: {
            position: [0.008, 1.65, -0.3],
            target: [0.005, 1.36, -1.254],
            fov: 60,
        },

        mobile: {
            position: [0.006, 1.463, -0.792],
            target: [0.005, 1.36, -1.254],
            fov: 65,
        },

        mobileLandscape: {
            position: [0.006, 1.321, -1.189],
            target: [0.005, 1.28, -1.254],
            fov: 60,
            duration: 2.5,
            ease: "power2.inOut",
        },
    },


    skills: {
        desktop: {
            position: [0.013, 2.333, -0.909],
            target: [0.013, 2.237, -1.309],
            fov: 55,
            duration: 2.5,
            ease: "power2.inOut",
        },
        tablet: {
            position: [0.013, 2.333, -0.3],
            fov: 60,
        },
        mobile: {
            position: [0.36, 2.92, 1.459],
            target: [0.013, 2.237, -1.309],
            fov: 65,
        },
    },

    experience: {
        desktop: {
            position: [-2.342, 1.473, 0.574],
            target: [-2.368, 1.181, -1.32],
            fov: 55,
            duration: 2.5,
            ease: "power2.inOut",
        },
        tablet: {
            position: [-2.342, 1.55, 1.1],
            fov: 60,
        },
        mobile: {
            position: [-2.176, 1.53, 1.401],
            target: [-2.212, 1.113, -1.312],
            fov: 55,
            duration: 2.5,
            ease: "power2.inOut",
        },
    },

    projects: {
        desktop: {
            position: [1.953, 1.595, 1.035],
            target: [2.367, 1.274, 0.063],
            fov: 60,
            duration: 2.5,
            ease: "power2.inOut",
        },
        tablet: {
            position: [1.85, 1.65, 1.35],
            fov: 60,
        },
        mobile: {
            position: [1.94, 1.584, 0.811],
            target: [2.367, 1.274, 0.063],
            fov: 65,
            duration: 2.5,
            ease: "power2.inOut",
        },
        mobileLandscape: {
            position: [2.183, 1.515, 0.443],
            target: [2.367, 1.274, 0.063],
            fov: 60,
            duration: 2.5,
            ease: "power2.inOut",
        },
    },

} satisfies Record<string, ResponsiveCameraView>;

export type CameraViewName = keyof typeof CAMERA_VIEWS;
