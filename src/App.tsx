import { Navigate, Route, Routes } from "react-router";
import LightingScene from "./components/LightingScene.tsx";
import MeshScene from "./components/MeshScene.tsx";
import ShaderScene from "./components/ShaderScene.tsx";
import TextureScene from "./components/TextureScene.tsx";
import TransformScene from "./components/TransformScene.tsx";
import TriangleScene from "./components/TriangleScene.tsx";
import Layout from "./Layout.tsx";
import CameraScene from "./components/CameraScene.tsx";

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/triangle" replace />} />
          <Route path="/triangle" element={<TriangleScene />} />
          <Route path="/mesh" element={<MeshScene />} />
          <Route path="/transform" element={<TransformScene />} />
          <Route path="/lighting" element={<LightingScene />} />
          <Route path="/texturing" element={<TextureScene />} />
          <Route path="/camera" element={<CameraScene />} />
          <Route path="/shader" element={<ShaderScene />} />
        </Route>
      </Routes>
    </>
  );
}
