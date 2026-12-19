import {
    Float32BufferAttribute,
    Vector3,
    type Mesh,
} from "three";

export type ScreenAxis = "x" | "z";

export function createScreenUV(
    mesh: Mesh,
    axis: ScreenAxis = "x"
) {
    mesh.updateWorldMatrix(true, false);

    const geometry = mesh.geometry.clone();
    const position = geometry.getAttribute("position");

    const point = new Vector3();

    let minU = Infinity;
    let maxU = -Infinity;
    let minV = Infinity;
    let maxV = -Infinity;

    // Calculate screen bounds in world coordinates.
    for (let i = 0; i < position.count; i++) {
        point.fromBufferAttribute(position, i);
        point.applyMatrix4(mesh.matrixWorld);

        minU = Math.min(minU, point[axis]);
        maxU = Math.max(maxU, point[axis]);

        minV = Math.min(minV, point.y);
        maxV = Math.max(maxV, point.y);
    }

    const width = Math.max(maxU - minU, 0.0001);
    const height = Math.max(maxV - minV, 0.0001);

    const uvs = new Float32Array(position.count * 2);

    // Generate UV coordinates along the selected axis.
    for (let i = 0; i < position.count; i++) {
        point.fromBufferAttribute(position, i);
        point.applyMatrix4(mesh.matrixWorld);

        uvs[i * 2] = (point[axis] - minU) / width;
        uvs[i * 2 + 1] = 1 - (point.y - minV) / height;
    }

    geometry.setAttribute(
        "uv",
        new Float32BufferAttribute(uvs, 2)
    );

    return geometry;
}
