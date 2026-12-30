import { useEffect, useRef, useState } from 'react';
import { LayoutGroup, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, ChevronRight, Code2 } from 'lucide-react';
import ProjectDetailModal from './ProjectDetailModal';
import { BlockchainPreview, SchoolManagementPreview, ITAssetPreview } from './ProjectPreviews';
import SectionObject from './SectionObject';

const ease = [0.28, 0.11, 0.32, 1];

const projects = [
  {
    id: 'blockchain-registry',
    title: 'Registre blockchain décentralisé',
    category: 'Systèmes distribués · Django · React · Expo',
    previewType: 'blockchain',
    problem: 'Comprendre et implémenter les mécanismes de confiance d’un registre distribué, sans dépendre d’une bibliothèque blockchain abstraite.',
    description:
      'Système de suivi de transactions : noyau Python from scratch (hash SHA-256, Proof of Work), exposé via Django, un frontend React et une application mobile Expo.',
    longDescription:
      'Développée dans une démarche d’apprentissage approfondi des protocoles décentralisés. Sans s’appuyer sur des bibliothèques tierces abstraites, chaque élément (structure de bloc, calcul de hash, pool de transactions en mémoire et validation de la chaîne) a été implémenté à la main avec une suite de tests unitaires.',
    architecture:
      'Nœud autonome avec chaînage cryptographique par hash parent et validation de la chaîne. API REST exposée avec Django, interface React et application mobile Expo pour soumettre des transactions et vérifier l’intégrité du registre.',
    highlights: [
      'Implémentation de l’algorithme de Proof of Work à difficulté dynamique',
      'Chaînage cryptographique SHA-256 avec calcul du nonce déterministe',
      'Détection instantanée et rejet de toute altération de l’historique des blocs',
      'API REST (Django) pour inspecter la chaîne et diffuser des transactions',
      'Application mobile Expo pour consulter le registre',
    ],
    tech: ['Python 3', 'Django (API REST)', 'React', 'Expo (React Native)', 'SHA-256'],
    github: 'https://github.com/Panda0831/blockhain',
    accent: 'blue',
  },
  {
    id: 'school-management',
    title: 'Système de gestion d’établissement',
    category: 'Fullstack · TypeScript · Prisma · PostgreSQL',
    previewType: 'school',
    problem: 'Modéliser fidèlement les règles académiques (coefficients, délibérations, bulletins) avec intégrité des données et traçabilité.',
    description:
      'Plateforme académique complète : gestion des cursus, calcul automatisé des moyennes pondérées, suivi des délibérations et génération sécurisée de relevés de notes.',
    longDescription:
      'Conçu pour modéliser fidèlement les règles d’un établissement d’enseignement supérieur : gestion des promotions, coefficients de matières, clôture semestrielle et génération automatisée des bulletins officiels au format PDF.',
    architecture:
      'Modélisation relationnelle rigoureuse sous les méthodologies Merise (MCD, MLD) garantissant l’intégrité référentielle. Architecture moderne en TypeScript avec Prisma ORM (schéma typé de bout en bout), transactions pour la persistance des notes.',
    highlights: [
      'Schéma relationnel normalisé (plus de 15 tables) sans redondance',
      'Transactions ACID strictes lors des délibérations et calculs de rangs',
      'Contrôle d’accès basé sur les rôles (Admin, Enseignants, Étudiants)',
      'Export PDF des bulletins avec signature d’intégrité numérique',
    ],
    tech: ['TypeScript', 'Prisma ORM', 'React', 'PostgreSQL'],
    github: 'https://github.com/Panda0831',
    accent: 'neutral',
  },
  {
    id: 'it-asset-management',
    title: 'Gestion de parc informatique',
    category: 'Infrastructure · PHP · Tailwind CSS · MySQL',
    previewType: 'it-asset',
    problem: 'Suivre le cycle de vie du matériel informatique, les affectations et les interventions sans perdre l’historique du parc.',
    description:
      'Outil d’inventaire et de suivi : équipements, statuts, affectations, historique des interventions et tableaux de bord réactifs.',
    longDescription:
      'Destiné à rationaliser la gestion du parc informatique : identification du matériel, suivi des équipements affectés, historique des interventions techniques et projection des coûts de renouvellement.',
    architecture:
      'Application PHP structurée en MVC avec une interface moderne construite en Tailwind CSS. Suivi des équipements, statuts d’affectation et journalisation des mouvements de parc.',
    highlights: [
      'Traçabilité complète des postes et serveurs par numéros de série et statuts',
      'Calcul automatique des amortissements comptables du matériel',
      'Suivi des tickets d’incidents techniques et des contrats de maintenance',
      'Tableaux de bord réactifs pour visualiser l’état global du parc',
    ],
    tech: ['PHP', 'Tailwind CSS', 'MySQL', 'Architecture MVC'],
    github: 'https://github.com/Panda0831',
    accent: 'graphite',
  },
  {
    id: 'project-slot-04',
    title: 'Nouveau projet',
    category: 'Projet à compléter',
    previewType: 'placeholder',
    description: 'Présentation, contexte et résultats à ajouter.',
    tech: [],
    draft: true,
    accent: 'blue',
  },
  {
    id: 'project-slot-05',
    title: 'Nouveau projet',
    category: 'Projet à compléter',
    previewType: 'placeholder',
    description: 'Présentation, contexte et résultats à ajouter.',
    tech: [],
    draft: true,
    accent: 'blue',
  },
];
const featuredProjects = projects.filter((project) => !project.draft);

function ProjectVisual({ type }) {
  if (type === 'blockchain') return <BlockchainPreview />;
  if (type === 'school') return <SchoolManagementPreview />;
  if (type === 'it-asset') return <ITAssetPreview />;
  if (type === 'placeholder') return <div className="project-preview-placeholder" aria-label="Capture du projet à ajouter" />;
  return null;
}

function ProjectSlide({ project, index, total, progress, activeIndex, cardWidth, onOpen }) {
  const reduceMotion = useReducedMotion();
  const relativePosition = useTransform(progress, (value) => index - value * (total - 1));
  const copyOpacity = useTransform(relativePosition, [-2, -1.2, -0.72, 0, 0.72, 1.2, 2], [0, 0, 0.28, 1, 0.28, 0, 0]);
  const visualY = useTransform(relativePosition, [-2, -1, 0, 1, 2], [14, 7, 0, -7, -14]);
  const visualScale = useTransform(relativePosition, [-2, -1, 0, 1, 2], [1.025, 1.012, 1, 1.012, 1.025]);
  const arcY = useTransform(relativePosition, [-2, -1, 0, 1, 2], [54, 18, 0, 18, 54]);
  const arcRotate = useTransform(relativePosition, [-2, -1, 0, 1, 2], [18, 12, 0, -12, -18]);
  const arcScale = useTransform(relativePosition, [-2, -1, 0, 1, 2], [0.84, 0.94, 1, 0.94, 0.84]);
  const arcOpacity = useTransform(relativePosition, [-2, -1, 0, 1, 2], [0.34, 0.66, 1, 0.66, 0.34]);
  const arcDepth = useTransform(relativePosition, [-2, -1, 0, 1, 2], [0, 50, 100, 50, 0]);

  return (
    <motion.article
      key={project.id}
      style={{
        width: `${cardWidth}px`,
        flex: `0 0 ${cardWidth}px`,
        y: reduceMotion ? 0 : arcY,
        rotateY: reduceMotion ? 0 : arcRotate,
        scale: reduceMotion ? 1 : arcScale,
        opacity: arcOpacity,
        zIndex: arcDepth,
      }}
      aria-roledescription="diapositive"
      aria-label={`${index + 1} sur ${total} : ${project.title}`}
      aria-hidden={index !== activeIndex}
      inert={index !== activeIndex}
      className={`project-showcase-row ${index % 2 === 1 ? 'is-reversed' : ''}${project.draft ? ' is-draft' : ''} accent-${project.accent}`}
    >
      <motion.div
        className="project-showcase-copy"
        style={{ opacity: copyOpacity }}
      >
        <p className="project-showcase-category">{project.category}</p>
        <h3 className="project-showcase-title">{project.title}</h3>
        {!project.draft && <p className="project-showcase-problem">
          <span>Problématique.</span> {project.problem}
        </p>}
        <p className="project-showcase-desc">{project.description}</p>
        {project.tech.length > 0 && <ul className="project-showcase-tech" aria-label="Technologies">
          {project.tech.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>}
        {!project.draft && <div className="project-showcase-actions">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="btn-apple-primary interactive"
          >
            Découvrir le projet <ChevronRight size={16} aria-hidden="true" />
          </button>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-apple-secondary interactive"
          >
            GitHub <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>}
      </motion.div>

      <motion.div
        className="project-showcase-visual"
        style={reduceMotion ? undefined : { y: visualY, scale: visualScale }}
      >
        <motion.div
          layoutId={`project-preview-${project.id}`}
          transition={{ layout: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } }}
          className="project-showcase-visual-frame shared-project-preview"
        >
          <span className="project-preview-index" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="project-preview-meta" aria-hidden="true">
            <span className="project-preview-label">Aperçu</span>
            <span className="project-preview-count">
              {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
          </div>
          <ProjectVisual type={project.previewType} />
          <span className="project-preview-title" aria-hidden="true">{project.title}</span>
        </motion.div>
      </motion.div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const activeSlideRef = useRef(0);
  const sectionRef = useRef(null);
  const carouselRef = useRef(null);
  const [carouselWidth, setCarouselWidth] = useState(() => (
    typeof window === 'undefined' ? 840 : Math.min((window.innerWidth - 44) * 0.84, 1000)
  ));
  useEffect(() => {
    const element = carouselRef.current;
    if (!element) return undefined;
    const updateWidth = () => setCarouselWidth(element.clientWidth);
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  const { scrollYProgress: sectionProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const { scrollYProgress } = useScroll({ target: carouselRef, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const nextSlide = Math.round(progress * (featuredProjects.length - 1));
    if (nextSlide === activeSlideRef.current) return;
    activeSlideRef.current = nextSlide;
    setActiveSlide(nextSlide);
  });
  const cardWidth = Math.min(carouselWidth * 0.84, 1000);
  const cardGap = Math.max(14, Math.min(carouselWidth * 0.022, 28));
  const trackX = useTransform(scrollYProgress, (progress) => {
    const step = cardWidth + cardGap;
    return (carouselWidth - cardWidth) / 2 - progress * (featuredProjects.length - 1) * step;
  });
  const progressScale = useTransform(scrollYProgress, [0, 1], [1 / featuredProjects.length, 1]);
  const headingOpacity = useTransform(sectionProgress, [0, 0.12, 0.24], [0, 1, 0]);
  const headingY = useTransform(sectionProgress, [0, 0.12, 0.24], [28, 0, -34]);

  return (
    <section ref={sectionRef} id="projects" className="projects-section apple-section">
      <LayoutGroup id="portfolio-project-details">
      <div className="section-container">
        <motion.div style={{ opacity: headingOpacity, y: headingY }} className="apple-section-head apple-section-head--center">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease }}
            className="apple-eyebrow"
          >
            Projets
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.05, ease }}
            className="apple-headline"
          >
            Conçus comme des produits.
            <br />
            Pensés comme des systèmes.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1, ease }}
            className="apple-section-intro"
          >
            Des réalisations qui mettent l’accent sur la modélisation, la fiabilité du backend et la clarté de
            l’expérience.
          </motion.p>
          <SectionObject shape="prism" variant="dragon" />
        </motion.div>

        <div ref={carouselRef} className="projects-carousel" style={{ height: `${featuredProjects.length * 100}vh` }} aria-roledescription="carousel" aria-label="Projets présentés">
          <div className="projects-carousel-sticky">
            <motion.div
              className="projects-showcase projects-showcase-track"
              style={{ x: trackX, width: 'max-content', gap: `${cardGap}px` }}
            >
              {featuredProjects.map((project, index) => (
                <ProjectSlide
                  key={project.id}
                  project={project}
                  index={index}
                  total={featuredProjects.length}
                  progress={scrollYProgress}
                  activeIndex={activeSlide}
                  cardWidth={cardWidth}
                  onOpen={setActiveModalProject}
                />
              ))}
            </motion.div>
            <div className="projects-carousel-controls">
              <div className="projects-carousel-count" aria-live="polite" aria-atomic="true">
                <strong>{String(activeSlide + 1).padStart(2, '0')}</strong>
                <span aria-hidden="true"> / </span>
                <span>{String(featuredProjects.length).padStart(2, '0')} projets</span>
                <span className="projects-carousel-hint">Défiler pour parcourir</span>
              </div>
              <div className="projects-carousel-progress" aria-hidden="true"><motion.span style={{ scaleX: progressScale }} /></div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease }}
          className="projects-footer-link"
        >
          <a href="https://github.com/Panda0831" target="_blank" rel="noopener noreferrer" className="apple-inline-link interactive">
            Voir tous les dépôts sur GitHub <Code2 size={16} aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      <ProjectDetailModal
        project={activeModalProject}
        isOpen={Boolean(activeModalProject)}
        onClose={() => setActiveModalProject(null)}
      />
      </LayoutGroup>
    </section>
  );
}
