import * as THREE from "three";
import type { ThreeElements } from "@react-three/fiber";
import { useControls } from "leva";

const vertices = new Float32Array([
  0, 3, 0, 
 -2, -2, 0,
  2, -2, 0]);

function Triangle(props: ThreeElements["mesh"]) {
  const { color } = useControls({
    color: "#2dd185",
  });

  return (
    <mesh {...props}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[vertices, 3]} />
      </bufferGeometry>
      <meshBasicMaterial color={color} side={THREE.DoubleSide} />
    </mesh>
  );
}

export default Triangle;
