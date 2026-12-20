"use client";

import {
    Suspense,
    useCallback,
    useEffect,
    useState,
} from "react";

import { Canvas } from "@react-three/fiber";
import { useEnvironment } from "@react-three/drei";

import FoggedWindow from "./effects/fogged-window/fogged-window";
import ExperienceScreen from "./screens/experience-screen";
import ProjectScreen from "./screens/project-screen";
import WorkstationScreens from "./screens/workstation-screens";

import DeveloperRoom from "./scenes/developer-room";
import PointerControls from "./controls/pointer-controls";
import LoadingOverlay from "./components/loading-overlay";

import CameraController from "./core/camera-controller";
import SceneWarmup from "./core/scene-warmup";
import Lighting from "./core/lighting";
import AmbientMotion from "./core/ambient-motion";

import ScreenRenderer from "./screens/screen-renderer";

import { ENVIRONMENT_URL, MODEL_URL } from "./config/assets";
import { CAMERA_VIEWS } from "./config/camera-views";
import { useModelLoader } from "./hooks/use-model-loader";
import { useWorld } from "./providers/world-provider";

export default function World() {
    const initialView = CAMERA_VIEWS.entrance.desktop;

    const {
        activeView,
        navigateTo,
        isReady: renderReady,
        setReady,
    } = useWorld();

    const [entranceCompleted, setEntranceCompleted] = useState(false);

    const [renderError, setRenderError] =
        useState<string | null>(null);

    const model = useModelLoader(MODEL_URL);

    // Fetch the HDR alongside the model. <Environment> reads the same
    // loader cache, so it no longer waits for the model to finish first.
    // Client-only: runs in an effect, never during server rendering.
    useEffect(() => {
        useEnvironment.preload({ files: ENVIRONMENT_URL });
    }, []);

    const handleReady = useCallback(() => {
        setReady(true);
    }, [setReady]);

    // Execute the cinematic entrance only once.
    useEffect(() => {
        if (!renderReady || renderError || entranceCompleted) return;

        const frame = requestAnimationFrame(() => {
            setEntranceCompleted(true);

            if (activeView === "entrance") {
                navigateTo("workstation");
            }
        });

        return () => cancelAnimationFrame(frame);
    }, [
        renderReady,
        renderError,
        entranceCompleted,
        activeView,
        navigateTo,
    ]);

    const stage = renderError
        ? "error"
        : model.stage === "ready" && !renderReady
            ? "preparing"
            : model.stage;

    return (
        <div className="relative h-dvh w-full">
            <LoadingOverlay
                {...model}
                stage={stage}
                error={renderError ?? model.error}
            />

            {model.scene && (
                <Canvas
                    frameloop={renderReady ? "always" : "never"}
                    dpr={[1, 1.5]}
                    camera={{
                        position: initialView.position,
                        fov: initialView.fov,
                        near: 0.1,
                        far: 100,
                    }}
                >
                    <Suspense fallback={null}>
                        <Lighting />

                        <DeveloperRoom scene={model.scene} />

                        <AmbientMotion scene={model.scene} />

                        <ScreenRenderer scene={model.scene} />

                        {renderReady && (
                            <WorkstationScreens
                                scene={model.scene}
                                active={activeView === "workstation"}
                                onNavigate={navigateTo}
                            />
                        )}

                        {renderReady && (
                            <ExperienceScreen
                                scene={model.scene}
                                active={activeView === "experience"}
                            />
                        )}


                        {renderReady && (
                            <ProjectScreen
                                scene={model.scene}
                                active={activeView === "projects"}
                            />
                        )}


                        <FoggedWindow
                            scene={model.scene}
                            active={renderReady && activeView === "skills"}
                        />

                        <PointerControls
                            target={initialView.target}
                        />

                        <CameraController
                            view={entranceCompleted ? activeView : "entrance"}
                        />

                        {!renderReady && !renderError && (
                            <SceneWarmup
                                onReady={handleReady}
                                onError={setRenderError}
                            />
                        )}
                    </Suspense>
                </Canvas>
            )}
        </div>
    );
}
