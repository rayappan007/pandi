import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { FiPlus, FiTrash2, FiBriefcase, FiFilter } from 'react-icons/fi';
import './JobTracker.css';

const STATUS_CONFIG = {
  Applied:   { color: '#6366f1', bg: 'rgba(99,102,241,0.12)',  label: 'Applied' },
  Interview: { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)', label: 'Interview' },
  Selected:  { color: '#10b981', bg: 'rgba(16,185,129,0.12)', label: 'Selected' },
  Rejected:  { color: '#ef4444', bg: 'rgba(239,68,68,0.12)',  label: 'Rejected' },
};

const EMPTY_FORM = { company: '', role: '', status: 'Applied', date: '' };

export default function JobTracker() {
  const { ref, visible } = useScrollReveal();
  const [jobs, setJobs] = useState(() => {
    try { return JSON.parse(localStorage.getItem('pp_jobs') || '[]'); } catch { return []; }
  });
  const [form, setForm] = useState(EMPTY_FORM);
  const [filter, setFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    localStorage.setItem('pp_jobs', JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) return;
    setJobs(prev => [{ ...form, id: Date.now() }, ...prev]);
    setForm(EMPTY_FORM);
    setShowForm(false);
  };

  const deleteJob = (id) => setJobs(prev => prev.filter(j => j.id !== id));

  const updateStatus = (id, status) =>
    setJobs(prev => prev.map(j => j.id === id ? { ...j, status } : j));

  const filtered = filter === 'All' ? jobs : jobs.filter(j => j.status === filter);

  return (
    <section id="jobtracker" className="section job-tracker">
      <div className="container">
        <h2 className="section-title">Job Tracker</h2>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          {/* Controls */}
          <div className="jt__controls">
            <div className="jt__filters">
              <FiFilter size={14} />
              {['All', ...Object.keys(STATUS_CONFIG)].map(s => (
                <button
                  key={s}
                  className={`jt__filter-btn ${filter === s ? 'jt__filter-btn--active' : ''}`}
                  onClick={() => setFilter(s)}
                  style={filter === s && s !== 'All' ? {
                    background: STATUS_CONFIG[s].bg,
                    borderColor: STATUS_CONFIG[s].color,
                    color: STATUS_CONFIG[s].color,
                  } : {}}
                >{s}</button>
              ))}
            </div>
            <button className="btn-primary jt__add-btn" onClick={() => setShowForm(o => !o)}>
              <FiPlus /> Add Job
            </button>
          </div>

          {/* Add Form */}
          <AnimatePresence>
            {showForm && (
              <motion.form
                className="jt__form glass-card"
                onSubmit={addJob}
                initial={{ opacity: 0, height: 0, marginBottom: 0 }}
                animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
                exit={{ opacity: 0, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="jt__form-grid">
                  <div className="jt__form-field">
                    <label>Company *</label>
                    <input
                      placeholder="e.g. Google"
                      value={form.company}
                      onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="jt__form-field">
                    <label>Role *</label>
                    <input
                      placeholder="e.g. Frontend Developer"
                      value={form.role}
                      onChange={e => setForm(f => ({ ...f, role: e.target.value }))}
                      required
                    />
                  </div>
                  <div className="jt__form-field">
                    <label>Status</label>
                    <select value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                      {Object.keys(STATUS_CONFIG).map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                  <div className="jt__form-field">
                    <label>Date Applied</label>
                    <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))} />
                  </div>
                </div>
                <div className="jt__form-actions">
                  <button type="submit" className="btn-primary">Add Job</button>
                  <button type="button" className="btn-outline" onClick={() => setShowForm(false)}>Cancel</button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Jobs List */}
          {filtered.length === 0 ? (
            <div className="jt__empty glass-card">
              <FiBriefcase size={40} />
              <p>{jobs.length === 0 ? 'Start tracking your job applications!' : 'No jobs match this filter.'}</p>
            </div>
          ) : (
            <div className="jt__list">
              <AnimatePresence>
                {filtered.map(job => {
                  const cfg = STATUS_CONFIG[job.status];
                  return (
                    <motion.div
                      key={job.id}
                      className="jt__card glass-card"
                      layout
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20, height: 0, marginBottom: 0, padding: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="jt__card-left">
                        <div className="jt__card-icon" style={{ background: cfg.bg }}>
                          <FiBriefcase style={{ color: cfg.color }} />
                        </div>
                        <div>
                          <h4 className="jt__card-company">{job.company}</h4>
                          <p className="jt__card-role">{job.role}</p>
                          {job.date && <p className="jt__card-date">{job.date}</p>}
                        </div>
                      </div>
                      <div className="jt__card-right">
                        <select
                          className="jt__status-select"
                          value={job.status}
                          onChange={e => updateStatus(job.id, e.target.value)}
                          style={{ color: cfg.color, borderColor: `${cfg.color}55`, background: cfg.bg }}
                        >
                          {Object.keys(STATUS_CONFIG).map(s => <option key={s}>{s}</option>)}
                        </select>
                        <button className="jt__delete-btn" onClick={() => deleteJob(job.id)} title="Delete">
                          <FiTrash2 size={15} />
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          )}

          {/* Stats */}
          {jobs.length > 0 && (
            <div className="jt__stats glass-card">
              {Object.entries(STATUS_CONFIG).map(([s, cfg]) => (
                <div key={s} className="jt__stat">
                  <span className="jt__stat-num" style={{ color: cfg.color }}>
                    {jobs.filter(j => j.status === s).length}
                  </span>
                  <span className="jt__stat-label">{s}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
