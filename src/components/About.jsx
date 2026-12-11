import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import SectionObject from './SectionObject';

const ease = [0.28, 0.11, 0.32, 1];
const editorialLines = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16, delayChildren: 0.08 } },
};
const editorialLine = {
  hidden: { y: '105%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: { duration: 0.64, ease } },
};
const copyReveal = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const copyParagraph = {
  hidden: { y: 12, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.48, ease } },
};

function Stat({ value, suffix = '', label, note }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-80px' });
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    if (!inView) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = parseFloat(value);
    if (reduce || Number.isNaN(target)) {
      setDisplay(value);
      return;
    }
    const isDecimal = String(value).includes('.');
    const duration = 900;
    const start = performance.now();
    let frame;
    setDisplay('0');
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = target * eased;
      setDisplay(isDecimal ? current.toFixed(2) : Math.round(current).toString());
      if (t < 1) frame = requestAnimationFrame(tick);
      else setDisplay(value);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <div ref={ref} className="about-stat">
      <div className="about-stat-value">
        {display}
        {suffix}
      </div>
      <div className="about-stat-label">{label}</div>
      {note ? <div className="about-stat-note">{note}</div> : null}
    </div>
  );
}

const credentials = [
  {
    title: 'Certification DELF B2',
    issuer: 'Ministère français de l’Éducation nationale',
    meta: 'Obtenu · octobre 2026',
    desc: 'Niveau B2 validé officiellement : rédaction technique et échanges professionnels en français.',
  },
  {
    title: 'Python Essentials 1 & 2',
    issuer: 'Cisco Networking Academy & OpenEDG Python Institute',
    meta: 'En cours',
    desc: 'Programmation orientée objet, modules, structures de données, exceptions et manipulation de fichiers.',
  },
  {
    title: 'IBM Z Explorer',
    issuer: 'IBM',
    meta: 'En cours',
    desc: 'Initiation aux systèmes d’entreprise : disponibilité, intégrité transactionnelle et données critiques.',
  },
];

export default function About() {
  const reduceMotion = useReducedMotion();
  const handleSpotlightMove = (event) => {
    if (
      event.pointerType === 'touch' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.dataset.theme !== 'dark'
    ) return;

    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.dataset.spotActive = 'true';
    event.currentTarget.style.setProperty('--about-spot-x', `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty('--about-spot-y', `${event.clientY - bounds.top}px`);
  };

  const resetSpotlight = (event) => {
    delete event.currentTarget.dataset.spotActive;
    event.currentTarget.style.removeProperty('--about-spot-x');
    event.currentTarget.style.removeProperty('--about-spot-y');
  };

  return (
    <section
      id="about"
      className="about-section apple-section"
      onPointerMove={handleSpotlightMove}
      onPointerLeave={resetSpotlight}
    >
      <div className="section-container">
        <div className="apple-section-head">
          <motion.p
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ margin: '-80px' }}
            transition={{ duration: reduceMotion ? 0.2 : 0.35, ease }}
            className="apple-eyebrow"
          >
            Profil
          </motion.p>
          <motion.h2
            variants={editorialLines}
            initial={reduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ margin: '-80px' }}
            className="apple-headline"
          >
            <span className="about-title-line"><motion.span variants={reduceMotion ? undefined : editorialLine}>Comprendre les fondations.</motion.span></span>
            <span className="about-title-line"><motion.span variants={reduceMotion ? undefined : editorialLine}>Construire des logiciels solides.</motion.span></span>
          </motion.h2>
          <SectionObject shape="orb" />
        </div>

        <div className="about-editorial">
          <motion.div
            variants={copyReveal}
            initial={reduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={{ margin: '-60px' }}
            className="about-narrative"
          >
            <motion.p variants={reduceMotion ? undefined : copyParagraph} className="about-lead">
              Étudiant en 3e année de Licence Génie Logiciel à l’<strong>ESMIA Innovation</strong> (Antanimena),
              classé <strong>1er au semestre 4</strong> avec 15.49/20.
            </motion.p>
            <motion.p variants={reduceMotion ? undefined : copyParagraph}>
              Je m’intéresse au développement fullstack et au Data Engineering. Plutôt que d’utiliser les outils comme
              des boîtes noires, je cherche à comprendre leurs mécanismes internes.
            </motion.p>
            <motion.p variants={reduceMotion ? undefined : copyParagraph}>
              Cette approche m’a conduit à développer un <strong>registre blockchain décentralisé</strong> : noyau
              Python from scratch (SHA-256, preuve de travail, détection d’altérations), exposé via Django, React et
              une application mobile Expo.
            </motion.p>
            <motion.p variants={reduceMotion ? undefined : copyParagraph}>
              Pour mon stage de fin d’études de <strong>6 mois</strong> à partir du <strong>30 décembre 2026</strong>,
              je souhaite rejoindre une équipe technique exigeante en backend, fullstack ou data.
            </motion.p>
          </motion.div>

          <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: '-60px' }}
            transition={{ duration: reduceMotion ? 0.2 : 0.55, delay: reduceMotion ? 0 : 0.12, ease }}
            className="about-aside"
          >
            <div className="about-stats">
              <Stat value="15.49" suffix="/20" label="Moyenne" note="Semestre 4" />
              <Stat value="1" suffix="er" label="Classement" note="Promotion, semestre 4" />
              <Stat value="3.04" suffix=" pts" label="Progression" note="De 12.45 (S1) à 15.49 (S4)" />
              <Stat value="6" suffix=" mois" label="Stage recherché" note="À partir du 30 déc. 2026" />
            </div>
            <div className="about-focus">
              <p className="about-focus-kicker">Méthode de travail</p>
              <ol>
                <li>
                  <strong>Modéliser avant de coder</strong>
                  <span>Entités, schémas relationnels et contrats d’API clairs.</span>
                </li>
                <li>
                  <strong>Structurer et tester</strong>
                  <span>Responsabilités séparées, principes SOLID et tests utiles.</span>
                </li>
                <li>
                  <strong>Communiquer avec précision</strong>
                  <span>Documentation technique et collaboration en équipe.</span>
                </li>
              </ol>
            </div>
          </motion.aside>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ margin: '-60px' }}
          transition={{ duration: reduceMotion ? 0.2 : 0.45, ease }}
          className="about-credentials"
        >
          <p className="about-credentials-kicker">Certifications & formations complémentaires</p>
          <div className="about-credentials-grid">
            {credentials.map((cred) => (
              <motion.article
                key={cred.title}
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: '-30px' }}
                transition={{ duration: reduceMotion ? 0.2 : 0.45, delay: reduceMotion ? 0 : credentials.indexOf(cred) * 0.08, ease }}
                className="about-credential"
              >
                <div className="about-credential-meta">{cred.meta}</div>
                <h3>{cred.title}</h3>
                <p className="about-credential-issuer">{cred.issuer}</p>
                <p className="about-credential-desc">{cred.desc}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
