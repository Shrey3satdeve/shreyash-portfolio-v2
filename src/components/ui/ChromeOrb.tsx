import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";

function Orb({ calm }: { calm: boolean }) {
    const group = useRef<THREE.Group>(null);
    const shell = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (!group.current || !shell.current) return;
        // follow the pointer gently
        const { x, y } = state.pointer;
        group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, x * 0.6, 3, delta);
        group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -y * 0.4, 3, delta);
        shell.current.rotation.y += delta * 0.08;
        shell.current.rotation.z += delta * 0.04;
    });

    return (
        <group ref={group}>
            <Float speed={calm ? 0 : 1.6} rotationIntensity={0.5} floatIntensity={0.9}>
                <mesh>
                    <icosahedronGeometry args={[1.35, 48]} />
                    <MeshDistortMaterial
                        color="#c8c8c8"
                        metalness={1}
                        roughness={0.22}
                        clearcoat={1}
                        clearcoatRoughness={0.15}
                        iridescence={0.6}
                        iridescenceIOR={1.4}
                        distort={calm ? 0.2 : 0.38}
                        speed={calm ? 0 : 1.8}
                    />
                </mesh>
            </Float>
            <mesh ref={shell} scale={1.95}>
                <icosahedronGeometry args={[1, 1]} />
                <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.07} />
            </mesh>
        </group>
    );
}

export default function ChromeOrb({ active, calm }: { active: boolean; calm: boolean }) {
    return (
        <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0, 6], fov: 42 }}
            frameloop={active && !calm ? "always" : "demand"}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            aria-hidden="true"
        >
            <ambientLight intensity={0.2} />
            <directionalLight position={[4, 4, 5]} intensity={1.5} />
            <Orb calm={calm} />
            {!calm && <Sparkles count={70} scale={[7, 5, 4]} size={2.2} speed={0.35} opacity={0.5} color="#ffffff" />}
            {/* Local studio lighting: no HDR download needed */}
            <Environment resolution={256}>
                <color attach="background" args={["#050505"]} />
                <Lightformer intensity={2.5} position={[0, 5, -4]} scale={[12, 1.2, 1]} />
                <Lightformer intensity={1.2} position={[0, -5, -4]} scale={[12, 0.6, 1]} />
                <Lightformer intensity={2} position={[-6, 1, 0]} rotation-y={Math.PI / 2} scale={[10, 0.8, 1]} />
                <Lightformer intensity={2} position={[-6, -2, 1]} rotation-y={Math.PI / 2} scale={[10, 0.4, 1]} />
                <Lightformer intensity={1.6} color="#a99bff" position={[6, 0, 0]} rotation-y={-Math.PI / 2} scale={[10, 1.5, 1]} />
                <Lightformer intensity={0.8} position={[3, 3, 5]} scale={[2, 2, 1]} />
            </Environment>
        </Canvas>
    );
}
