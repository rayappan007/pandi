import React from 'react';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <span className="footer__logo">PP<span className="footer__dot">.</span></span>
        <p className="footer__copy">
          © {year} Pandi Prakash M. Built with <FiHeart className="footer__heart" /> in Tamil Nadu.
        </p>
        <div className="footer__socials">
          <a href="https://github.com/pandiprakash233" target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
          <a href="mailto:pandiprakash233@gmail.com" aria-label="Email"><FiMail /></a>
        </div>
      </div>
    </footer>
  );
}
