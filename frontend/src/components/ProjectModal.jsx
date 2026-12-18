import { useEffect } from 'react';
import { X, Github, CheckCircle2, Layers } from 'lucide-react';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="modal-card glass-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-card__header">
          <div>
            <span className="modal-card__category">{project.category}</span>
            <h3 id="project-modal-title" className="modal-card__title">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="modal-card__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} />
          </button>
        </div>

        <p className="modal-card__description">{project.shortDescription}</p>

        <div className="modal-card__section">
          <h4 className="modal-card__section-title">Key Capabilities</h4>
          <ul className="modal-card__list">
            {project.highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={17} className="modal-card__check" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-card__section">
          <h4 className="modal-card__section-title">
            <Layers size={16} aria-hidden="true" />
            <span>Technical Approach</span>
          </h4>
          <p className="modal-card__note">{project.architectureNote}</p>
        </div>

        <div className="modal-card__section">
          <h4 className="modal-card__section-title">Technologies</h4>
          <div className="modal-card__tags">
            {project.technologies.map((tech) => (
              <span key={tech} className="modal-card__tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-card__footer">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <Github size={18} aria-hidden="true" />
            <span>Visit GitHub Profile</span>
          </a>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
