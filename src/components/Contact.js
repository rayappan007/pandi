import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { FiMail, FiGithub, FiLinkedin, FiSend, FiCheck } from 'react-icons/fi';
import './Contact.css';

const LINKS = [
  { icon: <FiMail size={20} />, label: 'Email', value: 'pandiprakash233@gmail.com', href: 'mailto:pandiprakash233@gmail.com' },
  { icon: <FiLinkedin size={20} />, label: 'LinkedIn', value: 'linkedin.com/in/pandiprakash', href: 'https://linkedin.com' },
  { icon: <FiGithub size={20} />, label: 'GitHub', value: 'github.com/pandiprakash233', href: 'https://github.com/pandiprakash233' },
];

export default function Contact() {
  const { ref, visible } = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim() || form.message.length < 10) e.message = 'Message must be at least 10 characters';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({});
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact__grid" ref={ref}>
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <h3 className="contact__info-title">Let's work together!</h3>
            <p className="contact__info-text">
              I'm currently open to internship and full-time opportunities. Whether you have a
              project in mind, a question, or just want to say hi — my inbox is always open.
            </p>
            <div className="contact__links">
              {LINKS.map(l => (
                <a key={l.label} href={l.href} className="contact__link glass-card" target="_blank" rel="noreferrer">
                  <span className="contact__link-icon">{l.icon}</span>
                  <div>
                    <span className="contact__link-label">{l.label}</span>
                    <span className="contact__link-value">{l.value}</span>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            className="contact__form glass-card"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            animate={visible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {sent && (
              <div className="contact__success">
                <FiCheck size={20} />
                Message sent! I'll get back to you soon.
              </div>
            )}

            <div className="contact__field">
              <label>Your Name</label>
              <input
                placeholder="Pandi Prakash"
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                className={errors.name ? 'error' : ''}
              />
              {errors.name && <span className="contact__error">{errors.name}</span>}
            </div>
            <div className="contact__field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="contact__error">{errors.email}</span>}
            </div>
            <div className="contact__field">
              <label>Message</label>
              <textarea
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className={errors.message ? 'error' : ''}
              />
              {errors.message && <span className="contact__error">{errors.message}</span>}
            </div>
            <button type="submit" className="btn-primary contact__submit">
              Send Message <FiSend />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
