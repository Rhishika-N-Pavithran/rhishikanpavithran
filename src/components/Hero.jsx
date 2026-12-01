import React, { useState } from "react";
import { ArrowUpRight, Download, Copy, Check, MapPin } from "lucide-react";
import { PROFILE, RECRUITER_HIGHLIGHTS } from "../data/portfolioData";

export default function Hero() {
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
    <section id="home" className="hero section-padding">
      <div className="hero-bg-mesh" aria-hidden="true" />
      <div className="section-container">
        <div className="hero-grid">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot" aria-hidden="true" />
              {PROFILE.availability}
            </div>

            <p className="eyebrow">{PROFILE.eyebrow}</p>

            <h1>
              {PROFILE.headlineStart}{" "}
              <span className="gradient-text">{PROFILE.headlineAccent}</span>
            </h1>

            <p className="hero-role">
              {PROFILE.roleLine.map((item, index) => (
                <React.Fragment key={item}>
                  {index > 0 && <span aria-hidden="true">·</span>}
                  {item}
                </React.Fragment>
              ))}
            </p>

            <p className="hero-description">{PROFILE.description}</p>

            <p className="hero-location">
              <MapPin size={15} className="location-icon" aria-hidden="true" />
              <span>{PROFILE.location}</span>
              <span className="location-separator" aria-hidden="true">·</span>
              <span>{PROFILE.relocation}</span>
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary">
                Explore My Work <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a href={PROFILE.resumePath} className="btn btn-outline" download>
                Download Resume <Download size={16} aria-hidden="true" />
              </a>
              <button
                type="button"
                className={`btn btn-ghost ${copied ? "copied" : ""}`}
                onClick={handleCopyEmail}
              >
                {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                <span>{copied ? "Copied!" : "Copy Email"}</span>
              </button>
            </div>

            <div className="social-links">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="underline-link">
                GitHub ↗
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="underline-link">
                LinkedIn ↗
              </a>
              <a href={`mailto:${PROFILE.email}`} className="underline-link">
                {PROFILE.email} ↗
              </a>
            </div>
          </div>

          {/* Animated Pastel Girl-with-Laptop Illustration */}
          <div className="hero-visual" aria-label="Animated illustration of Rhishika coding on a laptop">
            <div className="illustration-stage">
              <div className="glow-orb orb-lavender" aria-hidden="true" />
              <div className="glow-orb orb-pink" aria-hidden="true" />
              <div className="glow-orb orb-blue" aria-hidden="true" />

              <svg
                className="dev-girl-svg"
                viewBox="0 0 460 430"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="Animated developer girl working on her laptop"
              >
                <defs>
                  <linearGradient id="backdropArch" x1="65" y1="35" x2="395" y2="390" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="var(--illo-arch-1)" />
                    <stop offset="55%" stopColor="var(--illo-arch-2)" />
                    <stop offset="100%" stopColor="var(--illo-arch-3)" />
                  </linearGradient>
                  <linearGradient id="sweaterGrad" x1="150" y1="215" x2="305" y2="345" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="var(--illo-sweater-1)" />
                    <stop offset="100%" stopColor="var(--illo-sweater-2)" />
                  </linearGradient>
                  <linearGradient id="laptopShell" x1="145" y1="240" x2="315" y2="345" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="var(--illo-laptop-1)" />
                    <stop offset="100%" stopColor="var(--illo-laptop-2)" />
                  </linearGradient>
                  <linearGradient id="screenGlow" x1="160" y1="245" x2="300" y2="335" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="var(--illo-screen-1)" />
                    <stop offset="100%" stopColor="var(--illo-screen-2)" />
                  </linearGradient>
                  <linearGradient id="hairGrad" x1="175" y1="75" x2="290" y2="230" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#3a2c4f" />
                    <stop offset="100%" stopColor="#221933" />
                  </linearGradient>
                </defs>

                <path
                  d="M85 368V190C85 107.157 152.157 40 235 40C317.843 40 385 107.157 385 190V368H85Z"
                  fill="url(#backdropArch)"
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                />

                <g opacity="0.26" stroke="var(--primary)" strokeWidth="1">
                  <line x1="120" y1="126" x2="350" y2="126" />
                  <line x1="100" y1="186" x2="370" y2="186" />
                  <line x1="235" y1="50" x2="235" y2="316" />
                </g>

                <g className="sparkle-group">
                  <path className="sparkle sparkle-1" d="M126 108L129 116L137 119L129 122L126 130L123 122L115 119L123 116L126 108Z" fill="var(--rose)" />
                  <path className="sparkle sparkle-2" d="M336 101L338.5 107.5L345 110L338.5 112.5L336 119L333.5 112.5L327 110L333.5 107.5L336 101Z" fill="var(--teal)" />
                  <circle className="sparkle sparkle-3" cx="352" cy="182" r="4" fill="var(--primary)" opacity="0.65" />
                  <circle className="sparkle sparkle-1" cx="114" cy="200" r="3.5" fill="var(--mint)" opacity="0.7" />
                </g>

                <rect x="162" y="178" width="146" height="145" rx="34" fill="var(--illo-chair)" stroke="var(--border)" strokeWidth="1.5" />

                <g className="girl-upper">
                  <circle cx="235" cy="75" r="24" fill="url(#hairGrad)" />
                  <rect x="219" y="92" width="32" height="8" rx="4" fill="var(--rose)" />
                  <path d="M174 148C172 106 198 84 235 84C272 84 298 106 296 148C295 174 290 198 280 214H190C180 198 175 174 174 148Z" fill="url(#hairGrad)" />

                  <path d="M150 324C152 250 182 218 235 218C288 218 318 250 320 324H150Z" fill="url(#sweaterGrad)" />
                  <path d="M210 221C218 235 252 235 260 221" stroke="var(--illo-collar)" strokeWidth="6" strokeLinecap="round" />

                  <rect x="223" y="192" width="24" height="32" rx="12" fill="#f3c5ad" />
                  <path d="M223 201C231 208 239 208 247 201" fill="#e4ae93" />

                  <circle cx="192" cy="154" r="9" fill="#f3c5ad" />
                  <circle cx="278" cy="154" r="9" fill="#f3c5ad" />
                  <circle cx="191" cy="161" r="2.8" fill="var(--rose)" />
                  <circle cx="279" cy="161" r="2.8" fill="var(--rose)" />

                  <path d="M194 143C194 114 211 99 235 99C259 99 276 114 276 143C276 175 257 199 235 199C213 199 194 175 194 143Z" fill="#f7cfb8" />

                  <ellipse cx="209" cy="161" rx="9" ry="5" fill="#f29cb8" opacity="0.42" />
                  <ellipse cx="261" cy="161" rx="9" ry="5" fill="#f29cb8" opacity="0.42" />

                  <path d="M208 135C213 132 220 132 224 135" stroke="#3c2b4f" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M246 135C250 132 257 132 262 135" stroke="#3c2b4f" strokeWidth="2.4" strokeLinecap="round" />

                  <g className="girl-eyes">
                    <circle cx="217" cy="147" r="4.5" fill="#291d3a" />
                    <circle cx="253" cy="147" r="4.5" fill="#291d3a" />
                    <circle cx="218.5" cy="145.4" r="1.5" fill="#ffffff" />
                    <circle cx="254.5" cy="145.4" r="1.5" fill="#ffffff" />
                  </g>

                  <g stroke="var(--illo-glasses)" strokeWidth="2.2" fill="rgba(255,255,255,0.08)">
                    <circle cx="217" cy="148" r="13" />
                    <circle cx="253" cy="148" r="13" />
                    <path d="M230 148H240" fill="none" />
                    <path d="M195 145L204 147" fill="none" />
                    <path d="M266 147L275 145" fill="none" />
                  </g>

                  <path d="M235 152C233 158 234 160 237 161" stroke="#df9f85" strokeWidth="2" strokeLinecap="round" />
                  <path d="M226 173C231 178 239 178 244 173" stroke="#b9646d" strokeWidth="2.5" strokeLinecap="round" />

                  <path d="M191 138C195 108 214 93 237 93C261 93 278 108 279 138C269 121 253 112 239 112C228 112 212 124 191 138Z" fill="url(#hairGrad)" />
                </g>

                <g className="typing-left">
                  <path d="M164 256C153 284 158 313 183 322" stroke="var(--illo-sweater-2)" strokeWidth="22" strokeLinecap="round" />
                  <ellipse cx="187" cy="324" rx="11" ry="8" fill="#f7cfb8" />
                </g>
                <g className="typing-right">
                  <path d="M306 256C317 284 312 313 287 322" stroke="var(--illo-sweater-2)" strokeWidth="22" strokeLinecap="round" />
                  <ellipse cx="283" cy="324" rx="11" ry="8" fill="#f7cfb8" />
                </g>

                <ellipse className="laptop-glow-aura" cx="235" cy="292" rx="108" ry="44" fill="var(--primary)" opacity="0.16" />

                <g className="laptop-group">
                  <rect x="150" y="238" width="170" height="106" rx="12" fill="url(#laptopShell)" stroke="var(--border)" strokeWidth="1.5" />
                  <rect x="160" y="247" width="150" height="86" rx="7" fill="url(#screenGlow)" opacity="0.94" />
                  <g className="code-lines">
                    <rect className="code-bar bar-1" x="173" y="260" width="54" height="5" rx="2.5" fill="var(--rose)" />
                    <rect className="code-bar bar-2" x="234" y="260" width="38" height="5" rx="2.5" fill="var(--teal)" />
                    <rect className="code-bar bar-3" x="183" y="273" width="84" height="5" rx="2.5" fill="#c4b5fd" />
                    <rect className="code-bar bar-4" x="183" y="286" width="62" height="5" rx="2.5" fill="#a7dfc1" />
                    <rect className="code-bar bar-5" x="252" y="286" width="34" height="5" rx="2.5" fill="var(--rose)" />
                    <rect className="code-bar bar-6" x="173" y="299" width="96" height="5" rx="2.5" fill="#9bd4ed" />
                    <rect className="code-bar bar-2" x="173" y="312" width="44" height="5" rx="2.5" fill="#c4b5fd" />
                    <rect className="code-cursor" x="223" y="311" width="3" height="8" rx="1.5" fill="#ffffff" />
                  </g>
                  <path d="M132 344H338L348 354C349 357 346 360 342 360H128C124 360 121 357 122 354L132 344Z" fill="var(--illo-laptop-base)" stroke="var(--border)" strokeWidth="1.2" />
                  <rect x="212" y="348" width="46" height="4" rx="2" fill="var(--primary)" opacity="0.45" />
                </g>

                <rect x="42" y="360" width="376" height="14" rx="7" fill="var(--illo-desk)" stroke="var(--border)" strokeWidth="1.2" />
                <rect x="78" y="374" width="304" height="8" rx="4" fill="var(--illo-desk-shadow)" opacity="0.45" />

                <g className="desk-mug">
                  <path className="steam steam-1" d="M88 319C84 312 92 306 88 298" stroke="var(--primary)" strokeWidth="2.2" strokeLinecap="round" />
                  <path className="steam steam-2" d="M97 321C93 313 101 307 97 299" stroke="var(--rose)" strokeWidth="2.2" strokeLinecap="round" />
                  <path d="M108 334H114C118 334 120 337 120 341C120 345 118 348 114 348H108" stroke="var(--illo-mug)" strokeWidth="3.5" strokeLinecap="round" />
                  <rect x="77" y="327" width="32" height="33" rx="7" fill="var(--illo-mug)" stroke="var(--border)" strokeWidth="1.2" />
                  <rect x="83" y="337" width="20" height="4" rx="2" fill="var(--rose)" opacity="0.7" />
                </g>

                <g className="desk-plant">
                  <path d="M366 332C358 320 348 322 353 334Z" fill="var(--mint)" />
                  <path d="M369 332C377 318 387 322 382 334Z" fill="var(--mint)" opacity="0.88" />
                  <path d="M367 333C364 314 372 311 371 333Z" fill="var(--teal)" opacity="0.85" />
                  <path d="M352 333H384L379 360H357L352 333Z" fill="var(--illo-pot)" stroke="var(--border)" strokeWidth="1.2" />
                  <rect x="349" y="330" width="38" height="6" rx="3" fill="var(--rose)" opacity="0.75" />
                </g>
              </svg>

              <div className="floating-chips" aria-hidden="true">
                <div className="floating-chip chip-spring">
                  <span className="chip-dot chip-dot-mint" />
                  Spring Boot · Live
                </div>
                <div className="floating-chip chip-api">
                  <span className="chip-code">200 OK</span>
                  REST API
                </div>
                <div className="floating-chip chip-db">
                  <span className="chip-dot chip-dot-lavender" />
                  JPA / MySQL
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="recruiter-strip" aria-label="Recruiter summary highlights">
          {RECRUITER_HIGHLIGHTS.map((item) => (
            <div className="recruiter-stat" key={item.label}>
              <span className="stat-label">{item.label}</span>
              <strong>{item.title}</strong>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
