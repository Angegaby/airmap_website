"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="airmap-nav">
      <a href="#home" className="nav-logo">
        <div className="logo-icon">
          <div className="logo-ring ring-1" />
          <div className="logo-ring ring-2" />
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
            <circle cx="12" cy="9" r="2.5" />
          </svg>
        </div>
        <span className="logo-text">AIrMap</span>
      </a>

      <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
        {["Home", "About us", "Features", "Contact us"].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase().replace(" ", "")}`} onClick={() => setMenuOpen(false)}>
              {item}
            </a>
          </li>
        ))}
      </ul>

      <div className="nav-actions">
        <button className="btn-mode" aria-label="Toggle theme">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </button>
        <button className="btn-primary">Get Started</button>
        <button className="btn-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
