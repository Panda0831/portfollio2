import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import * as THREE from "three";
import deathUrl from "../assets/la_mort_optimized.glb";

function Model({ url, position, rotation, scale = 1, reduceMotion }) {
  const group = useRef(null);
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const instance = clone(scene);
    instance.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(instance);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const fit = 2.35 / Math.max(size.x, size.y, size.z, 0.001);
    instance.scale.setScalar(fit);
    instance.position.copy(center).multiplyScalar(-fit);

    return instance;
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
      position[1] +
        pointer.y * 0.26 +
        Math.sin(clock.elapsedTime * 2.2) * 0.07,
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
  const sceneVisible = useInView(host, { margin: '120px 0px' });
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
      {sceneVisible && <Canvas
        camera={{ position: [0, 0, 5.3], fov: 38 }}
        dpr={[1, 1]}
        gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}
      >
        <ambientLight intensity={1.9} />
        <directionalLight
          position={[3, 4, 5]}
          intensity={2.8}
          color="#e2f2e9"
        />
        <pointLight position={[-3, 1, 2]} intensity={18} color="#59b9a4" />
        <pointLight position={[3, -1, 2]} intensity={5} color="#d28a61" />
        <Suspense fallback={null}>
          <Model
            url={deathUrl}
            position={[0.1, 0.02, 0]}
            rotation={[0.08, -0.3, -0.04]}
            scale={1.1}
            reduceMotion={reduceMotion}
          />
        </Suspense>
      </Canvas>}
    </motion.div>
  );
}

