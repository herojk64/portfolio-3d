import type { WebGLRenderer } from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

import { BASIS_TRANSCODER_PATH } from "../config/assets";

/**
 * KTX2Loader picks a GPU texture format (ASTC, BC7, ETC2, BC1/3, ...)
 * from the WebGL extensions available, through `detectSupport(renderer)`.
 * The model is parsed before the <Canvas> and its renderer exist, so the
 * supported formats come from a short-lived probe context on the same
 * device, which is released as soon as it has been queried.
 *
 * Only `extensions.has` / `extensions.get` are read by
 * KTX2Loader.detectSupport for a WebGL renderer (three r187).
 */
function detectCompressedTextureSupport(ktx2Loader: KTX2Loader) {
    const canvas = document.createElement("canvas");

    // Same power preference as R3F's renderer, so dual-GPU systems
    // report the formats of the GPU that will render the scene.
    const gl = canvas.getContext("webgl2", {
        powerPreference: "high-performance",
    });

    const supported = new Set(gl?.getSupportedExtensions() ?? []);

    const probe = {
        extensions: {
            has: (name: string) => supported.has(name),
            get: (name: string) => gl?.getExtension(name) ?? null,
        },
    };

    // Without any compressed format, KTX2Loader transcodes to
    // uncompressed RGBA8, which every device can display.
    ktx2Loader.detectSupport(probe as unknown as WebGLRenderer);

    gl?.getExtension("WEBGL_lose_context")?.loseContext();
}

/**
 * A GLTFLoader that can read KTX2 (Basis Universal) textures and
 * EXT_meshopt_compression geometry. The Basis transcoder download starts
 * immediately, so it overlaps the model download. Call `dispose()` once
 * parsing is finished to stop the transcoder workers.
 */
export function createModelLoader() {
    const ktx2Loader = new KTX2Loader().setTranscoderPath(
        BASIS_TRANSCODER_PATH
    );

    detectCompressedTextureSupport(ktx2Loader);

    // Fetches the transcoder and starts its workers in the background;
    // parsing waits for the same promise. Errors surface when parsing.
    ktx2Loader.init().catch(() => {});

    const loader = new GLTFLoader()
        .setKTX2Loader(ktx2Loader)
        .setMeshoptDecoder(MeshoptDecoder);

    return {
        loader,
        dispose: () => ktx2Loader.dispose(),
    };
}
