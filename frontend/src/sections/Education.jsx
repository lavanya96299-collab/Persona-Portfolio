import { GraduationCap, Award, Calendar } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import { EDUCATION_TIMELINE } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <span className="section-eyebrow">
              <GraduationCap size={14} aria-hidden="true" />
              <span>Education</span>
            </span>
            <h2 className="section-title">Academic Timeline</h2>
            <p className="section-subtitle">
              Academic foundation in Computer Science and Engineering and secondary
              schooling.
            </p>
          </div>
        </ScrollReveal>

        <div className="timeline">
          {EDUCATION_TIMELINE.map((item, index) => (
            <ScrollReveal key={item.id} delay={index * 100}>
              <div className="timeline__item">
                <div className="timeline__marker" aria-hidden="true">
                  <span className="timeline__dot" />
                </div>

                <article className="timeline__card glass-card">
                  <div className="timeline__top">
                    <span className="timeline__period">
                      <Calendar size={14} aria-hidden="true" />
                      <span>{item.period}</span>
                    </span>

                    <span className="timeline__score">
                      <Award size={14} aria-hidden="true" />
                      <span>
                        {item.scoreLabel}: <strong>{item.scoreValue}</strong>
                      </span>
                    </span>
                  </div>

                  <h3 className="timeline__institution">{item.institution}</h3>
                  <p className="timeline__qualification">{item.qualification}</p>
                  <p className="timeline__details">{item.details}</p>
                </article>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
