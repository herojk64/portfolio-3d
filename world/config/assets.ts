// Versioned asset URLs. Change the file name (not the contents) when an
// asset is regenerated so long-lived caches never serve a stale copy.

// Source chain (each earlier file is kept unchanged):
//   developer-world.glb     original export
//   developer-world.v2.glb  gltf-transform dedup
//   developer-world.v3.glb  KTX2 textures (UASTC data/normal maps and
//                           detail-sensitive color maps, ETC1S other
//                           color maps) and lossless EXT_meshopt_compression
export const MODEL_URL = "/models/developer-world.v3.glb";

// Basis Universal transcoder for KTX2 textures, copied byte-for-byte from
// node_modules/three/examples/jsm/libs/basis/. It must match the installed
// three.js version: when upgrading three, copy the new files into a folder
// named after the new release and update this path.
export const BASIS_TRANSCODER_PATH = "/decoders/basis-r187/";

export const ENVIRONMENT_URL =
    "/environment/modern_buildings_night_1k.hdr";
