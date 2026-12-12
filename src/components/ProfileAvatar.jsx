import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useAnimations, useGLTF } from '@react-three/drei';
import { useInView, useReducedMotion } from 'framer-motion';
import { clone } from 'three/addons/utils/SkeletonUtils.js';
import * as THREE from 'three';
import robotUrl from '../assets/robot_expressive.glb';

function RunningRobot({ reduceMotion }) {
  const host = useRef(null);
  const { scene, animations } = useGLTF(robotUrl);
  const model = useMemo(() => {
    const instance = clone(scene);
    const bounds = new THREE.Box3().setFromObject(instance);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const fit = 2.4 / Math.max(size.x, size.y, size.z, 0.001);
    instance.scale.setScalar(fit);
    instance.position.copy(center).multiplyScalar(-fit);
    return instance;
  }, [scene]);
  const { actions } = useAnimations(animations, host);

  useEffect(() => {
    const action = actions[reduceMotion ? 'Idle' : 'Running'] ?? actions.Idle ?? Object.values(actions)[0];
    action?.reset().fadeIn(0.25).play();
    return () => action?.fadeOut(0.2);
  }, [actions, reduceMotion]);

  useFrame(({ clock, pointer }, delta) => {
    if (!host.current) return;
    const cursorX = reduceMotion ? 0 : pointer.x;
    const cursorY = reduceMotion ? 0 : pointer.y;
    const bounce = reduceMotion ? 0 : Math.abs(Math.sin(clock.getElapsedTime() * 7)) * 0.06;
    host.current.position.x = THREE.MathUtils.damp(host.current.position.x, cursorX * 0.24, 4, delta);
    host.current.position.y = THREE.MathUtils.damp(host.current.position.y, -0.12 + cursorY * 0.16 + bounce, 4, delta);
    host.current.rotation.x = THREE.MathUtils.damp(host.current.rotation.x, cursorY * 0.15, 4, delta);
    host.current.rotation.y = THREE.MathUtils.damp(host.current.rotation.y, cursorX * 0.3, 4, delta);
  });

  return <group ref={host} position={[0, -0.12, 0]}><primitive object={model} /></group>;
}

export default function ProfileAvatar() {
  const host = useRef(null);
  const visible = useInView(host, { margin: '120px' });
  const [hasEntered, setHasEntered] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (visible) setHasEntered(true);
  }, [visible]);

  return (
    <div ref={host} className="profile-avatar" aria-hidden="true">
      <span className="profile-avatar-glow" />
      {hasEntered && (
        <Canvas frameloop={visible ? 'always' : 'demand'} camera={{ position: [0, 0.12, 3.8], fov: 34 }} dpr={[1, 1.2]} gl={{ alpha: true, antialias: true }}>
          <ambientLight intensity={1.8} />
          <directionalLight position={[2, 3, 5]} intensity={2.8} color="#e8f7ff" />
          <pointLight position={[-2, 1, 2]} intensity={7} color="#67c2eb" />
          <pointLight position={[1, -1, 1]} intensity={2.5} color="#c64391" />
          <Suspense fallback={null}><RunningRobot reduceMotion={reduceMotion} /></Suspense>
        </Canvas>
      )}
    </div>
  );
}

useGLTF.preload(robotUrl);
