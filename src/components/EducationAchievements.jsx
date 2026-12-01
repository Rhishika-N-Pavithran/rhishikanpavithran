import React, { useState } from "react";
import { Award, BadgeCheck, BookOpen, X } from "lucide-react";
import { EDUCATION, CERTIFICATIONS_AND_ACHIEVEMENTS } from "../data/portfolioData";

function AtlassianBadgeGraphic() {
  return (
    <svg
      className="atlassian-badge-svg"
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Atlassian Jira Learning Completion Badge Preview"
    >
      <defs>
        <linearGradient id="jiraBadgeGrad" x1="12" y1="10" x2="98" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#94b8ff" />
          <stop offset="50%" stopColor="#6d4aff" />
          <stop offset="100%" stopColor="#4f94f0" />
        </linearGradient>
      </defs>
      <path
        d="M55 8L95 25V54C95 77 77.5 96.5 55 103C32.5 96.5 15 77 15 54V25L55 8Z"
        fill="url(#jiraBadgeGrad)"
        opacity="0.16"
        stroke="url(#jiraBadgeGrad)"
        strokeWidth="2.4"
      />
      <path
        d="M55 16L87 29.8V53.5C87 72 73 87.8 55 93.4C37 87.8 23 72 23 53.5V29.8L55 16Z"
        fill="var(--surface)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      {/* Jira-inspired twin geometric chevrons */}
      <path d="M40 44H56V60L48 52L40 44Z" fill="#2684FF" />
      <path d="M54 54H70V70L62 62L54 54Z" fill="#6d4aff" />
      <circle cx="77" cy="30" r="9" fill="#2684FF" />
      <path d="M73.5 30L76 32.5L80.5 27.5" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function EducationAchievements() {
  const [badgePreviewOpen, setBadgePreviewOpen] = useState(false);

  const jiraAchievement = CERTIFICATIONS_AND_ACHIEVEMENTS.find((item) => item.id === "atlassian-jira");
  const courses = CERTIFICATIONS_AND_ACHIEVEMENTS.filter((item) => item.id !== "atlassian-jira");

  return (
    <section id="education" className="section-padding section section-alt">
      <div className="section-container">
        <div className="section-heading">
          <p className="eyebrow">05 · ACADEMIC BACKGROUND &amp; LEARNING</p>
          <h2>
            Education, Certifications &amp; <span className="gradient-text">Achievements.</span>
          </h2>
        </div>

        {/* Horizontal 3-step academic progression */}
        <div className="education-stepper" aria-label="Academic progression timeline">
          {EDUCATION.map((edu, index) => (
            <article
              key={edu.step}
              className={`stepper-card reveal ${edu.isCurrent ? "stepper-current" : ""}`}
            >
              <div className="stepper-track-head">
                <span
                  className={`stepper-node ${edu.isCurrent ? "stepper-node-active" : ""}`}
                  aria-hidden="true"
                >
                  {edu.step}
                </span>
                {index < EDUCATION.length - 1 && <span className="stepper-line" aria-hidden="true" />}
              </div>
              <span className="education-date">{edu.period}</span>
              <h3>{edu.degree}</h3>
              <p>{edu.institution}</p>
              <span className={`education-status ${edu.isCurrent ? "education-status-active" : ""}`}>
                {edu.status}
              </span>
            </article>
          ))}
        </div>

        {/* Certifications & Achievements Showcase */}
        <div className="certifications-block">
          <h3 className="column-heading">Certifications &amp; Achievements</h3>

          {jiraAchievement && (
            <article className="achievement-featured reveal">
              <div className="achievement-badge-box">
                <AtlassianBadgeGraphic />
              </div>

              <div className="achievement-info">
                <div className="achievement-tags">
                  <span className="achievement-pill">
                    <BadgeCheck size={14} aria-hidden="true" />
                    {jiraAchievement.badgeSubtitle}
                  </span>
                  <span className="achievement-status-pill">{jiraAchievement.status}</span>
                </div>

                <h4>{jiraAchievement.title}</h4>
                <p className="achievement-issuer">
                  Issued by <strong>{jiraAchievement.issuer}</strong>
                </p>
                <p className="achievement-note">{jiraAchievement.note}</p>

                <div className="achievement-actions">
                  <button
                    type="button"
                    className="btn btn-outline"
                    onClick={() => setBadgePreviewOpen(true)}
                  >
                    <Award size={16} aria-hidden="true" />
                    Preview Completion Badge
                  </button>
                </div>
              </div>
            </article>
          )}

          <div className="certifications-grid">
            {courses.map((cert) => (
              <article className="certification-card reveal" key={cert.id}>
                <span className="certificate-icon" aria-hidden="true">
                  <BookOpen size={20} />
                </span>
                <div>
                  <span className="cert-status-mini">{cert.status}</span>
                  <h4>{cert.title}</h4>
                  <p>{cert.issuer}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {badgePreviewOpen && jiraAchievement && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setBadgePreviewOpen(false);
          }}
        >
          <div className="project-modal badge-modal" role="dialog" aria-modal="true" aria-labelledby="badge-modal-title">
            <div className="modal-header">
              <div>
                <span className="project-category">LEARNING ACHIEVEMENT BADGE</span>
                <h3 id="badge-modal-title">{jiraAchievement.title}</h3>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setBadgePreviewOpen(false)}
                aria-label="Close badge preview"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="badge-modal-body">
              <div className="badge-preview-showcase">
                <AtlassianBadgeGraphic />
              </div>
              <div className="badge-preview-meta">
                <p>
                  <strong>Course Name:</strong> {jiraAchievement.title}
                </p>
                <p>
                  <strong>Issuing Organization:</strong> {jiraAchievement.issuer}
                </p>
                <p>
                  <strong>Completion Status:</strong> {jiraAchievement.status}
                </p>
                <p className="badge-clarification">{jiraAchievement.note}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
