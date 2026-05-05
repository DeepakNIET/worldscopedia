import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-glow-line"></div>

      <div className="footer-inner">

        {/* TEXT FIRST */}
        <p className="footer-text">
          © 2026 <span className="logo-color">Worldscopedia</span>. All rights reserved.
        </p>

        {/* THEN SOCIAL */}
        <div className="footer-social">
          <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
            <FaGithub />
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin />
          </a>

          <a href="mailto:your@email.com">
            <FaEnvelope />
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;