import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useTilt } from '../hooks/useTilt';
import { projects } from '../data/projects';
import { FiGithub, FiExternalLink, FiX, FiCheck } from 'react-icons/fi';
import './Projects.css';

function ProjectCard({ project, index, visible, onOpen }) {
  const { ref, handleMouseMove, handleMouseLeave } = useTilt(8);

  return (
    <motion.div
      ref={ref}
      className="project-card glass-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      animate={visible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      style={{ '--project-color': project.color }}
    >
      <div className="project-card__top">
        <div className="project-card__icon" style={{ background: `${project.color}22`, borderColor: `${project.color}44` }}>
          <span style={{ fontSize: '2rem' }}>{index === 0 ? '🅿️' : '🛍️'}</span>
        </div>
        <div className="project-card__links">
          <a href={project.github} target="_blank" rel="noreferrer" className="project-card__icon-btn" title="GitHub">
            <FiGithub size={16} />
          </a>
          <a href={project.demo} target="_blank" rel="noreferrer" className="project-card__icon-btn" title="Demo">
            <FiExternalLink size={16} />
          </a>
        </div>
      </div>

      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__desc">{project.shortDesc}</p>

      <div className="project-card__tech">
        {project.tech.map(t => (
          <span key={t} className="project-card__badge">{t}</span>
        ))}
      </div>

      <button className="btn-primary project-card__details-btn" onClick={() => onOpen(project)}>
        View Details
      </button>
    </motion.div>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal glass-card"
            initial={{ opacity: 0, scale: 0.85, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={e => e.stopPropagation()}
          >
            <button className="modal__close" onClick={onClose}><FiX size={20} /></button>

            <div className="modal__header" style={{ background: `linear-gradient(135deg, ${project.color}22, transparent)` }}>
              <h2 className="modal__title">{project.title}</h2>
            </div>

            <div className="modal__body">
              <p className="modal__desc">{project.description}</p>

              <h4 className="modal__section-title">Key Features</h4>
              <ul className="modal__features">
                {project.features.map((f, i) => (
                  <li key={i}><FiCheck className="modal__check" style={{ color: project.color }} />{f}</li>
                ))}
              </ul>

              <h4 className="modal__section-title">Tech Stack</h4>
              <div className="modal__tech">
                {project.tech.map(t => (
                  <span key={t} className="project-card__badge">{t}</span>
                ))}
              </div>

              <div className="modal__actions">
                <a href={project.github} target="_blank" rel="noreferrer" className="btn-primary">
                  <FiGithub /> GitHub
                </a>
                <a href={project.demo} target="_blank" rel="noreferrer" className="btn-outline">
                  <FiExternalLink /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Projects() {
  const { ref, visible } = useScrollReveal();
  const [selected, setSelected] = useState(null);

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects__grid" ref={ref}>
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} visible={visible} onOpen={setSelected} />
          ))}
        </div>
      </div>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
