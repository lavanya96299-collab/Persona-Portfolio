import { Cpu } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import SkillIcon from '../components/SkillIcon';
import { SKILLS } from '../data/portfolioData';
import './Skills.css';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <Cpu size={14} aria-hidden="true" />
              <span>Technical Skills</span>
            </span>
            <h2 className="section-title">Core Technologies I Build With</h2>
            <p className="section-subtitle">
              Foundational programming languages, web technologies, and databases
              powering my software and full-stack projects.
            </p>
          </div>
        </ScrollReveal>

        <div className="skills__grid">
          {SKILLS.map((skill, index) => (
            <ScrollReveal key={skill.id} delay={index * 70}>
              <article className="skill-card glass-card">
                <div className="skill-card__top">
                  <div className="skill-card__icon">
                    <SkillIcon id={skill.id} />
                  </div>
                  <span className="skill-card__category">{skill.category}</span>
                </div>

                <h3 className="skill-card__name">{skill.name}</h3>
                <p className="skill-card__desc">{skill.description}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
