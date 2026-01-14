import { GizmoHelper, GizmoViewport, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useControls } from "leva";
import { useMemo, useState } from "react";
import Sphere from "./Sphere";
import Intro from "./Intro";

export default function TransformScene() {
  const [isShowIntro, setShowIntro] = useState(true);

  const handleCloseIntro = () => {
    setShowIntro(false);
  };

  const options = useMemo(() => {
    return {
      x: { value: 0, min: 0, max: Math.PI * 2, step: 0.01 },
      y: { value: 0, min: 0, max: Math.PI * 2, step: 0.01 },
      z: { value: 0, min: 0, max: Math.PI * 2, step: 0.01 },
      visible: true,
      color: { value: "lime" },
    };
  }, []);

  const optionsB = useMemo(() => {
    return {
      xSpeed: { value: 0.01, min: 0, max: 0.1, step: 0.001 },
      ySpeed: { value: 0.01, min: 0, max: 0.1, step: 0.001 },
      zSpeed: { value: 0.01, min: 0, max: 0.1, step: 0.001 },
      visible: true,
      color: { value: "red" },
    };
  }, []);

  const A = useControls("Sphere A", options);
  const B = useControls("Sphere B", optionsB);

  return (
    <div className="relative h-full">
      {isShowIntro && (
        <Intro onClose={handleCloseIntro}>
          W tym przykładzie zaprezentowano dwie sfery, które ilustrują sposób
          działania transformacji obiektów. Pierwsza sfera (Sphere A) pozwala
          ręcznie modyfikować rotację wokół osi X, Y i Z. Druga sfera (Sphere B)
          jest animowana automatycznie. Jej rotacja zmienia się w czasie dzięki
          użyciu hooka <strong>useFrame</strong>. Hook useFrame jest wywoływany
          przy każdej klatce renderowania sceny i umożliwia wprowadzanie
          dynamicznych zmian w czasie rzeczywistym, takich jak obrót,
          przesunięcie czy skalowanie obiektów 3D. Dzięki temu można w prosty
          sposób tworzyć animacje bez potrzeby ręcznego zarządzania pętlą
          renderowania.
        </Intro>
      )}
      <Canvas>
        <GizmoHelper>
          <GizmoViewport />
        </GizmoHelper>
        <OrbitControls />
        <axesHelper args={[10]} />
        <gridHelper args={[20, 20]} />
        <Sphere
          position={[-3, 2, 0]}
          color={A.color}
          visible={A.visible}
          rotation={[A.x, A.y, A.z]}
        />
        <Sphere
          position={[3, 2, 0]}
          color={B.color}
          visible={B.visible}
          xSpeed={B.xSpeed}
          ySpeed={B.ySpeed}
          zSpeed={B.zSpeed}
          animate
        />
      </Canvas>
    </div>
  );
}
