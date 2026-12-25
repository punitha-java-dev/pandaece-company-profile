"use client";

import { useEffect, useState } from "react";

type ComparisonMode = "traditional" | "pandaece";

const comparisonContent = {
  pandaece: {
    points: [
      ["✓", "Smarter Ad Spending"],
      ["✓", "Quality Lead Generation"],
      ["✓", "Better Conversions"],
      ["✓", "Automated Follow-ups"],
      ["✓", "Data-Driven Decisions"],
    ],
    illustrationTitle: "PANDAeCE",
    illustrationDescription: "A smarter approach",
    illustrationIcon: "🚀",
  },
  traditional: {
    points: [
      ["✕", "Wasted Ad Budget"],
      ["✕", "Low-Quality Leads"],
      ["✕", "Poor Conversions"],
      ["✕", "Manual Follow-ups"],
      ["✕", "Limited Insights"],
    ],
    illustrationTitle: "Traditional",
    illustrationDescription: "Without the right strategy",
    illustrationIcon: "😵‍💫",
  },
};

export default function MarketingComparison() {
  const [mode, setMode] = useState<ComparisonMode>("traditional");
  const [celebrating, setCelebrating] = useState(false);
  const content = comparisonContent[mode];

  useEffect(() => {
    let celebrationTimer: number | undefined;
    const switchTimer = window.setTimeout(() => {
      setMode("pandaece");
      setCelebrating(true);
      celebrationTimer = window.setTimeout(() => setCelebrating(false), 1500);
    }, 5000);
    return () => {
      window.clearTimeout(switchTimer);
      if (celebrationTimer !== undefined) window.clearTimeout(celebrationTimer);
    };
  }, []);

  return (
    <section className="comparison-section" aria-labelledby="comparison-heading">
      {celebrating && <div className="comparison-confetti" aria-hidden="true">{Array.from({ length: 16 }, (_, index) => <span key={index} />)}</div>}
      <div className="page-wrap">
        <header className="comparison-header">
          <span className="comparison-eyebrow">The PANDAeCE Advantage</span>
          <h2 id="comparison-heading">Why Businesses Choose PANDAeCE</h2>
          <p>We combine smart marketing strategies, creative solutions and technology to help businesses achieve better results.</p>
          <div className="comparison-toggle" role="group" aria-label="Compare marketing approaches">
            <button
              type="button"
              className={mode === "traditional" ? "is-active" : ""}
              aria-pressed={mode === "traditional"}
              onClick={() => setMode("traditional")}
            >
              Traditional
            </button>
            <button
              type="button"
              className={mode === "pandaece" ? "is-active" : ""}
              aria-pressed={mode === "pandaece"}
              onClick={() => setMode("pandaece")}
            >
              PANDAeCE
            </button>
          </div>
        </header>

        <div className={`comparison-content comparison-${mode}`} aria-live="polite">
          <div className="comparison-illustration">
            <span className="comparison-illustration-icon" aria-hidden="true">{content.illustrationIcon}</span>
            <div className="comparison-meter" aria-hidden="true"><span /></div>
            <h3>{content.illustrationTitle}</h3>
            <p>{content.illustrationDescription}</p>
          </div>
          <ul className="comparison-points">
            {content.points.map(([icon, title]) => (
              <li key={title}>
                <span className="comparison-point-icon" aria-hidden="true">{icon}</span>
                <p><strong>{title}</strong></p>
                <span className="comparison-point-confetti" aria-hidden="true">
                  {Array.from({ length: 12 }, (_, index) => <i key={index} />)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
