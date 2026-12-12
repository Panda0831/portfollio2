import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { useInView, useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import balanceModel from '../assets/balance.glb';
import lanternModel from '../assets/lanterne.glb';

function AccentModel({ url, scale, reduceMotion }) {
  const group = useRef(null);
  const { scene } = useGLTF(url);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const fit = 1.45 / Math.max(size.x, size.y, size.z, 0.001);
    clone.position.sub(center.multiplyScalar(fit));
    clone.scale.setScalar(fit);
    return clone;
  }, [scene]);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current || reduceMotion) return;
    group.current.position.y = Math.sin(clock.getElapsedTime() * 1.15) * 0.055;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, pointer.y * 0.22, 4, delta);
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.3, 4, delta);
  });

  return <group ref={group} scale={scale}><primitive object={model} /></group>;
}

/** Small GLB accents share two lightweight models and only animate while in view. */
export default function SectionObject({ shape = 'orb' }) {
  const host = useRef(null);
  const visible = useInView(host, { margin: '80px' });
  const reduceMotion = useReducedMotion();
  const useLantern = shape === 'ring' || shape === 'prism';
  const url = useLantern ? lanternModel : balanceModel;
  const scale = shape === 'prism' ? 0.83 : 1;

  return (
    <span className={`section-object section-object--${shape}`} aria-hidden="true">
      <span ref={host} className="section-object-canvas">
        <Canvas frameloop={!reduceMotion && visible ? 'always' : 'demand'} camera={{ position: [0, 0, 3.4], fov: 36 }} dpr={[1, 1]} gl={{ alpha: true, antialias: true }}>
          <ambientLight intensity={1.9} />
          <directionalLight position={[2, 3, 4]} intensity={2.6} color="#dff1fa" />
          <pointLight position={[-2, 1, 2]} intensity={5} color="#67c2eb" />
          <pointLight position={[1, -1, 1]} intensity={2} color="#c64391" />
          <Suspense fallback={null}><AccentModel url={url} scale={scale} reduceMotion={reduceMotion} /></Suspense>
        </Canvas>
      </span>
      <span className="section-object-orbit" />
    </span>
  );
}

useGLTF.preload(balanceModel);
useGLTF.preload(lanternModel);
