"use client";

import type { Group } from "three";

interface DeveloperRoomProps {
    scene: Group;
}

export default function DeveloperRoom({
    scene,
}: DeveloperRoomProps) {
    return <primitive object={scene} />;
}
