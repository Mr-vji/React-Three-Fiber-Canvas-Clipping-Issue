"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, OrbitControls } from "@react-three/drei";
import NumTag from "../three/NumTag";
import { Physics } from "@react-three/rapier";

export default function HeroScene() {
   return (
      <Canvas
         dpr={[1, 2]}
         camera={{
            position: [0, 0, 8],
            fov: 36,
            near: 0.1,
            far: 100,
         }}
         gl={{
            antialias: true,
            alpha: true,
         }}
         style={{
            width: "100%",
            height: "100%",
            display: "block",
         }}
      >
         <Environment preset="city" />
         <Physics interpolate gravity={[0, -40, 0]} timeStep={1 / 60}>
            <NumTag
               modelPath="./models/22.glb"
               bandTexturePath="texture/image.png"
               modelScale={3.5}
               modelPosition={[0, 0.4, 0]}
               rotation={[0, -Math.PI / 2 - 2, 0]}
            />
         </Physics>
      </Canvas>
   );
}
