import { useRef, useState } from 'react';
import { Send, Copy, Check } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SectionObject from './SectionObject';

const contactEase = [0.28, 0.11, 0.32, 1];

export default function Contact() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] });
  const headingOpacity = useTransform(scrollYProgress, [0, 0.14, 0.48], [0, 1, 0]);
  const headingY = useTransform(scrollYProgress, [0, 0.14, 0.48], [30, 0, -28]);
  const contentY = useTransform(scrollYProgress, [0.05, 0.3], [36, 0]);
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'Proposition de Stage', message: '' });
  const [draftNotice, setDraftNotice] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);

  const emailAddress = 'fanambymanjaka9@gmail.com';
  const phoneNumber = '038 72 143 62';

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      window.location.href = `mailto:${emailAddress}`;
    }
  };

  const handleCopyPhone = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(phoneNumber.replace(/\s+/g, ''));
      setCopiedPhone(true);
      window.setTimeout(() => setCopiedPhone(false), 2500);
    } catch {
      window.location.href = `tel:${phoneNumber.replace(/\s+/g, '')}`;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    const subject = encodeURIComponent(`${formData.subject} — ${formData.name}`);
    const body = encodeURIComponent(`${formData.message}\n\n${formData.name}\n${formData.email}`);
    setDraftNotice('Votre application e-mail va s’ouvrir avec le message prérempli.');
    window.location.href = `mailto:${emailAddress}?subject=${subject}&body=${body}`;
  };

  return (
    <section ref={sectionRef} id="contact" className="contact-section">
      <div className="section-container">
        
        {/* Section Header */}
        <motion.div style={{ opacity: headingOpacity, y: headingY }} className="section-head-editorial">
          <div className="section-kicker">
            <span className="kicker-title">Contact</span>
          </div>
          <h2 className="section-main-title">
            Prenons contact pour concrétiser vos projets d'ingénierie.
          </h2>
          <p className="section-lead-desc">
            Vous recherchez un étudiant ingénieur rigoureux pour renforcer votre équipe technique ? 
            Je suis à votre écoute pour échanger sur vos défis technologiques et vos opportunités de stage.
          </p>
          <SectionObject shape="ring" variant="dog" />
        </motion.div>

        {/* Contact Grid: Info + Form */}
        <motion.div style={{ y: contentY }} className="contact-content-grid">
          
          {/* Left Column: Direct Coordinates */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.68, ease: contactEase }}
            className="contact-direct-info"
          >
            <div className="contact-card-editorial glass-panel">
              <h4 className="card-title">Me joindre</h4>
              
              <div className="contact-links-list">
                {/* Email Item */}
                <div className="contact-item-row interactive">
                  <div className="item-text-box">
                    <span className="item-label">E-mail</span>
                    <a href={`mailto:${emailAddress}`} className="item-value">{emailAddress}</a>
                  </div>
                  <button type="button" onClick={handleCopyEmail} className="copy-action-btn interactive" title="Copier l'e-mail" aria-label={copiedEmail ? 'E-mail copié' : "Copier l'adresse e-mail"}>
                    {copiedEmail ? <Check size={16} className="text-cyan" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Phone Item */}
                <div className="contact-item-row interactive">
                  <div className="item-text-box">
                    <span className="item-label">Téléphone</span>
                    <a href={`tel:${phoneNumber.replace(/\s+/g, '')}`} className="item-value">{phoneNumber}</a>
                  </div>
                  <button type="button" onClick={handleCopyPhone} className="copy-action-btn interactive" title="Copier le numéro" aria-label={copiedPhone ? 'Numéro copié' : 'Copier le numéro de téléphone'}>
                    {copiedPhone ? <Check size={16} className="text-cyan" /> : <Copy size={16} />}
                  </button>
                </div>

                {/* Location Item */}
                <div className="contact-item-row">
                  <div className="item-text-box">
                    <span className="item-label">Adresse</span>
                    <span className="item-value static">IAV 214 H, Iavoloha — Antananarivo, Madagascar</span>
                    <span className="item-sub">Fuseau horaire UTC+3 (EAT) · Mobilité internationale étudiée</span>
                  </div>
                </div>

                {/* Calendar availability item */}
                <div className="contact-item-row">
                  <div className="item-text-box">
                    <span className="item-label">Disponibilité</span>
                    <span className="item-value static highlight-cyan">30 décembre 2026 (Durée : 6 mois)</span>
                  </div>
                </div>
              </div>

              {/* Social Profiles Strip */}
              <div className="contact-socials-block">
                <div className="socials-buttons-row">
                  <a
                    href="https://github.com/Panda0831"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link interactive"
                  >
                    <span>GitHub</span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/manjaka-fanamby-0365b52ab/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link interactive"
                  >
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Message Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.68, delay: 0.08, ease: contactEase }}
            className="contact-form-column"
          >
            <div className="contact-form-card glass-panel">
              <h4 className="card-title">Écrire un message</h4>
              
              <form onSubmit={handleSubmit} className="swiss-contact-form">
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="contact-name" className="form-label">
                          Votre Nom & Entreprise <span className="req">*</span>
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Ex: Jean Dupont (TechCorp)"
                          className="form-input interactive"
                        />
                      </div>

                      <div className="form-group">
                        <label htmlFor="contact-email" className="form-label">
                          Votre E-mail Professionnel <span className="req">*</span>
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="jean.dupont@entreprise.com"
                          className="form-input interactive"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-subject" className="form-label">
                        Objet de votre message
                      </label>
                      <select
                        id="contact-subject"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="form-input form-select interactive"
                      >
                        <option value="Proposition de Stage">Proposition de Stage de Fin d'Études (6 mois)</option>
                        <option value="Entretien Préalable">Entretien préalable / Échange RH</option>
                        <option value="Collaboration Projet">Discussion technique / Projet logiciel</option>
                        <option value="Autre Demande">Autre demande</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-message" className="form-label">
                        Votre Message <span className="req">*</span>
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        rows="5"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Présentez brièvement votre entreprise, les missions du stage ou vos questions..."
                        className="form-input form-textarea interactive"
                      />
                    </div>

                    <div className="form-footer-action">
                      <button
                        type="submit"
                        className="btn-swiss-primary btn-submit interactive"
                      >
                        <span>Préparer mon e-mail</span>
                        <Send size={16} />
                      </button>

                      <span className="form-privacy-note">
                        Je réponds en général sous 24 à 48 heures ouvrées.
                      </span>
                    </div>
        {draftNotice && <p className="form-privacy-note" role="status" aria-live="polite">{draftNotice}</p>}
              </form>
            </div>
          </motion.div>

        </motion.div>

      </div>
    </section>
  );
}
