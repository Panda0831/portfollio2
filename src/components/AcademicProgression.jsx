import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { motion, AnimatePresence, useInView, useReducedMotion } from 'framer-motion';
import * as THREE from 'three';
import targetUrl from '../assets/cible.glb';
import SectionObject from './SectionObject';

const academicStages = [
  {
    year: 'Semestre 1',
    period: '2024',
    average: '12.45',
    numAverage: 12.45,
    rank: '9ème / promotion',
    stage: 'Fondations Algorithmiques & Systèmes',
    summary: 'Acquisition des bases rigoureuses de l’informatique théorique et de la programmation structurée.',
    keyPoints: [
      'Algorithmique fondamentale & structures de données',
      'Programmation structurée et premiers projets en C',
      'Mathématiques discrètes, logique et algèbre booléenne',
      'Systèmes d’exploitation et commandes Unix / Linux'
    ],
    reflection: 'Une première étape déterminante qui a forgé ma méthode de travail, ma rigueur logique et confirmé mon intérêt pour le génie logiciel.'
  },
  {
    year: 'Semestre 2',
    period: '2024 – 2025',
    average: '14.15',
    numAverage: 14.15,
    rank: '5ème / promotion',
    stage: 'Programmation Orientée Objet & Bases de Données',
    summary: 'Montée en puissance : passage du code impératif aux applications structurées autour de la donnée.',
    keyPoints: [
      'Programmation orientée objet (Java, Python)',
      'Bases de données relationnelles et requêtes SQL',
      'Introduction à la modélisation (UML, Merise MCD / MLD)',
      'Développement web : PHP, JavaScript et architectures MVC'
    ],
    reflection: 'Une progression nette (+1.7 pt) grâce à une pratique intensive du code et à la réalisation de projets applicatifs complets.'
  },
  {
    year: 'Semestre 3',
    period: '2025',
    average: '15.30',
    numAverage: 15.30,
    rank: '3ème / promotion',
    stage: 'Frameworks Backend & Interfaces Modernes',
    summary: 'Consolidation de l’architecture fullstack : du modèle de données à l’interface utilisateur.',
    keyPoints: [
      'Spring Boot & Hibernate : architecture en couches, ORM',
      'Django : modélisation et API REST',
      'React & TypeScript : interfaces composables et typées',
      'React Native / Expo : premières applications mobiles'
    ],
    reflection: 'Troisième position du classement, portée par les projets appliqués : un outil de gestion de parc informatique et les premiers hackathons (ESMIA, Orange).'
  },
  {
    year: 'Semestre 4',
    period: '2025 – 2026',
    average: '15.49',
    numAverage: 15.49,
    rank: '1er / promotion',
    stage: 'Spécialisation Fullstack & Data Engineering',
    summary: 'Semestre de consécration : meilleure moyenne de la promotion et projets de données aboutis.',
    keyPoints: [
      'Data Engineering : pipelines ETL et traitement de données (Python)',
      'SQL avancé : PostgreSQL, MySQL, SQLite',
      'Architecture TypeScript + Prisma ORM (gestion d’établissement)',
      'Registre blockchain décentralisé : Python, Django, React, Expo'
    ],
    reflection: 'Classé 1er au semestre 4 avec une moyenne générale de 15.49. Preuve d’une régularité dans l’effort (12.45 → 14.15 → 15.30 → 15.49) et d’une maturité de conception.'
  }
];

function AcademicTarget({ reduceMotion }) {
  const group = useRef(null);
  const { scene } = useGLTF(targetUrl);
  const model = useMemo(() => {
    const clone = scene.clone(true);
    const bounds = new THREE.Box3().setFromObject(clone);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const fit = 2.8 / Math.max(size.x, size.y, size.z, 0.001);
    clone.scale.setScalar(fit);
    clone.position.copy(center).multiplyScalar(-fit);
    return clone;
  }, [scene]);

  useFrame(({ clock }) => {
    if (!group.current || reduceMotion) return;
    const time = clock.elapsedTime;
    group.current.position.y = Math.sin(time * 1.05) * 0.07;
    group.current.scale.setScalar(1 + Math.sin(time * 1.05) * 0.012);
  });

  return <group ref={group}><primitive object={model} /></group>;
}

function TargetVisual({ reduceMotion }) {
  const host = useRef(null);
  const isVisible = useInView(host, { margin: '100px' });

  return (
    <div ref={host} className="academic-target" aria-hidden="true">
      {isVisible && <Canvas frameloop={reduceMotion ? 'demand' : 'always'} camera={{ position: [0, 0, 4.2], fov: 34 }} dpr={[1, 1]} gl={{ alpha: true, antialias: false, powerPreference: 'low-power' }}>
        <ambientLight intensity={1.8} />
        <directionalLight position={[3, 4, 5]} intensity={2.5} color="#dff1fa" />
        <pointLight position={[-2, 1, 2]} intensity={7} color="#c64391" />
        <Suspense fallback={null}><AcademicTarget reduceMotion={reduceMotion} /></Suspense>
      </Canvas>}
    </div>
  );
}

export default function AcademicProgression() {
  const [selectedStage, setSelectedStage] = useState(3);
  const reduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const selectedStageRef = useRef(3);
  const activeStage = academicStages[selectedStage];

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return undefined;

    let frame = 0;
    const updateActiveStage = () => {
      frame = 0;
      const viewportHeight = window.innerHeight;
      const focusLine = viewportHeight * 0.46;
      const stages = [...timeline.querySelectorAll('[data-stage-index]')]
        .map((element) => {
          const rect = element.getBoundingClientRect();
          return {
            index: Number(element.dataset.stageIndex),
            center: rect.top + rect.height / 2,
            visible: rect.bottom > 0 && rect.top < viewportHeight,
          };
        })
        .filter((stage) => stage.visible);

      if (!stages.length) return;

      const closest = stages.reduce((best, stage) =>
        Math.abs(stage.center - focusLine) < Math.abs(best.center - focusLine) ? stage : best,
      );
      if (closest.index === selectedStageRef.current) return;

      const current = stages.find((stage) => stage.index === selectedStageRef.current);
      const currentDistance = current ? Math.abs(current.center - focusLine) : Infinity;
      const nextDistance = Math.abs(closest.center - focusLine);
      if (current && nextDistance + 18 >= currentDistance) return;

      selectedStageRef.current = closest.index;
      setSelectedStage(closest.index);
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveStage);
    };

    scheduleUpdate();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <section id="academic" className="academic-section">
      <div className="section-container academic-container">
        <div className="academic-intro-layout">
          <header className="section-head-editorial academic-heading">
            <div className="section-kicker"><span className="kicker-title">Parcours académique</span></div>
            <h2 className="section-main-title">Une progression constante, semestre après semestre.</h2>
            <p className="section-lead-desc">
              Licence Génie Logiciel à l’ESMIA Innovation depuis 2024. Des fondations en systèmes à une spécialisation fullstack et data.
            </p>
            <SectionObject shape="ring" variant="bird" />
          </header>
          <TargetVisual reduceMotion={reduceMotion} />
        </div>

        <div className="academic-summary" aria-label="Repères académiques">
          <div className="academic-summary-item"><strong>15.49</strong><span>Moyenne au S4 / 20</span></div>
          <div className="academic-summary-item"><strong>1er</strong><span>Classement au S4</span></div>
          <div className="academic-summary-item"><strong>+3.04</strong><span>Points depuis le S1</span></div>
          <div className="academic-summary-item"><strong>7</strong><span>Ateliers techniques</span></div>
        </div>

        <div className="academic-journey">
          <div className="academic-journey-heading">
            <p>De 2024 à 2026</p>
            <h3>Étapes clés</h3>
          </div>

          <div className="academic-journey-layout">
            <div ref={timelineRef} className="academic-timeline" aria-label="Étapes du parcours académique">
              <motion.span
                className="academic-timeline-rail"
                aria-hidden="true"
                initial={{ scaleY: reduceMotion ? 1 : 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ margin: '-80px' }}
                transition={{ duration: reduceMotion ? 0.01 : 0.9, ease: [0.28, 0.11, 0.32, 1] }}
              />
              {academicStages.map((stage, index) => (
                <div
                  key={stage.year}
                  className={`academic-stage-tab${selectedStage === index ? ' is-active' : ''}`}
                  data-stage-index={index}
                  aria-current={selectedStage === index ? 'step' : undefined}
                >
                  <span className="academic-stage-index">0{index + 1}</span>
                  <span className="academic-stage-copy">
                    <span className="academic-stage-title">{stage.year}</span>
                    <span className="academic-stage-focus">{stage.stage}</span>
                  </span>
                  <span className="academic-stage-result">
                    <strong>{stage.average}</strong>
                    <span>{stage.rank}</span>
                  </span>
                </div>
              ))}
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                key={selectedStage}
                className="academic-stage-detail"
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: reduceMotion ? 0.15 : 0.26, ease: [0.28, 0.11, 0.32, 1] }}
              >
                <div className="academic-detail-header">
                  <div>
                    <p className="academic-detail-period">{activeStage.period} <span>·</span> {activeStage.rank}</p>
                    <h4>{activeStage.stage}</h4>
                    <p className="academic-detail-summary">{activeStage.summary}</p>
                  </div>
                  <div className="academic-detail-average"><strong>{activeStage.average}</strong><span>/20</span></div>
                </div>
                <div className="academic-detail-columns">
                  <div>
                    <h5>Notions abordées</h5>
                    <ul className="academic-concepts">
                      {activeStage.keyPoints.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                  <div className="academic-reflection">
                    <h5>Bilan</h5>
                    <p>{activeStage.reflection}</p>
                  </div>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

