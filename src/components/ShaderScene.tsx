import { OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useState } from "react";
import Intro from "./Intro";
import ShaderFigure from "./ShaderFigure";

export default function ShaderScene() {
  const [isShowIntro, setShowIntro] = useState(true);

  const handleCloseIntro = () => {
    setShowIntro(false);
  };

  return (
    <div className="relative h-full">
      {isShowIntro && (
        <Intro onClose={handleCloseIntro}>Tu bedzie shader</Intro>
      )}
      <Canvas camera={{ position: [1.0, 1.0, 1.0] }}>
        <OrbitControls />
        <axesHelper args={[10]} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <ShaderFigure />
      </Canvas>
    </div>
  );
}
