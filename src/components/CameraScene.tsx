import { Canvas } from "@react-three/fiber";
import { TextureFlore } from "./LightingScene";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";
import { useControls } from "leva";
import { useRef, useState } from "react";
import * as THREE from "three";
import Intro from "./Intro";

function SomeCube() {
  return (
    <mesh castShadow position={[0, 3, 0]}>
      <boxGeometry args={[5, 5, 5]} />
      <meshStandardMaterial color="green" />
    </mesh>
  );
}

function Camera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null!);

  useControls("Perspective Camera", {
    fov: {
      value: 75,
      min: 1,
      max: 150,
      step: 1,
      onChange: (v: number) => {
        if (!cameraRef.current) return;
        cameraRef.current.fov = v;
        cameraRef.current.updateProjectionMatrix();
      },
    },
    far: {
      value: 1000,
      min: 10,
      max: 180,
      step: 0.1,
      onChange: (v: number) => {
        if (!cameraRef.current) return;
        cameraRef.current.far = v;
        cameraRef.current.updateProjectionMatrix();
      },
    },
    near: {
      value: 0.1,
      min: 0.1,
      max: 50,
      step: 0.1,
      onChange: (v: number) => {
        if (!cameraRef.current) return;
        cameraRef.current.near = v;
        cameraRef.current.updateProjectionMatrix();
      },
    },
  });

  return (
    <PerspectiveCamera
      ref={cameraRef}
      makeDefault
      position={[0, 5, 10]}
      fov={75}
      near={0.1}
      far={1000}
    />
  );
}

export default function CameraScene() {
  const [isShowIntro, setShowIntro] = useState(true);

  const handleCloseIntro = () => {
    setShowIntro(false);
  };

  return (
    <div className="relative h-full">
      {isShowIntro && (
        <Intro onClose={handleCloseIntro}>
          Kamera perspektywiczna odwzorowuje sposób, w jaki widzi świat ludzkie
          oko. Obiekty bliżej kamery wydają się większe, a te dalej mniejsze.
          Najważniejsze parametry to fov, czyli kąt widzenia oraz near i far,
          które określają zakres sceny widoczny przez kamerę.
        </Intro>
      )}
      <Canvas shadows>
        <OrbitControls />
        <axesHelper args={[8]} />
        <ambientLight intensity={2} />
        <directionalLight castShadow position={[5, 10, 5]} intensity={3} />
        <TextureFlore />
        <SomeCube />
        <Camera />
      </Canvas>
    </div>
  );
}
