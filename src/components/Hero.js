import React, { useRef, useEffect, useState } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowRight, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import profileImg from '../assets/profile.jpeg';
import './Hero.css';

export default function Hero() {
  const imgRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleMouseMove = (e) => {
    if (isMobile || !imgRef.current) return;
    const rect = imgRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    imgRef.current.style.transform = `perspective(800px) rotateY(${x}deg) rotateX(${y}deg) scale(1.04)`;
  };

  const handleMouseLeave = () => {
    if (imgRef.current) imgRef.current.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)';
  };

  return (
    <section id="hero" className="hero section">
      <div className="hero__bg">
        <div className="hero__orb hero__orb--1" />
        <div className="hero__orb hero__orb--2" />
        <div className="hero__grid" />
      </div>
      <div className="container hero__inner">
        <motion.div
          className="hero__text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="hero__tag">👋 Hello, Everyone!</span>
          <h1 className="hero__name">Pandi Prakash<span className="hero__name-dot"> M</span></h1>
          <div className="hero__roles">
            <span className="hero__roles-prefix">I'm a </span>
            <TypeAnimation
              sequence={['Full-Stack Developer', 2000, 'Computer Science Engineer', 2000, 'Problem Solver', 2000, 'Tech Enthusiast', 2000]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="hero__typing"
            />
          </div>
          <p className="hero__bio">
            Computer Science Engineering student (Expected May 2026) passionate about building
            real-world applications. Skilled in Java, Python, C/C++ and modern web technologies
            with hands-on full-stack development experience.
          </p>
          <div className="hero__cta">
            <button className="btn-primary" onClick={() => document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' })}>
              View Projects <FiArrowRight />
            </button>
            <a className="btn-outline" href="/resume.pdf" download="Pandi_Prakash_Resume.pdf">
              Download Resume <FiDownload />
            </a>
          </div>
          <div className="hero__socials">
            <a href="https://github.com/pandiprakash233" target="_blank" rel="noreferrer" className="hero__social-link" aria-label="GitHub">
              <FiGithub size={20} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hero__social-link" aria-label="LinkedIn">
              <FiLinkedin size={20} />
            </a>
            <a href="mailto:pandiprakash233@gmail.com" className="hero__social-link" aria-label="Email">
              <FiMail size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero__photo-wrap"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <motion.div
            className="hero__photo-float"
            animate={{ y: [0, -18, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div className="hero__photo-ring" />
            <div className="hero__photo-container" ref={imgRef}>
              <img src={profileImg} alt="Pandi Prakash M" className="hero__photo" />
              <div className="hero__photo-overlay" />
            </div>
            <div className="hero__photo-badge hero__photo-badge--1">
              <span>☕</span> Java Dev
            </div>
            <div className="hero__photo-badge hero__photo-badge--2">
              <span>🐍</span> Python
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll-hint"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="hero__scroll-dot" />
      </motion.div>
    </section>
  );
}
