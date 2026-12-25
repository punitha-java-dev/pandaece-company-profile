"use client";

import Image from "next/image";
import { useState } from "react";

const team = [
  {
    name: "Murali N Naidu",
    role: "Founder & CEO",
    experience: "20+ Years in Sales, Marketing & Digital Growth",
    biography:
      "Driving business growth through performance marketing, eCommerce enablement, growth strategies and digital transformation.",
    flipText: "Strategy. Leadership. Growth.",
    image:
      "https://pandaece.com/wp-content/uploads/2026/01/wmremove-transformed-8-e1768987418680.png",
  },
  {
    name: "Vanitha R",
    role: "Co-Founder & Director",
    experience: "8+ Years in EdTech, Product Management & Branding",
    biography:
      "Building innovative digital experiences through product strategy, AI-powered learning platforms and brand development.",
    flipText: "Innovation. Creativity. Vision.",
    image:
      "https://pandaece.com/wp-content/uploads/2026/01/Screenshot-2026-01-13-144907.png",
  },
];

export default function TeamCards() {
  const [flippedCards, setFlippedCards] = useState<boolean[]>([false, false]);

  function toggleCard(index: number) {
    setFlippedCards((current) =>
      current.map((isFlipped, currentIndex) =>
        currentIndex === index ? !isFlipped : isFlipped,
      ),
    );
  }

  return (
    <section className="team-section" id="founders">
      <div className="page-wrap">
        <header className="section-heading centered team-heading">
          <span className="eyebrow">Meet the Team</span>
          <h2>The people behind <span className="highlight">your growth.</span></h2>
          <p>
            A team of marketing strategists, creative thinkers and technology
            experts working together to turn business goals into measurable results.
          </p>
          <p className="team-subtitle">
            Meet the minds behind the strategy, creativity and technology that drive PANDAeCE.
          </p>
        </header>

        <div className="team-card-grid">
          {team.map((person, index) => {
            const isFlipped = flippedCards[index] ?? false;

            return (
              <article
                className={`team-flip-card${isFlipped ? " is-flipped" : ""}`}
                key={person.name}
              >
                <div className="team-flip-inner">
                  <div className="team-card-face team-card-front">
                    <div className="team-card-photo">
                      <Image
                        src={person.image}
                        alt={`${person.name}, ${person.role} at PANDAeCE`}
                        fill
                        sizes="(max-width: 700px) 100vw, 50vw"
                        unoptimized
                      />
                      <div className="team-photo-shade" />
                      <div className="team-front-copy">
                        <span>{person.role}</span>
                        <h3>{person.name}</h3>
                        <p>{person.experience}</p>
                      </div>
                    </div>
                    <button type="button" className="team-flip-button" tabIndex={isFlipped ? -1 : 0} aria-expanded={isFlipped} onClick={() => toggleCard(index)}>
                      More about {person.name} <span aria-hidden="true">↻</span>
                    </button>
                  </div>

                  <div className="team-card-face team-card-back">
                    <span className="team-back-label">{person.role}</span>
                    <h3>{person.name}</h3>
                    <strong>{person.experience}</strong>
                    <p>{person.biography}</p>
                    <div className="team-flip-quote">{person.flipText}</div>
                    <button type="button" className="team-flip-button" tabIndex={isFlipped ? 0 : -1} aria-expanded={isFlipped} onClick={() => toggleCard(index)}>
                      Back to photo <span aria-hidden="true">↻</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
