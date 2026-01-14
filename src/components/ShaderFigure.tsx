import { useMemo, useRef } from "react";
import fragmentShader from "../shader/fragmentShader.glsl?raw";
import vertexShader from "../shader/vertexShader.glsl?raw";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

export default function ShaderFigure() {
  const refShader = useRef<THREE.Mesh>(null!);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0.0 },
      uColor: { value: new THREE.Color(0x0066ff) },
      uLightDirection: { value: new THREE.Vector3(1, 1, 1) },
      uShininess: { value: 32.0 },
    }),
    [],
  );
  useFrame((state) => {
    uniforms.uTime.value = state.clock.getElapsedTime();
  });

  return (
    <mesh ref={refShader} position={[0, 0, 0]} scale={1.5}>
      <icosahedronGeometry args={[1, 300]} />
      <shaderMaterial
        fragmentShader={fragmentShader}
        vertexShader={vertexShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}
