import { useState } from 'react';
import { motion, stagger, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Check, Copy } from 'lucide-react';
import HeroScene from './HeroScene';

const ease = [0.28, 0.11, 0.32, 1];

const copySequence = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: stagger(0.068, { startDelay: 0.08, ease }),
    },
  },
};

const copyBeat = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease },
  },
};

const leadBeat = {
  hidden: { opacity: 0, y: 22, filter: 'blur(7px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.68, ease },
  },
};

const quietBeat = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.45, ease } },
};

export default function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('fanambymanjaka9@gmail.com');
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard access can be unavailable in insecure contexts.
    }
  };

  const handleScroll = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero-section apple-hero">
      <div className="hero-shell section-container">
        <motion.div
          className="hero-copy"
          variants={copySequence}
          initial={reduceMotion ? false : 'hidden'}
          animate="visible"
        >
          <motion.p variants={quietBeat} className="hero-availability-copy">
            Disponible pour un stage de fin d’études dès décembre 2026
          </motion.p>

          <motion.p variants={copyBeat} className="hero-eyebrow">
            Étudiant en génie logiciel · Fullstack & Data
          </motion.p>

          <motion.h1 variants={reduceMotion ? copyBeat : leadBeat} className="hero-headline">
            Fanamby<br />
            <span>Manjaka.</span>
          </motion.h1>

          <motion.p variants={copyBeat} className="hero-subheadline">
            Du modèle de données<br />
            à l’interface.
          </motion.p>

          <motion.p variants={copyBeat} className="hero-description">
            Étudiant en Génie Logiciel à l’<strong>ESMIA Innovation</strong>, classé{' '}
            <strong>1er au semestre 4</strong>. Je conçois des backends fiables, des interfaces soignées et des
            pipelines de données.
          </motion.p>

          <motion.div variants={copyBeat} className="hero-actions">
            <button type="button" onClick={() => handleScroll('projects')} className="btn-apple-primary interactive">
              Explorer mes projets <ArrowDown size={16} aria-hidden="true" />
            </button>
            <button type="button" onClick={() => handleScroll('contact')} className="btn-apple-secondary interactive">
              Me contacter <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-apple-text interactive"
              aria-label="Copier l’adresse e-mail"
            >
              {copiedEmail ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              <span>{copiedEmail ? 'E-mail copié' : 'Copier l’e-mail'}</span>
            </button>
          </motion.div>

          <motion.div variants={quietBeat} className="hero-meta-row">
            Antananarivo, Madagascar <span aria-hidden="true">·</span> 15,49/20 au semestre 4
          </motion.div>
        </motion.div>

        <HeroScene />

        <button type="button" onClick={() => handleScroll('about')} className="hero-scroll-link">
          Explorer le portfolio <ArrowDown size={14} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
