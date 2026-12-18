import { Compass, Layers, Rocket, BookOpen } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { PERSONAL_INFO } from '../data/portfolioData';
import './About.css';

const HIGHLIGHTS = [
  {
    icon: Layers,
    title: 'Full Stack Web Development',
    description:
      'Building responsive user interfaces in React paired with structured Node.js, Express, and MongoDB backends.',
  },
  {
    icon: Rocket,
    title: 'Real-World Applications',
    description:
      'Focused on solving practical societal and safety challenges through clean, maintainable software design.',
  },
  {
    icon: BookOpen,
    title: 'Continuous Learning',
    description:
      'Eager to explore modern frameworks, cloud deployment workflows, and stronger software engineering practices.',
  },
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <Compass size={14} aria-hidden="true" />
              <span>About Me</span>
            </span>
            <h2 className="section-title">
              Curious Engineer Driven by Practical Problem Solving
            </h2>
            <p className="section-subtitle">
              Passionate about software craftsmanship, modern web technologies, and
              turning ideas into dependable applications.
            </p>
          </div>
        </ScrollReveal>

        <div className="about__grid">
          <ScrollReveal>
            <div className="about__story glass-card">
              <p>
                I am <strong>{PERSONAL_INFO.name}</strong>, a third-year{' '}
                <strong>{PERSONAL_INFO.department}</strong> student at{' '}
                <strong>{PERSONAL_INFO.college}</strong> (Class of{' '}
                {PERSONAL_INFO.graduationYear}). My primary interest lies in{' '}
                <strong>full-stack development</strong> and{' '}
                <strong>software engineering</strong>, where I enjoy connecting
                thoughtful frontend experiences with reliable backend APIs and
                databases.
              </p>
              <p>
                I enjoy building real-world applications—from digital citizen
                grievance portals to AI-assisted safety systems and full-stack web
                platforms. Across every project, I focus on writing clean code,
                understanding how data flows end-to-end, and improving usability.
              </p>
              <p>
                I am actively seeking internship and entry-level software
                development opportunities where I can contribute to meaningful
                products, collaborate with experienced engineers, and keep learning
                new technologies.
              </p>

              <div className="about__facts">
                <div className="about__fact">
                  <span className="about__fact-label">Degree</span>
                  <span className="about__fact-value">B.E. CSE (3rd Year)</span>
                </div>
                <div className="about__fact">
                  <span className="about__fact-label">Graduation</span>
                  <span className="about__fact-value">{PERSONAL_INFO.graduationYear}</span>
                </div>
                <div className="about__fact">
                  <span className="about__fact-label">CGPA</span>
                  <span className="about__fact-value">{PERSONAL_INFO.cgpa}</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <div className="about__pillars">
            {HIGHLIGHTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <ScrollReveal key={item.title} delay={index * 90}>
                  <article className="about__pillar glass-card">
                    <div className="about__pillar-icon" aria-hidden="true">
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className="about__pillar-title">{item.title}</h3>
                      <p className="about__pillar-desc">{item.description}</p>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
