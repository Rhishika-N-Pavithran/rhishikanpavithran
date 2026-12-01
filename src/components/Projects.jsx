import React, { useState } from "react";
import { ArrowUpRight, Layers, Sparkles, Database } from "lucide-react";
import { PROJECTS } from "../data/portfolioData";
import ProjectModal from "./ProjectModal";

function ProjectPreview({ project }) {
  if (project.previewType === "erp") {
    return (
      <div className="project-visual project-erp">
        <span className="project-visual-label">{project.visualTag}</span>
        <div className="erp-visual">
          <div className="erp-top">
            <span>{project.previewData.headerLeft}</span>
            <span>{project.previewData.headerRight}</span>
          </div>
          <div className="erp-blocks">
            {project.previewData.blocks.map((block) => (
              <div key={block.label}>
                {block.label}
                <br />
                <strong>{block.title}</strong>
              </div>
            ))}
          </div>
          <div className="erp-bottom">{project.previewData.footer}</div>
        </div>
      </div>
    );
  }

  if (project.previewType === "resort") {
    return (
      <div className="project-visual project-resort">
        <span className="project-visual-label">{project.visualTag}</span>
        <div className="resort-visual">
          <span>{project.previewData.eyebrow}</span>
          <h3>
            {project.previewData.titleLines[0]}
            <br />
            {project.previewData.titleLines[1]}
          </h3>
          <div className="resort-line" />
          <p>{project.previewData.subtitle}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="project-visual project-fintech">
      <span className="project-visual-label">{project.visualTag}</span>
      <div className="fintech-visual">
        <div className="fintech-label">{project.previewData.label}</div>
        <div className="fintech-balance">
          {project.previewData.title}
          <strong>{project.previewData.subtitle}</strong>
        </div>
        <div className="fintech-mini-row">
          {project.previewData.tiles.map((tile) => (
            <span key={tile}>{tile}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  const getCategoryIcon = (type) => {
    if (type === "erp") return <Layers size={14} aria-hidden="true" />;
    if (type === "resort") return <Sparkles size={14} aria-hidden="true" />;
    return <Database size={14} aria-hidden="true" />;
  };

  return (
    <section id="projects" className="section-padding section section-alt">
      <div className="section-container">
        <div className="section-heading">
          <p className="eyebrow">01 · SELECTED WORK</p>
          <h2>
            Projects &amp; <span className="gradient-text">production proof.</span>
          </h2>
          <p className="section-description">
            Explore the core engineering systems I have built across retail Jewellery ERP,
            hospitality, and fintech—click <strong>View More</strong> on any project for
            architecture, business context, challenges, and contributions.
          </p>
        </div>

        <div className="projects-mosaic">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`project-card reveal ${project.featured ? "project-featured" : "project-compact"}`}
            >
              <ProjectPreview project={project} />

              <div className="project-information">
                <div className="project-meta-top">
                  <span className="project-category">
                    {getCategoryIcon(project.previewType)}
                    {project.category}
                  </span>
                  <span className="project-number">{project.number}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.shortDescription}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-card-footer">
                  <button
                    type="button"
                    className="btn btn-primary btn-view-more"
                    onClick={() => setSelectedProject(project)}
                  >
                    View More <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                  <span className="project-note">{project.note}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}
