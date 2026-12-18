import { useEffect, useState } from 'react';
import { Code2, Menu, X, FileDown } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';
import './Navbar.css';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="#home"
          className="navbar__brand"
          onClick={(e) => handleNavClick(e, 'home')}
          aria-label="Lavanya Portfolio Home"
        >
          <span className="navbar__logo-badge" aria-hidden="true">
            <Code2 size={18} />
          </span>
          <span className="navbar__brand-text">
            {PERSONAL_INFO.name}
            <span className="navbar__brand-dot">.dev</span>
          </span>
        </a>

        <nav className="navbar__links" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`navbar__link ${
                activeSection === link.id ? 'navbar__link--active' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="navbar__actions">
          <a
            href={PERSONAL_INFO.resumeFile}
            download="Lavanya_Resume.pdf"
            className="navbar__resume-btn"
          >
            <FileDown size={16} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`navbar__mobile-drawer ${menuOpen ? 'is-open' : ''}`}
      >
        <nav className="navbar__mobile-links" aria-label="Mobile Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className={`navbar__mobile-link ${
                activeSection === link.id ? 'navbar__mobile-link--active' : ''
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={PERSONAL_INFO.resumeFile}
            download="Lavanya_Resume.pdf"
            className="btn btn-primary navbar__mobile-resume"
            onClick={() => setMenuOpen(false)}
          >
            <FileDown size={17} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
