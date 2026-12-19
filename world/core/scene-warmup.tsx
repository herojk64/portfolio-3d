"use client";

import { useEffect } from "react";
import { useThree } from "@react-three/fiber";

interface SceneWarmupProps {
    onReady: () => void;
    onError: (message: string) => void;
}

export default function SceneWarmup({
    onReady,
    onError,
}: SceneWarmupProps) {
    const { gl, scene, camera } = useThree();

    useEffect(() => {

        let cancelled = false;
        let frame = 0;
        let fence: WebGLSync | null = null;

        const context = gl.getContext() as WebGL2RenderingContext;

        async function prepare() {
            try {
                // Compile scene shaders.
                await gl.compileAsync(scene, camera);

                if (cancelled) return;

                // Render the initial scene behind the loading screen.
                scene.updateMatrixWorld(true);
                camera.updateMatrixWorld(true);

                gl.render(scene, camera);

                // Wait for submitted GPU work to finish without
                // synchronously blocking the main thread.
                fence = context.fenceSync(
                    context.SYNC_GPU_COMMANDS_COMPLETE,
                    0
                );

                context.flush();

                if (!fence) {
                    throw new Error("Unable to initialize GPU fence");
                }

                function checkGPU() {
                    if (cancelled || !fence) return;

                    const status = context.clientWaitSync(fence, 0, 0);

                    if (status === context.TIMEOUT_EXPIRED) {
                        frame = requestAnimationFrame(checkGPU);
                        return;
                    }

                    context.deleteSync(fence);
                    fence = null;

                    if (status === context.WAIT_FAILED) {
                        onError("GPU initialization failed");
                        return;
                    }

                    frame = requestAnimationFrame(() => {
                        if (!cancelled) onReady();
                    });
                }

                frame = requestAnimationFrame(checkGPU);
            } catch (error) {
                if (!cancelled) {
                    onError(
                        error instanceof Error
                            ? error.message
                            : "Scene initialization failed"
                    );
                }
            }
        }

        frame = requestAnimationFrame(() => void prepare());

        return () => {
            cancelled = true;
            cancelAnimationFrame(frame);

            if (fence) {
                context.deleteSync(fence);
            }
        };
    }, [gl, scene, camera, onReady, onError]);

    return null;
}
