import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import * as THREE from "three";
import balanceUrl from "../assets/la_mort.glb";
import lanternUrl from "../assets/astronautes.glb";

function Model({ url, position, rotation, scale = 1, reduceMotion }) {
  const group = useRef(null);
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const fit = 1.55 / Math.max(size.x, size.y, size.z, 0.001);
    clone.position.sub(center.multiplyScalar(fit));
    clone.scale.setScalar(fit);

    return clone;
  }, [scene]);

  useFrame(({ pointer, clock }, delta) => {
    if (!group.current || reduceMotion) return;
    group.current.position.x = THREE.MathUtils.damp(
      group.current.position.x,
      position[0] + pointer.x * 0.36,
      4,
      delta,
    );
    group.current.position.y = THREE.MathUtils.damp(
      group.current.position.y,
      position[1] + pointer.y * 0.26 + Math.sin(clock.getElapsedTime() * 2.2) * 0.07,
      4,
      delta,
    );
    group.current.rotation.x = THREE.MathUtils.damp(
      group.current.rotation.x,
      rotation[0] + pointer.y * 0.32,
      5,
      delta,
    );
    group.current.rotation.y = THREE.MathUtils.damp(
      group.current.rotation.y,
      rotation[1] + pointer.x * 0.42,
      5,
      delta,
    );
    group.current.rotation.z = THREE.MathUtils.damp(
      group.current.rotation.z,
      rotation[2] - pointer.x * 0.16,
      5,
      delta,
    );
  });

  return (
    <group ref={group} position={position} rotation={rotation} scale={scale}>
      <primitive object={model} />
    </group>
  );
}

export default function HeroScene() {
  const host = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: host,
    offset: ["start start", "end start"],
  });
  const sceneY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, reduceMotion ? 0 : 115],
  );
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.88, 1], [1, 0.9, 0]);

  return (
    <motion.div
      ref={host}
      className="hero-scene"
      style={{ y: sceneY, opacity: sceneOpacity }}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 5.3], fov: 38 }}
        dpr={[1, 1.4]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1.9} />
        <directionalLight
          position={[3, 4, 5]}
          intensity={2.8}
          color="#dff1fa"
        />
        <pointLight position={[-3, 1, 2]} intensity={18} color="#67c2eb" />
        <pointLight position={[3, -1, 2]} intensity={5} color="#c64391" />
        <Suspense fallback={null}>
          <Model
            url={balanceUrl}
            position={[-0.65, 0.04, 0]}
            rotation={[0.12, -0.35, -0.08]}
            scale={1.03}
            reduceMotion={reduceMotion}
          />
          <Model
            url={lanternUrl}
            position={[1.04, -0.52, 0.25]}
            rotation={[0.12, 0.4, 0.08]}
            scale={0.76}
            reduceMotion={reduceMotion}
          />
        </Suspense>
      </Canvas>
    </motion.div>
  );
}

useGLTF.preload(balanceUrl);
useGLTF.preload(lanternUrl);
