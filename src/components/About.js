import React from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { FiBook, FiAward, FiCode, FiBriefcase } from 'react-icons/fi';
import './About.css';

const timeline = [
  {
    icon: <FiBook />,
    year: '2022 – 2026',
    title: 'B.E. Computer Science and Engineering',
    subtitle: 'PSR Engineering College, Sivakasi',
    detail: 'CGPA: 7.5/10 · Expected May 2026',
    color: '#8b5cf6',
  },
  {
    icon: <FiBriefcase />,
    year: 'Jul – Aug 2023',
    title: 'Full-Stack Web Development Intern',
    subtitle: 'VelTech Technologies, Chennai',
    detail: 'Modern full-stack technologies · Team collaboration',
    color: '#06b6d4',
  },
  {
    icon: <FiAward />,
    year: '2022',
    title: 'Higher Secondary Certificate (HSC)',
    subtitle: 'G.S. Hindu Higher Secondary School, Srivilliputtur',
    detail: 'Percentage: 70%',
    color: '#ec4899',
  },
  {
    icon: <FiCode />,
    year: '2020',
    title: 'Secondary School Leaving Certificate (SSLC)',
    subtitle: 'Valluvar Vidhyalaya MHSS, Srivilliputtur',
    detail: 'Percentage: 70.06%',
    color: '#f59e0b',
  },
];

export default function About() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="about" className="section about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about__grid" ref={ref}>
          <motion.div
            className="about__summary glass-card"
            initial={{ opacity: 0, x: -40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h3 className="about__summary-title">Who I Am</h3>
            <p className="about__summary-text">
              I'm <strong>Pandi Prakash M</strong>, a passionate Computer Science Engineering student
              based in Tamil Nadu, India, with a strong foundation in programming and hands-on
              experience in full-stack web development.
            </p>
            <p className="about__summary-text">
              I enjoy solving real-world problems through code — from building parking management
              systems in Java to crafting e-commerce experiences in Python. My internship at
              VelTech Technologies sharpened both my technical skills and ability to collaborate
              in professional teams.
            </p>
            <p className="about__summary-text">
              I'm seeking opportunities to grow as a developer and contribute to innovative
              software solutions that make a difference.
            </p>
            <div className="about__stats">
              <div className="about__stat">
                <span className="about__stat-num">2+</span>
                <span className="about__stat-label">Projects</span>
              </div>
              <div className="about__stat">
                <span className="about__stat-num">4+</span>
                <span className="about__stat-label">Languages</span>
              </div>
              <div className="about__stat">
                <span className="about__stat-num">1</span>
                <span className="about__stat-label">Internship</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about__timeline"
            initial={{ opacity: 0, x: 40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h3 className="about__timeline-title">Education & Experience</h3>
            <div className="timeline">
              {timeline.map((item, i) => (
                <motion.div
                  key={i}
                  className="timeline__item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                >
                  <div className="timeline__dot" style={{ background: item.color, boxShadow: `0 0 16px ${item.color}55` }}>
                    {item.icon}
                  </div>
                  <div className="timeline__content glass-card">
                    <span className="timeline__year" style={{ color: item.color }}>{item.year}</span>
                    <h4 className="timeline__title">{item.title}</h4>
                    <p className="timeline__sub">{item.subtitle}</p>
                    <p className="timeline__detail">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
