import { Mesh, MeshPhysicalMaterial, type Object3D } from "three";

/**
 * Replace physically transmissive materials with alpha-blended glass.
 *
 * In three.js, a single visible material with `transmission > 0` makes
 * the renderer draw every opaque object a second time, into a
 * full-resolution multisampled render target with mipmaps, on every
 * frame. The scene's only transmissive material is a small dark glass
 * cover on the data terminal, so that pass costs far more than the
 * effect adds.
 *
 * Three.js tints transmitted light by the base color, so a dark glass
 * lets roughly `average(baseColor)` of the background through. Alpha
 * blending with `opacity = 1 - average(baseColor)` gives the same
 * amount of background, and keeps the color, roughness and environment
 * reflections unchanged.
 */
export function replaceTransmissiveMaterials(root: Object3D) {
    const replaced = new Set<MeshPhysicalMaterial>();

    root.traverse((object) => {
        if (!(object instanceof Mesh)) return;

        const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];

        for (const material of materials) {
            if (
                !(material instanceof MeshPhysicalMaterial) ||
                material.transmission <= 0 ||
                replaced.has(material)
            ) {
                continue;
            }

            const { r, g, b } = material.color;
            const passthrough = (r + g + b) / 3;

            // Clamped so a light-tinted glass still reads as a surface.
            const opacity = Math.min(
                1,
                Math.max(0.15, 1 - passthrough * material.transmission)
            );

            material.transmission = 0;
            material.transparent = true;
            material.opacity = opacity;
            material.needsUpdate = true;

            replaced.add(material);
        }
    });

    return replaced.size;
}
