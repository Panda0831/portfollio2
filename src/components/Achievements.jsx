import { motion } from "framer-motion";

const achievementsList = [
  {
    type: "competition",
    title: "Concours interne d’algorithmique — double vainqueur",
    organization: "ESMIA Innovation",
    year: "2 victoires",
    description:
      "Deux fois gagnant du concours interne d’algorithmique de l’ESMIA.",
    metrics: [],
  },
  {
    type: "hackathon",
    title: "Mobi’501 — 3e place au Hackathon GSN",
    organization: "Grand Salon du Numérique · Madagascar",
    year: "3e place",
    description:
      "Prototype d’aide à la décision pour le recensement, la validation et le contrôle des tuk-tuk et cyclo-pousse de Toamasina.",
    metrics: [
      "API Django REST et PostgreSQL/PostGIS",
      "Application web Angular et prototype mobile Expo",
      "Cinq agents Gemini côté serveur",
    ],
  },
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
            <p className="spotlight-rank">Concours d’algorithmique · Hackathon GSN</p>
            <h3 className="spotlight-title">
              Deux fois vainqueur à l’ESMIA, 3e au GSN.
            </h3>
            <p className="spotlight-text">
              Au Grand Salon du Numérique à Madagascar, Mobi’501 a obtenu la troisième place. Le projet aide à la décision pour le recensement et le contrôle des tuk-tuk et cyclo-pousse de Toamasina.
            </p>
            <div className="spotlight-facts">
              <span><strong>2× gagnant</strong> concours interne d’algorithmique</span>
              <span><strong>3e place</strong> Hackathon GSN</span>
              <span><strong>Mobi’501</strong> projet primé</span>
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

              {item.metrics.length > 0 && (
                <div className="ach-metrics-list">
                  {item.metrics.map((m) => (
                    <div key={m} className="ach-metric-item">
                      <span className="ach-bullet" />
                      <span>{m}</span>
                    </div>
                  ))}
                </div>
              )}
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
