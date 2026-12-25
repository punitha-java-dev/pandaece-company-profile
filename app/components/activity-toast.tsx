"use client";

import { useEffect, useState } from "react";

const updates = [
  { icon: "📣", heading: "Performance Marketing", detail: "Drive quality leads with Google Ads, Meta Ads and smart targeting." },
  { icon: "💻", heading: "Complete Digital Solutions", detail: "Websites, landing pages, SEO and eCommerce built for growth." },
  { icon: "⚙️", heading: "CRM & Marketing Automation", detail: "Streamline lead management, communication and workflows." },
  { icon: "🎨", heading: "Creative & Branding", detail: "Strong brand identity, graphic design and digital creatives." },
  { icon: "🏢", heading: "Across Key Industries", detail: "Supporting Finance, Education, Healthcare, Real Estate and eCommerce." },
  { icon: "🤝", heading: "Your Growth Partner", detail: "Strategic marketing, data-driven decisions and modern technology." },
];

export default function ActivityToast() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % updates.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, []);

  if (dismissed) return null;

  const update = updates[activeIndex];

  return (
    <aside className="activity-toast" aria-label="PANDAeCE growth updates">
      <div className="activity-toast-card" key={activeIndex}>
        <span className="activity-toast-icon" aria-hidden="true">{update.icon}</span>
        <div className="activity-toast-copy" aria-live="polite">
          <span>PANDAeCE Growth Note</span>
          <strong>{update.heading}</strong>
          <p>{update.detail}</p>
        </div>
        <button type="button" className="activity-toast-close" aria-label="Dismiss growth updates" onClick={() => setDismissed(true)}>
          ×
        </button>
      </div>
      <span className="activity-toast-progress" key={`progress-${activeIndex}`} aria-hidden="true" />
    </aside>
  );
}
