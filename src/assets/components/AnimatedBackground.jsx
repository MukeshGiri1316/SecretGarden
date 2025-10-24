import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import { useRef, useMemo } from "react";

function Stars() {
    const ref = useRef();
    const sphere = useMemo(() => {
        const positions = new Float32Array(5000 * 3);
        for (let i = 0; i < 5000; i++) {
            const r = Math.random() * 10;
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);
            positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
            positions[i * 3 + 2] = r * Math.cos(phi);
        }
        return positions;
    }, []);

    useFrame((state, delta) => {
        ref.current.rotation.x -= delta / 20;
        ref.current.rotation.y -= delta / 25;
    });

    return (
        <Points ref={ref} positions={sphere} stride={3} frustumCulled>
            <PointMaterial
                transparent
                color="var(--secondary)"
                size={0.03}
                sizeAttenuation
                depthWrite={false}
            />
        </Points>
    );
}

export default function AnimatedBackground() {
    return (
        <Canvas camera={{ position: [0, 0, 10] }}>
            <Stars />
        </Canvas>
    );
}
