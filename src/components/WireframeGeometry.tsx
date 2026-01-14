import type { ThreeElements } from "@react-three/fiber";
import { useControls } from "leva";

export default function WireframeGeometry(props: ThreeElements["mesh"]) {
  const {
    color,
    width,
    height,
    depth,
    widthSegments,
    heightSegments,
    depthSegments,
  } = useControls({
    color: "#00ff00",
    width: { value: 2, min: 0.1, max: 10, step: 0.1 },
    height: { value: 4, min: 0.1, max: 10, step: 0.1 },
    depth: { value: 3, min: 0.1, max: 10, step: 0.1 },
    widthSegments: { value: 7, min: 1, max: 20, step: 1 },
    heightSegments: { value: 7, min: 1, max: 20, step: 1 },
    depthSegments: { value: 7, min: 1, max: 20, step: 1 },
  });
  return (
    <mesh {...props}>
      <boxGeometry
        args={[
          width,
          height,
          depth,
          widthSegments,
          heightSegments,
          depthSegments,
        ]}
      />
      <meshBasicMaterial wireframe color={color} />
    </mesh>
  );
}
