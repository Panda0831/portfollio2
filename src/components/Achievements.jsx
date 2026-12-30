import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import SectionObject from './SectionObject';

const awardEase = [0.28, 0.11, 0.32, 1];

const achievementsList = [
  {
    type: "hackathon",
    title: "HAZO LOVA IA",
    organization: "IndabaX Madagascar × FCOI",
    recognition: "1re place",
    description:
      "Application de suivi des vanilles à Madagascar, avec une IA qui analyse la qualité des gousses à partir de photos.",
    metrics: [
      "Analyse photographique des gousses de vanille",
      "Suivi de la production de vanille à Madagascar",
    ],
  },
  {
    type: "competition",
    title: "Concours interne d’algorithmique",
    organization: "ESMIA Innovation",
    recognition: "2 victoires",
    description:
      "Deux fois gagnant du concours interne d’algorithmique de l’ESMIA.",
    metrics: [],
  },
  {
    type: "hackathon",
    title: "Mobi’501",
    organization: "Grand Salon du Numérique · Madagascar",
    recognition: "3e place",
    description:
      "Prototype d’aide à la décision pour le recensement, la validation et le contrôle des tuk-tuk et cyclo-pousse de Toamasina.",
    metrics: [
      "API Django REST et PostgreSQL/PostGIS",
      "Application web Angular et prototype mobile Expo",
      "Cinq agents Gemini côté serveur",
    ],
  },
  {
    type: "hackathon",
    title: "Application de suivi de grossesse",
    organization: "ESMIA Innovation",
    year: "Hackathon",
    recognition: "Coup de cœur",
    description:
      "Conception et développement d’une application de suivi de grossesse en équipe, du modèle de données aux écrans, dans un format sprint avec livrable fonctionnel à la fin de l’événement.",
    metrics: [
      "Développement fullstack sous contrainte de temps",
      "Modélisation des données et interface utilisateur",
      "Travail d’équipe et présentation du livrable",
    ],
  },
  {
    type: "hackathon",
    title: "Hackathon Orange (Backend)",
    organization: "Orange",
    year: "Hackathon",
    grade: "Développement côté serveur",
    description:
      "Participation à un hackathon organisé par Orange avec un rôle centré sur le serveur : construction des services et endpoints nécessaires à l’application proposée.",
    metrics: [
      "Développement côté serveur (API, logique métier)",
      "Collaboration avec le reste de l’équipe projet",
      "Livraison dans un format de compétition court",
    ],
  },
  {
    type: "certification",
    title: "Certification DELF B2 (Langue Française)",
    organization: "Ministère français de l’Éducation Nationale",
    year: "Obtenu · octobre 2026",
    grade: "Niveau B2",
    description:
      "Validation officielle du niveau B2 en français : rédaction et présentation d’un contenu structuré, utile à la documentation technique et aux échanges en équipe.",
    metrics: [
      "Niveau B2 validé officiellement (oct. 2026)",
      "Comfort à l’écrit comme à l’oral",
    ],
  },
  {
    type: "certification",
    title: "Cisco Networking Academy : Python Essentials 1 & 2",
    organization: "Cisco & OpenEDG Python Institute",
    year: "En cours",
    grade: "Programmation Python",
    description:
      "Préparation aux certifications Python Essentials 1 & 2 du Python Institute : syntaxe, structures, programmation orientée objet, modules et fichiers.",
    metrics: [
      "Modules suivis dans le cadre du parcours ESMIA",
      "Base pour les projets Python du portfolio",
    ],
  },
  {
    type: "certification",
    title: "IBM Z Explorer (Systèmes Grands Comptes)",
    organization: "IBM",
    year: "En cours",
    grade: "Systèmes Entreprise",
    description:
      "Parcours d’initiation IBM aux exigences des systèmes d’entreprise : disponibilité, intégrité transactionnelle et sécurité des infrastructures critiques.",
    metrics: [
      "Architecture des systèmes z/OS",
      "Fiabilité et sécurité des applications d’entreprise",
    ],
  },
];

function AchievementCard({ item, index, reduceMotion }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const zoom = useTransform(
    scrollYProgress,
    [0, 0.2, 0.5, 0.8, 1],
    reduceMotion ? [1, 1, 1, 1, 1] : [0.92, 1, 1.045, 1, 0.92],
  );

  return (
    <motion.div
      ref={ref}
      style={{ scale: zoom }}
      initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ margin: '-60px' }}
      transition={{
        duration: reduceMotion ? 0.18 : 0.42,
        delay: reduceMotion ? 0 : Math.min(index * 0.035, 0.16),
        ease: awardEase,
      }}
      className={`achievement-card glass-panel${item.recognition ? ' achievement-card--recognition' : ''}`}
    >
      {item.recognition && <p className="achievement-recognition">{item.recognition}</p>}
      <h4 className="ach-title">{item.title}</h4>
      <div className="ach-meta">
        <span className="ach-org">{item.organization}</span>
        {item.year && <>
          <span className="ach-dot">•</span>
          <span className="ach-year">{item.year}</span>
        </>}
      </div>
      <p className="ach-desc">{item.description}</p>
      {item.metrics.length > 0 && (
        <div className="ach-metrics-list">
          {item.metrics.map((metric) => (
            <div key={metric} className="ach-metric-item">
              <span className="ach-bullet" />
              <span>{metric}</span>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default function Achievements() {
  const reduceMotion = useReducedMotion();
  const spotlightRef = useRef(null);
  const { scrollYProgress: spotlightProgress } = useScroll({
    target: spotlightRef,
    offset: ['start end', 'end start'],
  });
  const spotlightZoom = useTransform(
    spotlightProgress,
    [0, 0.22, 0.5, 0.78, 1],
    reduceMotion ? [1, 1, 1, 1, 1] : [0.94, 1, 1.035, 1, 0.94],
  );

  return (
    <section id="achievements" className="achievements-section">
      <div className="section-container">
        {/* Section Header */}
        <div className="section-head-editorial">
          <div className="section-kicker">
            <span className="kicker-title">
              Parcours complémentaire
            </span>
          </div>
          <h2 className="section-main-title">
            Réalisations et engagements en dehors de la salle de cours.
          </h2>
          <p className="section-lead-desc">
            Hackathons, ateliers techniques et certifications officielles : les
            preuves concrètes de mon implication au-delà du programme
            académique.
          </p>
          <SectionObject shape="prism" variant="wolf" />
        </div>

        {/* Academic Honor Spotlight Banner */}
        <motion.div
          ref={spotlightRef}
          style={{ scale: spotlightZoom }}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-60px" }}
          transition={{ duration: reduceMotion ? 0.18 : 0.48, ease: awardEase }}
          className="honor-spotlight-card glass-panel interactive"
        >
          <div className="spotlight-left">
            <p className="spotlight-rank">IndabaX · ESMIA Innovation · Grand Salon du Numérique</p>
            <h3 className="spotlight-title">
              Une 1re place, deux victoires et un podium au GSN.
            </h3>
            <p className="spotlight-text">
              HAZO LOVA IA a remporté la première place à IndabaX Madagascar × FCOI. À l’ESMIA, deux victoires au concours d’algorithmique et un coup de cœur en hackathon. Mobi’501 a obtenu la troisième place au Grand Salon du Numérique à Madagascar.
            </p>
            <div className="spotlight-facts">
              <span><strong>1re place</strong> HAZO LOVA IA</span>
              <span><strong>2× gagnant</strong> concours d’algorithmique</span>
              <span><strong>Coup de cœur</strong> hackathon ESMIA</span>
              <span><strong>3e place</strong> Mobi’501 · GSN</span>
            </div>
          </div>
        </motion.div>

        {/* Achievements Grid */}
        <div className="achievements-cards-grid">
          {achievementsList.map((item, index) => (
            <AchievementCard
              key={item.title}
              item={item}
              index={index}
              reduceMotion={reduceMotion}
            />
          ))}
        </div>

        {/* Hackathon Mindset Note */}
        <div className="hackathon-mindset-banner glass-panel">
          <div className="mindset-content">
            <h4 className="mindset-title">
              L’Esprit d’Équipe & La Pression des Hackathons
            </h4>
            <p className="mindset-desc">
              Les hackathons m’ont appris la valeur de l’écoute active, de la
              clarté dans la répartition des tâches et du pragmatisme technique
              : livrer un système qui fonctionne réellement, en arbitrant entre
              la perfection théorique et les contraintes du temps réel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
