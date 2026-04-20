"use client";

import { useState } from "react";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
    </svg>
  );
}

export function ContactSection() {
  const [form, setForm] = useState({ email: "", phone: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    console.log("Form submitted:", form);
    alert("Message sent! We'll respond within 24 hours.");
    setForm({ email: "", phone: "", message: "" });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-header">
        <h2 className="contact-title">Let&apos;s Shape the Future of Clean Air — Together!</h2>
        <p className="contact-desc">
          We&apos;re here to support you with any questions, feedback, technical issues, or partnership
          opportunities. Whatever you need, our team is always happy to assist.
        </p>
      </div>

      <div className="contact-body">
        <div className="contact-form">
          <input
            className="form-field"
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          <input
            className="form-field"
            type="tel"
            name="phone"
            placeholder="Phone number"
            value={form.phone}
            onChange={handleChange}
          />
          <textarea
            className="form-field"
            name="message"
            placeholder="Message"
            value={form.message}
            onChange={handleChange}
          />
          <button className="btn-send" onClick={handleSubmit}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="16" height="16">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
            Send Message
          </button>
        </div>

        <div className="contact-info">
          <p className="contact-info-lead">We&apos;d love to hear from you — reach out anytime.</p>

          <div className="info-items">
            {[
              {
                label: "Location", value: "Kigali, Rwanda",
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></svg>,
              },
              {
                label: "Email", value: "aimap@gmail.com",
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
              },
              {
                label: "Phone", value: "+250 788990078",
                icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="18" height="18"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.56 2 2 0 0 1 3.6 1.39h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6.07 6.07l1.97-1.97a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
              },
            ].map((item) => (
              <div className="info-item" key={item.label}>
                <div className="info-icon">{item.icon}</div>
                <div>
                  <p className="info-label">{item.label}</p>
                  <p className="info-value">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="social-label">Follow us on</p>
          <div className="social-icons">
            <button className="social-btn" aria-label="Facebook"><FacebookIcon /></button>
            <button className="social-btn" aria-label="Instagram"><InstagramIcon /></button>
            <button className="social-btn" aria-label="LinkedIn"><LinkedInIcon /></button>
          </div>

          <p className="respond-note">Our team usually responds within 24 hours.</p>
        </div>
      </div>
    </section>
  );
}

const footerLinks = {
  Company: ["Home", "About us", "Features", "Contact us"],
  Services: ["Soil monitoring", "Smart irrigation", "Farm analytics"],
  Resources: ["Blog/Learn", "Tips & Guides", "Success stories"],
  Support: ["Help Center", "Contact us", "FAQ"],
};

export function Footer() {
  return (
    <footer className="airmap-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="logo-icon footer-logo-icon">
              <div className="logo-ring ring-1" />
              <div className="logo-ring ring-2" />
              <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                <circle cx="12" cy="9" r="2.5" />
              </svg>
            </div>
            <span className="footer-logo-text">AIrMap</span>
          </div>
          <p className="footer-brand-desc">
            AirMap is an AI-powered platform that helps communities monitor air quality, receive
            pollution alerts, and make informed environmental decisions.
          </p>
          <p className="footer-reach">Reach out to us:</p>
          <div className="footer-socials">
            <button className="footer-social-btn"><FacebookIcon /></button>
            <button className="footer-social-btn"><InstagramIcon /></button>
            <button className="footer-social-btn"><LinkedInIcon /></button>
          </div>
        </div>

        {Object.entries(footerLinks).map(([category, links]) => (
          <div className="footer-col" key={category}>
            <h4>{category}</h4>
            <ul>
              {links.map((link) => (
                <li key={link}><a href="#">{link}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <p>© 2025 AirMap. For cleaner air and a greener future.</p>
      </div>
    </footer>
  );
}
