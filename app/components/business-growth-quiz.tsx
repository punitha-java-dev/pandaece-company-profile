"use client";

import { useState } from "react";

const challenges = [
  {
    option: "🙏",
    answer: "I'm running ads, but not getting quality leads.",
    service: "Meta Ads Management",
    description:
      "Reach the right audience with strategic campaigns designed to generate more relevant enquiries and reduce wasted ad spend.",
    href: "https://pandaece.com/performance-marketing-agency-in-bangalore/",
  },
  {
    option: "📉",
    answer: "I'm spending on ads, but not seeing enough sales.",
    service: "Landing Page Optimization",
    description:
      "Improve the journey from ad click to conversion with clear messaging, compelling calls to action and user-friendly landing pages.",
    href: "https://pandaece.com/website-development-company-in-bangalore/",
  },
  {
    option: "🎯",
    answer: "I want to reach more potential customers.",
    service: "Performance Marketing",
    description:
      "Use targeted Google and Meta campaigns to build visibility, reach the right audiences and generate qualified enquiries.",
    href: "https://pandaece.com/performance-marketing-agency-in-bangalore/",
  },
  {
    option: "🤖",
    answer: "I'm struggling to manage leads and follow-ups.",
    service: "CRM & Marketing Automation",
    description:
      "Turn missed enquiries into meaningful opportunities. Manage leads, automate follow-ups and improve your customer conversion process.",
    href: "https://pandaece.com/marketing-automation-agency-in-bangalore/",
  },
];

export default function BusinessGrowthQuiz() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const match = challenges[selectedIndex];

  return (
    <section className="growth-quiz-section" id="why-marketian">
      <div className="page-wrap growth-quiz-layout">
        <div className="growth-quiz-intro">
          <span className="growth-quiz-eyebrow">WHY PANDAeCE · BUSINESS GROWTH CHECK</span>
          <h2>What&apos;s stopping your business from growing?</h2>
          <p>
            Be honest. Every business has challenges. Pick the one that sounds
            most like yours, and we&apos;ll recommend the right performance marketing
            solution.
          </p>
        </div>

        <div className="growth-quiz-options">
          <div className="growth-quiz-choice-list" role="group" aria-label="Choose your business challenge">
            {challenges.map((challenge, index) => (
              <button
                className={`growth-quiz-choice${selectedIndex === index ? " is-selected" : ""}`}
                type="button"
                key={challenge.service}
                aria-pressed={selectedIndex === index}
                onClick={() => setSelectedIndex(index)}
              >
                <span className="growth-quiz-emoji" aria-hidden="true">{challenge.option}</span>
                <span>{challenge.answer}</span>
              </button>
            ))}
          </div>

          <div className="growth-quiz-match" aria-live="polite" aria-atomic="true">
            <span className="growth-quiz-match-label">Your match</span>
            <h3>{match.service}</h3>
            <p>{match.description}</p>
            <a href={match.href} target="_blank" rel="noreferrer">
              Explore Our Solutions <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
