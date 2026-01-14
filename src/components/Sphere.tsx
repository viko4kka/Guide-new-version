import { useRef } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { Mesh } from "three";

type SphereProps = ThreeElements["mesh"] & {
  color?: string;
  animate?: boolean;
  xSpeed?: number;
  ySpeed?: number;
  zSpeed?: number;
};

export default function Sphere({
  color = "white",
  animate = false,
  xSpeed = 0,
  ySpeed = 0,
  zSpeed = 0,
  ...props
}: SphereProps) {
  const ref = useRef<Mesh>(null!);

  useFrame(() => {
    if (animate && ref.current) {
      ref.current.rotation.x += xSpeed;
      ref.current.rotation.y += ySpeed;
      ref.current.rotation.z += zSpeed;
    }
  });

  return (
    <mesh ref={ref} {...props}>
      <sphereGeometry args={[2, 32, 32]} />
      <meshBasicMaterial color={color} wireframe />
    </mesh>
  );
}
