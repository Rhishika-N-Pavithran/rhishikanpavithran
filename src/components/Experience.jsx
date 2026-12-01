import React from "react";
import { Briefcase, MapPin } from "lucide-react";
import { EXPERIENCES } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="experience" className="section-padding section">
      <div className="section-container">
        <div className="section-heading">
          <p className="eyebrow">02 · PROFESSIONAL JOURNEY</p>
          <h2>
            Experience &amp; <span className="gradient-text">growth.</span>
          </h2>
        </div>

        <div className="timeline">
          {EXPERIENCES.map((exp) => (
            <article className="timeline-item reveal" key={exp.id}>
              <span className="timeline-marker" aria-hidden="true" />
              <div className="timeline-content">
                <div className="timeline-top">
                  <span className="timeline-date">{exp.period}</span>
                  {exp.isCurrent && <span className="current-badge">CURRENT ROLE</span>}
                </div>

                <h3>{exp.role}</h3>
                <h4>
                  <Briefcase size={14} aria-hidden="true" /> {exp.company}
                </h4>

                {exp.location && (
                  <p className="timeline-location">
                    <MapPin size={13} aria-hidden="true" /> {exp.location}
                  </p>
                )}

                {exp.description && <p className="internship-description">{exp.description}</p>}

                {exp.subroles &&
                  exp.subroles.map((sub) => (
                    <div key={sub.title}>
                      <div className="experience-subrole">
                        <h5>{sub.title}</h5>
                        <span>{sub.period}</span>
                      </div>
                      <ul>
                        {sub.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}

                <div className="experience-tech">
                  {exp.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
