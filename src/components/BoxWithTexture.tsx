import { useTexture } from "@react-three/drei";
import { type ThreeElements } from "@react-three/fiber";

export default function BoxWithTexture(props: ThreeElements["mesh"]) {
  const texture1 = useTexture("./textures/img-1.jpg");
  const texture2 = useTexture("./textures/img-2.jpg");
  const texture3 = useTexture("./textures/img-3.jpg");

  return (
    <>
      <mesh {...props}>
        <boxGeometry args={[2, 2, 2]} />
        <meshBasicMaterial attach="material-0" map={texture2} />
        <meshBasicMaterial attach="material-1" map={texture3} />
        <meshBasicMaterial attach="material-2" map={texture2} />
        <meshBasicMaterial attach="material-3" map={texture3} />
        <meshBasicMaterial attach="material-4" map={texture2} />
        <meshBasicMaterial attach="material-5" map={texture3} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshBasicMaterial map={texture1} />
      </mesh>
    </>
  );
}
