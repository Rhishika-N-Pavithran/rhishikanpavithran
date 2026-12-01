import React from "react";
import { ABOUT } from "../data/portfolioData";

export default function About() {
  return (
    <section id="about" className="section-padding section section-alt">
      <div className="section-container">
        <div className="section-heading">
          <p className="eyebrow">03 · A LITTLE ABOUT ME</p>
          <h2>
            Beyond writing code, <span className="gradient-text">solving problems.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-main">
            <p className="about-lead">{ABOUT.lead}</p>
            {ABOUT.paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>

          <div className="about-side">
            {ABOUT.pillars.map((pillar) => (
              <article className="about-highlight reveal" key={pillar.number}>
                <span className="highlight-number">{pillar.number}</span>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="specialization-block">
          <div className="specialization-header">
            <p className="eyebrow">MY SPECIALIZATION</p>
            <h3>
              What I <span className="gradient-text">build.</span>
            </h3>
          </div>

          <div className="specialization-grid">
            {ABOUT.specializations.map((spec) => (
              <article className="specialization-card reveal" key={spec.number}>
                <span className="specialization-number">{spec.number}</span>
                <div className="specialization-symbol" aria-hidden="true">
                  {spec.symbol}
                </div>
                <h4>{spec.title}</h4>
                <p>{spec.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
