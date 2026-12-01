import React, { useState } from "react";
import { Mail, Phone, MapPin, Copy, Check, ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    let success = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(PROFILE.email);
        success = true;
      }
    } catch {
      success = false;
    }

    if (!success) {
      const input = document.createElement("input");
      input.value = PROFILE.email;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      document.body.appendChild(input);
      input.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      document.body.removeChild(input);
    }

    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section id="contact" className="section-padding section contact-section">
      <div className="section-container">
        <div className="contact-content">
          <p className="eyebrow">06 · LET&apos;S CONNECT</p>
          <h2>
            Ready for the
            <br />
            <span className="gradient-text">next opportunity?</span>
          </h2>
          <p>
            I&apos;m open to Java Backend Developer and Spring Boot opportunities in India and UAE.
            Let&apos;s connect and discuss how I can contribute to your engineering team.
          </p>

          <div className="contact-cta-group">
            <a href={`mailto:${PROFILE.email}`} className="btn btn-primary contact-button">
              Get In Touch <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              className={`btn btn-outline ${copied ? "copied" : ""}`}
              onClick={handleCopyEmail}
            >
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
              <span>{copied ? "Copied!" : "Copy Email Address"}</span>
            </button>
          </div>

          <div className="contact-details">
            <div>
              <span>
                <Mail size={13} aria-hidden="true" /> EMAIL
              </span>
              <a href={`mailto:${PROFILE.email}`} className="underline-link">
                {PROFILE.email}
              </a>
            </div>
            <div>
              <span>
                <Phone size={13} aria-hidden="true" /> PHONE
              </span>
              <a href={PROFILE.phoneHref} className="underline-link">
                {PROFILE.phone}
              </a>
            </div>
            <div>
              <span>
                <MapPin size={13} aria-hidden="true" /> LOCATION
              </span>
              <p>{PROFILE.location}</p>
            </div>
          </div>

          <div className="contact-socials">
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="underline-link">
              LinkedIn ↗
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="underline-link">
              GitHub ↗
            </a>
            <a href={PROFILE.resumePath} download className="underline-link">
              <Download size={14} aria-hidden="true" /> Resume PDF
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
