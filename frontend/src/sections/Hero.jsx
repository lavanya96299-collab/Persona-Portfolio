import {
  Download,
  FolderGit2,
  Github,
  Linkedin,
  Mail,
  Sparkles,
  GraduationCap,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import profileAvatar from '../assets/profile-avatar.svg';
import './Hero.css';

export default function Hero() {
  const handleViewProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__badge">
            <Sparkles size={14} aria-hidden="true" />
            <span>3rd Year B.E. CSE &middot; Class of {PERSONAL_INFO.graduationYear}</span>
          </div>

          <p className="hero__greeting">
            Hello, I&apos;m <span className="hero__name">{PERSONAL_INFO.name}</span>
          </p>

          <h1 className="hero__title">{PERSONAL_INFO.role}</h1>

          <p className="hero__subtitle">{PERSONAL_INFO.subtitle}</p>

          <p className="hero__description">{PERSONAL_INFO.heroIntro}</p>

          <div className="hero__cta-group">
            <a
              href={PERSONAL_INFO.resumeFile}
              download="Lavanya_Resume.pdf"
              className="btn btn-primary"
            >
              <Download size={18} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              onClick={handleViewProjects}
              className="btn btn-secondary"
            >
              <FolderGit2 size={18} aria-hidden="true" />
              <span>View Projects</span>
            </a>
          </div>

          <div className="hero__socials" aria-label="Social Links">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="GitHub"
            >
              <Github size={19} aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hero__social-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={19} aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="hero__social-link"
              aria-label="Email"
            >
              <Mail size={19} aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__profile-frame glass-card">
            <div className="hero__orbit-glow" aria-hidden="true" />
            <div className="hero__avatar-ring">
              {/* Replace src with your personal photo path when ready */}
              <img
                src={profileAvatar}
                alt="Lavanya - Aspiring Full Stack Developer profile placeholder"
                className="hero__avatar-img"
              />
            </div>

            <div className="hero__profile-meta">
              <div className="hero__meta-row">
                <GraduationCap size={17} className="hero__meta-icon" aria-hidden="true" />
                <span>{PERSONAL_INFO.college}</span>
              </div>
              <div className="hero__stack-pills" aria-label="Core Stack">
                <span>React</span>
                <span>Node.js</span>
                <span>Express</span>
                <span>MongoDB</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
