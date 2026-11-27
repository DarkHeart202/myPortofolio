import { useGSAP } from "@gsap/react";
import { useGLTF, useVideoTexture } from "@react-three/drei";
import gsap from "gsap";
import { Suspense, useEffect, useRef } from "react";

// الفيديو بقى في كومبوننت لوحده، عشان الشاشة بس هي اللي تستنى التحميل
function ScreenVideo({ src }) {
  const txt = useVideoTexture(src);

  // وقف الفيديو لما يتشال من الشاشة
  useEffect(() => () => txt.image.pause(), [txt]);
  return <meshBasicMaterial map={txt} toneMapped={false} />;
}

export default function DemoPc(props) {
  const group = useRef();
  const { nodes, materials } = useGLTF("/models/personal_computer.glb");
  const src = props.texture || "/textures/project/project1.mp4";

  useGSAP(
    () => {
      if (!group.current) return;

      gsap.fromTo(
        group.current.rotation,
        { y: Math.PI / 2 },
        {
          y: 0,
          duration: 1,
          ease: "power3.out",
          overwrite: "auto",
        },
      );
    },
    {
      scope: group,
      dependencies: [props.texture],
      revertOnUpdate: true,
    },
  );

  return (
    <group {...props} ref={group} dispose={null}>
      <group rotation={[-Math.PI / 2, 0, 0]} scale={0.003}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group rotation={[-Math.PI / 2, 0, 0]} scale={100}>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube_PC_0.geometry}
              material={materials.material}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube_LightMat_0.geometry}
              material={materials.LightMat}
            />
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube_Screen_0.geometry}
            >
              {/* شاشة سودا لحد ما الفيديو يحمّل */}
              <Suspense
                key={src}
                fallback={<meshBasicMaterial color="black" />}
              >
                <ScreenVideo src={src} />
              </Suspense>
            </mesh>
            <mesh
              castShadow
              receiveShadow
              geometry={nodes.Cube_Keyboard_0.geometry}
              material={materials.Keyboard}
            />
          </group>
        </group>
      </group>
    </group>
  );
}
