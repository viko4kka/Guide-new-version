import type { ThreeElements } from "@react-three/fiber";

export default function LightingBox(props: ThreeElements["mesh"]) {
  return (
    <mesh {...props}>
      <boxGeometry args={[3, 3, 3]} />
      <meshStandardMaterial color="#b405b4" />
    </mesh>
  );
}
