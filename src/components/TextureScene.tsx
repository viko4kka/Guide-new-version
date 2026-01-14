import { GizmoHelper, GizmoViewport, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import BoxWithTexture from "./BoxWithTexture";
import { useState } from "react";
import Intro from "./Intro";

export default function TextureScene() {
  const [isShowIntro, setShowIntro] = useState(true);

  const handleCloseIntro = () => {
    setShowIntro(false);
  };

  return (
    <div className="relative h-full">
      {isShowIntro && (
        <Intro onClose={handleCloseIntro}>
          Teksturowanie w Three.js działa na takiej zasadzie, że do powierzchni
          obiektu przypisuje się obraz w formie tekstury. W R3F można to zrobić
          za pomocą hooka <strong>useTexture</strong>, który wczytuje plik
          graficzny(np.jpg, png) i przekazuje go do materiału.
          <br></br>Teksturę można nałożyć na cały obiekt jednocześnie albo, jak
          w tym przykładzie, użyć kilku różnych obrazów — po jednym na każdą
          ścianę sześcianu. Dzięki temu można dokładnie kontrolować wygląd
          każdej części modelu i uzyskać bardziej złożone efekty wizualne.
        </Intro>
      )}
      <Canvas>
        <GizmoHelper>
          <GizmoViewport />
        </GizmoHelper>
        <OrbitControls />
        <axesHelper args={[10]} />
        {/* <gridHelper args={[20, 20]} /> */}

        <BoxWithTexture position={[0, 1, 0]} />
      </Canvas>
    </div>
  );
}
