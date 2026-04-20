import type { ReactNode } from "react";

interface Service {
  icon: ReactNode;
  title: string;
  desc: string;
  rating: string;
}

const services: Service[] = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
    title: "Real-Time Air Statistics",
    desc: "Instant AQI, PM2.5, PM10, humidity, temperature, and wind analysis updated every minute.",
    rating: "4.7",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
      </svg>
    ),
    title: "Interactive Live Map",
    desc: "Track air quality in your area using a dynamic heatmap and sensor-based markers.",
    rating: "4.7",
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
    title: "AI Assistant",
    desc: "Get instant, expert-level explanations of your air quality, personalized safety advice, and predictive 24-hour forecasts.",
    rating: "4.7",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
      </svg>
    ),
    title: "Pollution Scanner",
    desc: "Use your camera to scan the sky and get AI-based pollution interpretation.",
    rating: "4.7",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
    title: "Alerts & News",
    desc: "Get notifications when air quality becomes unsafe or when environmental updates are released.",
    rating: "4.7",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
      </svg>
    ),
    title: "Historical Trends",
    desc: "View hourly, daily, and weekly AQI charts to understand pollution patterns.",
    rating: "4.7",
  },
];

function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="service-card">
      <div className="card-header">
        <div className="card-icon-wrap">{service.icon}</div>
        <div className="card-rating">
          <span className="star">★</span> {service.rating}
        </div>
      </div>
      <p className="card-title">{service.title}</p>
      <p className="card-desc">{service.desc}</p>
    </div>
  );
}

export default function FeaturesSection() {
  return (
    <section id="features" className="features-section">
      <div className="features-header">
        <h2 className="features-title">
          Explore our wide<br />range of services
        </h2>
        <p className="features-desc">
          AirMap blends real-time monitoring, smart analysis, and AI intelligence to give you clear
          insights and reliable tools for every moment.
        </p>
      </div>

      <div className="cards-grid">
        {services.map((s) => (
          <ServiceCard key={s.title} service={s} />
        ))}
      </div>
    </section>
  );
}
