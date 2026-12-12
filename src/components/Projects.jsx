import { useRef, useState } from 'react';
import { LayoutGroup, motion, useScroll, useTransform } from 'framer-motion';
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

function ProjectVisual({ type }) {
  if (type === 'blockchain') return <BlockchainPreview />;
  if (type === 'school') return <SchoolManagementPreview />;
  if (type === 'it-asset') return <ITAssetPreview />;
  if (type === 'placeholder') return <div className="project-preview-placeholder" aria-label="Capture du projet à ajouter" />;
  return null;
}

export default function Projects() {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const sectionRef = useRef(null);
  const carouselRef = useRef(null);
  const { scrollYProgress: sectionProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const { scrollYProgress } = useScroll({ target: carouselRef, offset: ['start start', 'end end'] });
  const trackX = useTransform(scrollYProgress, [0, 1], ['0%', `${-100 * (projects.length - 1) / projects.length}%`]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [1 / projects.length, 1]);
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

        <div ref={carouselRef} className="projects-carousel" style={{ height: `${projects.length * 100}vh` }} aria-roledescription="carousel" aria-label="Projets présentés">
          <div className="projects-carousel-sticky">
            <motion.div className="projects-showcase projects-showcase-track" style={{ x: trackX, width: `${projects.length * 100}%` }}>
              {projects.map((project, index) => (
            <motion.article
              key={project.id}
              style={{ width: `${100 / projects.length}%`, flex: `0 0 ${100 / projects.length}%` }}
              aria-roledescription="diapositive"
              aria-label={`${index + 1} sur ${projects.length} : ${project.title}`}
              className={`project-showcase-row ${index % 2 === 1 ? 'is-reversed' : ''}${project.draft ? ' is-draft' : ''} accent-${project.accent}`}
            >
              <div className="project-showcase-copy">
                <p className="project-showcase-category">{project.category}</p>
                <h3 className="project-showcase-title">{project.title}</h3>
                {!project.draft && <p className="project-showcase-problem">
                  <span>Problématique.</span> {project.problem}
                </p>}
                <p className="project-showcase-desc">{project.description}</p>
                {project.tech.length > 0 && <ul className="project-showcase-tech" aria-label="Technologies">
                  {project.tech.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>}
                {!project.draft && <div className="project-showcase-actions">
                  <button
                    type="button"
                    onClick={() => setActiveModalProject(project)}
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
              </div>

              <div className="project-showcase-visual">
                <motion.div
                  layoutId={`project-preview-${project.id}`}
                  transition={{ layout: { duration: 0.48, ease: [0.22, 1, 0.36, 1] } }}
                  className="project-showcase-visual-frame shared-project-preview"
                >
                  <ProjectVisual type={project.previewType} />
                </motion.div>
              </div>
            </motion.article>
              ))}
            </motion.div>
            <div className="projects-carousel-controls">
              <span className="projects-carousel-count">Scroll pour découvrir les projets</span>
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
