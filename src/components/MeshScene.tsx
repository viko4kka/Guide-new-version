import { Canvas } from "@react-three/fiber";
import WireframeGeometry from "./WireframeGeometry";
import { GizmoHelper, GizmoViewport, OrbitControls } from "@react-three/drei";
import { useState } from "react";
import Intro from "./Intro";

export default function MeshScene() {
  const [isShowIntro, setShowIntro] = useState(true);

  const handleCloseIntro = () => {
    setShowIntro(false);
  };

  return (
    <div className="relative h-full">
      {isShowIntro && (
        <Intro onClose={handleCloseIntro}>
          W tym przykładzie pokazano, jak stworzyć model siatki w Three.js z
          użyciem R3F. Wykorzystujemy boxGeometry, która definiuje kształt
          prostopadłościanu. Jak widać, siatka modelu składa się z trójkątów -
          podstawowe elementy budujące każdą bryłę 3D. Aby uzyskać taki efekt
          siatkowy zamiast pełnych ścian, należy w materiale ustawić właściwość{" "}
          <strong>wireframe</strong> na true.
        </Intro>
      )}
      <Canvas>
        <OrbitControls maxDistance={20} minDistance={0.5} />
        <GizmoHelper>
          <GizmoViewport />
        </GizmoHelper>
        <axesHelper args={[10]} />

        <WireframeGeometry position={[0, 2, 0]} />
      </Canvas>
    </div>
  );
}
