import { GizmoHelper, GizmoViewport, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import Triangle from "./Triangle";
import { useState } from "react";
import Intro from "./Intro";

export default function TriangleScene() {
  const [isShowIntro, setShowIntro] = useState(true);

  const handleCloseIntro = () => {
    setShowIntro(false);
  };

  return (
    <div className="relative h-full">
      {isShowIntro && (
        <Intro onClose={handleCloseIntro}>
          W tym przykładzie tworzymy najprostszy element w Three.js z użyciem
          React Three Fiber. Aby narysować trójkąt, definiujemy punkty jego
          wierzchołków i przypisujemy mu materiał. Materiały w Three.js
          występują w różnych rodzajach, jednak w tym przypadku używamy
          <strong> MeshBasicMaterial</strong>, który nie reaguje na oświetlenie.
        </Intro>
      )}
      <Canvas>
        <OrbitControls maxDistance={20} minDistance={0.5} />
        <GizmoHelper>
          <GizmoViewport />
        </GizmoHelper>
        <axesHelper args={[5]} />
        <gridHelper args={[20]} />
        <Triangle position={[0, 0, 0]} />
      </Canvas>
    </div>
  );
}
