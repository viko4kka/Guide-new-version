import { Canvas, useLoader } from "@react-three/fiber";
import LightingBox from "./LightingBox";
import {
  GizmoHelper,
  GizmoViewport,
  OrbitControls,
  useHelper,
} from "@react-three/drei";
import { useRef, useState } from "react";
import { useControls } from "leva";
import * as THREE from "three";
import Intro from "./Intro";
import { TextureLoader } from "three";

export function TextureFlore() {
  const texture = useLoader(TextureLoader, "textures/plane.jpg");
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.magFilter = THREE.NearestFilter;
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.repeat.set(20, 20);
  return (
    <mesh receiveShadow rotation={[Math.PI / 2, 0, 0]}>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial map={texture} side={THREE.DoubleSide} />
    </mesh>
  );
}

function DirectionalLightHelper() {
  const directionalRef = useRef<THREE.DirectionalLight>(null!);

  useHelper(directionalRef, THREE.DirectionalLightHelper, 1, "yellow");

  useControls("Directional Light", {
    visible: {
      value: true,
      onChange: (v: boolean) => {
        if (directionalRef.current) directionalRef.current.visible = v;
      },
    },
    intensity: {
      value: 1,
      min: 0,
      max: 10,
    },
    posX: {
      value: 5,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (directionalRef.current) directionalRef.current.position.x = v;
      },
    },
    posY: {
      value: 5,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (directionalRef.current) directionalRef.current.position.y = v;
      },
    },
    posZ: {
      value: 5,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (directionalRef.current) directionalRef.current.position.z = v;
      },
    },
    targetX: {
      value: 0,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (directionalRef.current) {
          directionalRef.current.target.position.x = v;
          directionalRef.current.target.updateMatrixWorld();
        }
      },
    },
    targetY: {
      value: 0,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (directionalRef.current) {
          directionalRef.current.target.position.y = v;
          directionalRef.current.target.updateMatrixWorld();
        }
      },
    },
    targetZ: {
      value: 0,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (directionalRef.current) {
          directionalRef.current.target.position.z = v;
          directionalRef.current.target.updateMatrixWorld();
        }
      },
    },
    color: {
      value: "white",
      onChange: (v: string) => {
        if (directionalRef.current)
          directionalRef.current.color = new THREE.Color(v);
      },
    },
  });

  return (
    <directionalLight
      castShadow
      shadow-mapSize={[1024, 1024]}
      ref={directionalRef}
      position={[5, 5, 5]}
      intensity={10}
      color="white"
    />
  );
}

function SpotLightHelper() {
  const spotRef = useRef<THREE.SpotLight>(null!);

  useHelper(spotRef, THREE.SpotLightHelper, "cyan");

  useControls("Spot Light", {
    visible: {
      value: true,
      onChange: (v: boolean) => {
        if (spotRef.current) spotRef.current.visible = v;
      },
    },

    posX: {
      value: 5,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (spotRef.current) spotRef.current.position.x = v;
      },
    },
    posY: {
      value: 5,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (spotRef.current) spotRef.current.position.y = v;
      },
    },
    posZ: {
      value: 5,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (spotRef.current) spotRef.current.position.z = v;
      },
    },
    targetX: {
      value: 0,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (spotRef.current) {
          spotRef.current.target.position.x = v;
          spotRef.current.target.updateMatrixWorld();
        }
      },
    },
    targetY: {
      value: 0,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (spotRef.current) {
          spotRef.current.target.position.y = v;
          spotRef.current.target.updateMatrixWorld();
        }
      },
    },
    targetZ: {
      value: 0,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (spotRef.current) {
          spotRef.current.target.position.z = v;
          spotRef.current.target.updateMatrixWorld();
        }
      },
    },
    color: {
      value: "white",
      onChange: (v: string) => {
        if (spotRef.current) spotRef.current.color = new THREE.Color(v);
      },
    },
  });

  return (
    <spotLight
      castShadow
      shadow-mapSize={[1024, 1024]}
      ref={spotRef}
      position={[2, 4, 2]}
      color="white"
      intensity={100}
      penumbra={1}
      angle={Math.PI / 3}
    />
  );
}

function PointLightHelper() {
  const pointRef = useRef<THREE.PointLight>(null!);

  useHelper(pointRef, THREE.PointLightHelper, 1, "orange");

  useControls("Point Light", {
    visible: {
      value: true,
      onChange: (v: boolean) => {
        if (pointRef.current) pointRef.current.visible = v;
      },
    },

    posX: {
      value: 5,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (pointRef.current) pointRef.current.position.x = v;
      },
    },
    posY: {
      value: 5,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (pointRef.current) pointRef.current.position.y = v;
      },
    },
    posZ: {
      value: 5,
      min: -10,
      max: 10,
      step: 0.1,
      onChange: (v: number) => {
        if (pointRef.current) pointRef.current.position.z = v;
      },
    },
    intenity: {
      value: 100,
      min: 0,
      max: 200,
      step: 0.1,
      onChange: (v: number) => {
        if (pointRef.current) pointRef.current.intensity = v;
      },
    },
    distance: {
      value: 100,
      min: 0,
      max: 200,
      step: 1,
      onChange: (v: number) => {
        if (pointRef.current) pointRef.current.distance = v;
      },
    },
    color: {
      value: "white",
      onChange: (v: string) => {
        if (pointRef.current) pointRef.current.color = new THREE.Color(v);
      },
    },
  });

  return (
    <pointLight
      castShadow
      shadow-mapSize={[1024, 1024]}
      ref={pointRef}
      position={[2, 4, 2]}
      color="white"
      intensity={100}
      distance={100}
    />
  );
}

export default function LightingScene() {
  const [isShowIntro, setShowIntro] = useState(true);

  const handleCloseIntro = () => {
    setShowIntro(false);
  };

  const ambientRef = useRef<THREE.AmbientLight>(null);

  useControls("Ambient Light", {
    visible: {
      value: true,
      onChange: (v: boolean) => {
        if (ambientRef.current) ambientRef.current.visible = v;
      },
    },

    intensity: {
      value: 0.5,
      min: 0,
      max: 5,
      step: 0.1,
      onChange: (v: number) => {
        if (ambientRef.current) ambientRef.current.intensity = v;
      },
    },
    color: {
      value: "white",
      onChange: (v: string) => {
        if (ambientRef.current) ambientRef.current.color = new THREE.Color(v);
      },
    },
  });

  return (
    <div className="relative h-full">
      {isShowIntro && (
        <Intro onClose={handleCloseIntro}>
          W tym przykładzie pokazano główne rodzaje świateł dostępne w Three.js
          -{" "}
          <strong>
            AmbientLight, DirectionalLight, PointLight i SpotLight
          </strong>
          . Dzięki helperom można łatwo zobaczyć, jak każde z nich wpływa na
          scenę i w jaki sposób oświetlają obiekty.
        </Intro>
      )}
      <Canvas shadows>
        <GizmoHelper>
          <GizmoViewport />
        </GizmoHelper>
        <OrbitControls />
        <axesHelper args={[10]} />

        <TextureFlore />

        <ambientLight ref={ambientRef} intensity={0.5} color="white" />
        <DirectionalLightHelper />
        <PointLightHelper />
        <SpotLightHelper />

        <LightingBox castShadow position={[0, 2, 0]} />
      </Canvas>
    </div>
  );
}
