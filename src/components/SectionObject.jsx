import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useInView, useReducedMotion } from 'framer-motion';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import * as THREE from 'three';
import catModel from '../assets/cat.glb';
import birdModel from '../assets/bird.glb';
import bushModel from '../assets/bush.glb';
import dogModel from '../assets/dog.glb';
import dolphinModel from '../assets/dolphin.glb';
import dragonModel from '../assets/dragon_companion.glb';
import robotModel from '../assets/robot_expressive.glb';
import sharkModel from '../assets/shark.glb';
import slimeModel from '../assets/slime.glb';
import wolfModel from '../assets/wolf.glb';

const models = { bird: birdModel, bush: bushModel, cat: catModel, dog: dogModel, dolphin: dolphinModel, dragon: dragonModel, robot: robotModel, shark: sharkModel, slime: slimeModel, wolf: wolfModel };
const displaySizes = { bird: 2.8, bush: 2.5, cat: 2.2, dog: 2.25, dolphin: 2.8, dragon: 2.35, robot: 2.15, shark: 2.9, slime: 2.45, wolf: 2.3 };

function AccentModel({ url, fitSize, reduceMotion }) {
  const group = useRef(null);
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const instance = clone(scene);
    instance.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(instance);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const fit = fitSize / Math.max(size.x, size.y, size.z, 0.001);
    instance.scale.setScalar(fit);
    instance.position.copy(center).multiplyScalar(-fit);
    return instance;
  }, [scene, fitSize]);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current || reduceMotion) return;
    group.current.position.y = Math.sin(clock.elapsedTime * 1.15) * 0.055;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, pointer.y * 0.22, 4, delta);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.3, 4, delta);
  });

  return <group ref={group}><primitive object={model} /></group>;
}

/** Small pointer-reactive GLB accents only animate while in view. */
export default function SectionObject({ shape = 'orb', variant = 'cat' }) {
  const host = useRef(null);
  const visible = useInView(host, { margin: '80px' });
  const reduceMotion = useReducedMotion();
  const url = models[variant] ?? models.cat;
  const fitSize = displaySizes[variant] ?? displaySizes.cat;

  return (
    <span className={`section-object section-object--${shape}`} aria-hidden="true">
      <span ref={host} className="section-object-canvas">
        {visible && <Canvas frameloop={reduceMotion ? 'demand' : 'always'} camera={{ position: [0, 0, 3.4], fov: 36 }} dpr={[1, 1]} gl={{ alpha: true, antialias: true }}>
          <ambientLight intensity={1.9} />
          <directionalLight position={[2, 3, 4]} intensity={2.6} color="#e2f2e9" />
          <pointLight position={[-2, 1, 2]} intensity={5} color="#59b9a4" />
          <pointLight position={[1, -1, 1]} intensity={2} color="#d28a61" />
          <Suspense fallback={null}><AccentModel url={url} fitSize={fitSize} reduceMotion={reduceMotion} /></Suspense>
        </Canvas>}
      </span>
      <span className="section-object-orbit" />
    </span>
  );
}

Object.values(models).forEach((url) => useGLTF.preload(url));
