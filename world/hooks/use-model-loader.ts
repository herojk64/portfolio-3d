"use client";

import { useEffect, useState } from "react";
import type { Group } from "three";
import { createModelLoader } from "../core/model-decoders";
import { replaceTransmissiveMaterials } from "../core/transmission-fallback";

type LoadingStage = "downloading" | "decoding" | "ready" | "error";

export function useModelLoader(url: string) {
    const [scene, setScene] = useState<Group | null>(null);
    const [stage, setStage] = useState<LoadingStage>("downloading");
    const [loaded, setLoaded] = useState(0);
    const [total, setTotal] = useState(0);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        async function load() {
            // Created before the download so the texture transcoder
            // is fetched in parallel with the model.
            const decoders = createModelLoader();

            try {
                setStage("downloading");
                setLoaded(0);
                setTotal(0);
                setScene(null);
                setError(null);

                const response = await fetch(url, {
                    signal: controller.signal,
                });

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                const encoding = response.headers.get("content-encoding");

                const contentLength =
                    encoding && encoding !== "identity"
                        ? 0
                        : Number(
                            response.headers.get("content-length")
                        ) || 0;

                setTotal(contentLength);

                const reader = response.body?.getReader();

                if (!reader) {
                    throw new Error("Unable to read model stream");
                }

                const chunks: Uint8Array[] = [];
                let received = 0;

                while (true) {
                    const { done, value } = await reader.read();

                    if (done) break;

                    chunks.push(value);
                    received += value.byteLength;

                    setLoaded(received);
                }

                setStage("decoding");

                const buffer = new Uint8Array(received);
                let offset = 0;

                for (const chunk of chunks) {
                    buffer.set(chunk, offset);
                    offset += chunk.byteLength;
                }

                const gltf = await decoders.loader.parseAsync(
                    buffer.buffer,
                    new URL(".", response.url).href
                );

                if (controller.signal.aborted) return;

                // Before the scene mounts, so warmup compiles the final
                // materials and the transmission pass is never created.
                replaceTransmissiveMaterials(gltf.scene);

                setScene(gltf.scene);
                setStage("ready");
            } catch (err) {
                if (controller.signal.aborted) return;

                setError(
                    err instanceof Error ? err.message : "Loading failed"
                );

                setStage("error");
            } finally {
                // Textures are transcoded during parsing; the worker
                // pool is not needed afterwards.
                decoders.dispose();
            }
        }

        void load();

        return () => controller.abort();
    }, [url]);

    const progress =
        total > 0 && loaded <= total
            ? Math.round((loaded / total) * 100)
            : null;

    return {
        scene,
        stage,
        loaded,
        total,
        progress,
        error,
    };
}
