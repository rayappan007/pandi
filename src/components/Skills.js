import React from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useTilt } from '../hooks/useTilt';
import { skills } from '../data/skills';
import './Skills.css';

function SkillCard({ skill, index, visible }) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt(10);

  return (
    <motion.div
      ref={ref}
      className="skill-card glass-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 30 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ transition: 'box-shadow 0.2s' }}
    >
      <span className="skill-card__icon">{skill.icon}</span>
      <span className="skill-card__name">{skill.name}</span>
      <div className="skill-card__bar-bg">
        <motion.div
          className="skill-card__bar-fill"
          initial={{ width: 0 }}
          animate={visible ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.08 + 0.3, ease: 'easeOut' }}
        />
      </div>
      <span className="skill-card__pct">{skill.level}%</span>
    </motion.div>
  );
}

export default function Skills() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="skills" className="section skills">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div ref={ref}>
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="skills__category">
              <motion.h3
                className="skills__category-title"
                initial={{ opacity: 0, x: -20 }}
                animate={visible ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5 }}
              >
                {category}
              </motion.h3>
              <div className="skills__grid">
                {items.map((skill, i) => (
                  <SkillCard key={skill.name} skill={skill} index={i} visible={visible} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
