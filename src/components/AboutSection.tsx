const features = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    title: "Real-Time Monitoring",
    desc: "We collect data from reliable sensors and present accurate AQI information instantly.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="4" />
        <line x1="21.17" y1="8" x2="12" y2="8" />
        <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
        <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
      </svg>
    ),
    title: "AI Intelligence",
    desc: "Our AI engine predicts trends, alerts users, and explains the causes of pollution.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    title: "Global & Local Insights",
    desc: "Whether you're in Kigali or across the world, AirMap gives hyper-local and global air quality insights.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="about-section">
      <div className="about-visuals">
        <div className="blob-img blob-robot">
          <div className="blob-placeholder">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <rect x="20" y="28" width="40" height="30" rx="10" fill="rgba(74,127,160,0.3)" stroke="rgba(74,127,160,0.6)" strokeWidth="1.5" />
              <circle cx="30" cy="43" r="5" fill="rgba(74,127,160,0.6)" />
              <circle cx="50" cy="43" r="5" fill="rgba(74,127,160,0.6)" />
              <rect x="32" y="20" width="16" height="10" rx="3" fill="rgba(74,127,160,0.3)" stroke="rgba(74,127,160,0.6)" strokeWidth="1.5" />
              <circle cx="40" cy="15" r="3" fill="rgba(74,127,160,0.5)" />
              <path d="M28 58 L28 66 M52 58 L52 66" stroke="rgba(74,127,160,0.6)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
        <div className="blob-img blob-phone">
          <div className="blob-placeholder">
            <svg width="60" height="80" viewBox="0 0 60 80" fill="none">
              <rect x="12" y="8" width="36" height="64" rx="8" fill="rgba(255,255,255,0.3)" stroke="rgba(74,127,160,0.5)" strokeWidth="1.5" />
              <rect x="16" y="20" width="28" height="36" rx="4" fill="rgba(74,127,160,0.2)" />
              <circle cx="30" cy="66" r="3" fill="rgba(74,127,160,0.4)" />
              <circle cx="22" cy="32" r="3" fill="rgba(37,99,235,0.6)" />
              <circle cx="30" cy="28" r="2" fill="rgba(37,99,235,0.4)" />
              <circle cx="38" cy="34" r="2.5" fill="rgba(37,99,235,0.5)" />
            </svg>
          </div>
        </div>
        <div className="blob-img blob-person">
          <div className="blob-placeholder">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
              <circle cx="40" cy="28" r="14" fill="rgba(74,127,160,0.25)" stroke="rgba(74,127,160,0.4)" strokeWidth="1.5" />
              <path d="M15 72 Q20 52 40 52 Q60 52 65 72" fill="rgba(74,127,160,0.2)" stroke="rgba(74,127,160,0.4)" strokeWidth="1.5" />
            </svg>
          </div>
        </div>
      </div>

      <div className="about-content">
        <div className="section-tag">
          <span className="tag-dot" />
          About AIrMap
        </div>
        <h2 className="section-title">Why choose us?</h2>
        <p className="about-desc">
          AIRMAP is a digital platform that transforms complex air quality data into clear, actionable
          visualizations. It makes the invisible factors affecting health and the environment understandable
          for everyone.
        </p>
        <p className="about-desc">
          The platform serves a diverse audience, from citizens to professionals, providing tools for
          informed decisions. It goes beyond basic reporting to deliver a true understanding of pollution
          patterns and their impacts.
        </p>
        <p className="about-desc">
          Ultimately, AIRMAP bridges raw data and practical knowledge. This empowers people to monitor,
          understand, and respond to their air quality in real time.
        </p>

        <div className="about-features">
          {features.map((f) => (
            <div className="feat-item" key={f.title}>
              <div className="feat-icon-wrap">{f.icon}</div>
              <div>
                <p className="feat-title">{f.title}</p>
                <p className="feat-desc">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
