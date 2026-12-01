import React from "react";
import { PROFILE } from "../data/portfolioData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <a href="#home" className="logo">
          {PROFILE.handle}
        </a>
        <p>Java Backend Developer · Spring Boot · Hibernate · MySQL</p>
        <a href="#home" className="back-to-top underline-link">
          Back to top ↑
        </a>
      </div>
      <div className="copyright">
        © {year} {PROFILE.fullName}. All rights reserved.
      </div>
    </footer>
  );
}
