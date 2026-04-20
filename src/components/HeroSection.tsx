export default function HeroSection() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <p className="hero-tag">AI-Powered Predictions</p>
        <h1 className="hero-title">
          Breathe Smart.<br />Live Safe.
        </h1>
        <p className="hero-desc">
          Real-time air quality monitoring powered by AI, advanced sensors, and
          intelligent environmental analytics.
        </p>

        <div className="hero-actions">
          <button className="btn-cta">View Live Map</button>
          <button className="btn-video">
            <span className="play-circle">
              <svg viewBox="0 0 24 24" fill="white" width="14" height="14">
                <polygon points="5,3 19,12 5,21" />
              </svg>
            </span>
            Watch our Demo Video
          </button>
        </div>

        <p className="hero-meta">Real-Time AQI</p>
      </div>

      <div className="hero-visual">
        <span className="trusted-badge">Trusted by Communities</span>
        <div className="hero-img-frame">
          {/* Replace with <Image> from next/image using your actual photo */}
          <div className="hero-img-placeholder">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" opacity="0.3">
              <circle cx="40" cy="30" r="18" stroke="#1a2433" strokeWidth="2" />
              <path d="M15 70 Q40 45 65 70" stroke="#1a2433" strokeWidth="2" fill="none" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
