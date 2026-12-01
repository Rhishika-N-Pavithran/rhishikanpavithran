import React, { useEffect, useRef } from "react";
import {
  X,
  Target,
  CheckCircle2,
  UserCheck,
  Wrench,
  Lightbulb,
  Award,
  FileText
} from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  const { details } = project;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="project-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <div className="modal-header">
          <div>
            <span className="project-category">{project.category}</span>
            <h3 id="modal-project-title">{project.title}</h3>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-section">
            <h4>
              <FileText size={16} aria-hidden="true" /> Project Overview
            </h4>
            <p>{details.overview}</p>
          </div>

          <div className="modal-section">
            <h4>
              <Target size={16} aria-hidden="true" /> Purpose &amp; Business Problem
            </h4>
            <p>{details.purposeAndProblem}</p>
          </div>

          <div className="modal-section">
            <h4>
              <CheckCircle2 size={16} aria-hidden="true" /> Key Features &amp; Functionalities
            </h4>
            <ul className="modal-list">
              {details.keyFeatures.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <div className="modal-two-col">
            <div className="modal-section modal-callout">
              <h4>
                <UserCheck size={16} aria-hidden="true" /> My Role &amp; Responsibilities
              </h4>
              <p>{details.roleAndResponsibilities}</p>
            </div>

            <div className="modal-section modal-callout">
              <h4>
                <Wrench size={16} aria-hidden="true" /> Technologies Used
              </h4>
              <div className="project-tags modal-tags">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <span className="project-note">{project.note}</span>
            </div>
          </div>

          <div className="modal-section">
            <h4>
              <Lightbulb size={16} aria-hidden="true" /> Challenges &amp; Solutions
            </h4>
            <p>{details.challengesAndSolutions}</p>
          </div>

          <div className="modal-section modal-highlight-box">
            <h4>
              <Award size={16} aria-hidden="true" /> My Contributions &amp; Learning Outcomes
            </h4>
            <p>{details.contributionsAndOutcomes}</p>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Back to Projects
          </button>
        </div>
      </div>
    </div>
  );
}
