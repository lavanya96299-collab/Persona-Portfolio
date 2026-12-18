import { Github, Linkedin, Mail, Code2 } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScroll = (e, sectionId) => {
    e.preventDefault();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand-block">
          <div className="footer__brand">
            <span className="footer__logo" aria-hidden="true">
              <Code2 size={17} />
            </span>
            <span>{PERSONAL_INFO.name}</span>
          </div>
          <p className="footer__tagline">
            {PERSONAL_INFO.role} &middot; {PERSONAL_INFO.subtitle}
          </p>
        </div>

        <nav className="footer__nav" aria-label="Footer Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleScroll(e, link.id)}
              className="footer__link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="footer__socials">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-btn"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-btn"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="footer__social-btn"
            aria-label="Send Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          &copy; {currentYear} {PERSONAL_INFO.name}. Built with React, Node.js,
          Express &amp; MongoDB.
        </p>
      </div>
    </footer>
  );
}
