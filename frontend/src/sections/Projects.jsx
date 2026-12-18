import { useEffect, useState } from 'react';
import { FolderGit2, Github, ArrowUpRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import ProjectModal from '../components/ProjectModal';
import { getProjects } from '../services/projects';
import './Projects.css';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    getProjects()
      .then(setProjects)
      .catch(() => setLoadError('Projects are temporarily unavailable.'));
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <FolderGit2 size={14} aria-hidden="true" />
              <span>Featured Projects</span>
            </span>
            <h2 className="section-title">Selected Engineering Work</h2>
            <p className="section-subtitle">
              Real-world full-stack, civic-tech, and AI safety applications focused on
              practical impact and clean architecture.
            </p>
          </div>
        </ScrollReveal>

        <div className="projects__grid">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={index * 90}>
              <article className="project-card glass-card">
                <div className="project-card__header">
                  <span className="project-card__index">
                    0{index + 1}
                  </span>
                  <span className="project-card__category">{project.category}</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__desc">{project.shortDescription}</p>

                <ul className="project-card__highlights">
                  {project.highlights.slice(0, 3).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <div className="project-card__tech" aria-label="Technologies used">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="project-card__tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-card__actions">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary project-card__btn"
                  >
                    <Github size={16} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>

                  <button
                    type="button"
                    className="btn btn-primary project-card__btn"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>View Details</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
        {loadError && <p role="status" className="section-subtitle">{loadError}</p>}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
