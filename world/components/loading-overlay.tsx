"use client";

import type { useModelLoader } from "../hooks/use-model-loader";

type ModelLoaderState = ReturnType<typeof useModelLoader>;

type LoadingOverlayProps = Omit<ModelLoaderState, "stage"> & {
    stage: ModelLoaderState["stage"] | "preparing";
};

function formatBytes(bytes: number) {
    return `${(bytes / 1024 / 1024).toFixed(2)} MB`;
}

export default function LoadingOverlay({
    stage,
    loaded,
    total,
    progress,
    error,
}: LoadingOverlayProps) {
    if (stage === "ready") return null;

    return (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-background">
            <div
                className="flex w-72 max-w-[85vw] flex-col gap-4 font-mono"
                role="status"
            >
                <div className="flex justify-between gap-2 text-xs">
                    <span className="text-muted-foreground">
                        {stage === "downloading" &&
                            "Downloading environment"}

                        {stage === "decoding" &&
                            "Decoding environment"}

                        {stage === "preparing" &&
                            "Initializing 3D environment"}

                        {stage === "error" &&
                            "Initialization failed"}
                    </span>

                    {stage === "downloading" && progress !== null && (
                        <span className="text-signal tabular-nums">
                            {progress}%
                        </span>
                    )}
                </div>

                <div className="relative h-0.5 overflow-hidden bg-muted">
                    {stage === "downloading" && progress !== null ? (
                        <div
                            className="h-full bg-signal"
                            style={{ width: `${progress}%` }}
                        />
                    ) : stage !== "error" ? (
                        <div className="h-full w-full animate-pulse bg-signal motion-reduce:animate-none" />
                    ) : (
                        <div className="h-full w-full bg-destructive" />
                    )}
                </div>

                <div className="text-xs text-muted-foreground">
                    {stage === "downloading" &&
                        `${formatBytes(loaded)}${total > 0 ? ` / ${formatBytes(total)}` : ""
                        }`}

                    {stage === "decoding" &&
                        "Preparing geometry and textures..."}

                    {stage === "preparing" &&
                        "Preparing lighting, shaders and GPU resources..."}

                    {stage === "error" && (
                        <span className="text-destructive">
                            {error}
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
}
