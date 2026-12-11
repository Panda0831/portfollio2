import { motion } from "framer-motion";

const achievementsList = [
  {
    type: "hackathon ",
    title: "Hackathon interne ESMIA (Fullstack/coup de coeur)",
    organization: "ESMIA Innovation",
    year: "Hackathon",
    grade: "Application de suivi de grossesse",
    description:
      "Conception et développement d’une application de suivi de grossesse en équipe, du modèle de données aux écrans, dans un format sprint avec livrable fonctionnel à la fin de l’événement.",
    metrics: [
      "Développement fullstack sous contrainte de temps",
      "Modélisation des données et interface utilisateur",
      "Travail d’équipe et présentation du livrable",
    ],
  },
  {
    type: "hackathon ",
    title: "Prototypes (1er place)",
    organization: "INDABAX MADAGASCAR X FCOI",
    year: "Hackathon",
    grade: "HAZO LOVA IA",
    description:
      "Conception et développement d’une application de suivi des vanilles a madagascar  suivi par une IA de reconnaissances par photo des qualite des vanilles a madagascar",
    metrics: [
      "Développement fullstack sous contrainte de temps",
      "Modélisation des données et interface utilisateur",
      "Travail d’équipe et présentation du livrable",
      "Integration d'une IA d'analyse photographique des gousses de vanilles",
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

export default function Achievements() {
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
        </div>

        {/* Academic Honor Spotlight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="honor-spotlight-card glass-panel interactive"
        >
          <div className="spotlight-left">
            <p className="spotlight-rank">ESMIA Innovation · Licence Génie Logiciel</p>
            <h3 className="spotlight-title">
              1er au semestre 4 — Licence Génie Logiciel
            </h3>
            <p className="spotlight-text">
              Meilleure moyenne du semestre 4 à l’
              <strong>ESMIA Innovation (Antanimena)</strong>, à l’issue d’une
              progression régulière : 12.45 (S1), 14.15 (S2), 15.30 (S3), 15.49
              (S4). Un travail constant sur les fondamentaux, les projets
              appliqués et la rigueur de conception.
            </p>
            <div className="spotlight-facts">
              <span><strong>15,49 / 20</strong> moyenne au S4</span>
              <span><strong>+3,04 points</strong> depuis le S1</span>
              <span><strong>7 ateliers</strong> suivis depuis 2024</span>
            </div>
          </div>
        </motion.div>

        {/* Achievements Grid */}
        <div className="achievements-cards-grid">
          {achievementsList.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="achievement-card glass-panel interactive"
            >
              <h4 className="ach-title">{item.title}</h4>
              <div className="ach-meta">
                <span className="ach-org">{item.organization}</span>
                <span className="ach-dot">•</span>
                <span className="ach-year">{item.year}</span>
              </div>

              <p className="ach-desc">{item.description}</p>

              <div className="ach-metrics-list">
                {item.metrics.map((m, i) => (
                  <div key={i} className="ach-metric-item">
                    <span className="ach-bullet" />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
            </motion.div>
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
