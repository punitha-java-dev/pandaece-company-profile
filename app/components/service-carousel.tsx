"use client";

import {
  Children,
  cloneElement,
  isValidElement,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";

export default function ServiceCarousel({ children }: { children: ReactNode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const activeIndexRef = useRef(2);
  const scrollTimerRef = useRef<number | undefined>(undefined);
  const [activeIndex, setActiveIndex] = useState(2);
  const cards = Children.toArray(children);

  const setCurrentIndex = useCallback((index: number) => {
    activeIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  const scrollToIndex = useCallback((index: number, behavior: ScrollBehavior = "smooth") => {
    const track = trackRef.current;
    const card = track?.querySelectorAll<HTMLElement>(".performance-card")[index];
    if (!track || !card) return;

    const cardLeft = card.getBoundingClientRect().left - track.getBoundingClientRect().left + track.scrollLeft;
    const left = cardLeft - (track.clientWidth - card.offsetWidth) / 2;
    track.scrollTo({ left, behavior });
    setCurrentIndex(index);
  }, [setCurrentIndex]);

  const move = useCallback((direction: -1 | 1) => {
    const count = cards.length;
    if (!count) return;
    const nextIndex = (activeIndexRef.current + direction + count) % count;
    scrollToIndex(nextIndex);
  }, [cards.length, scrollToIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !cards.length) return;

    const initialIndex = Math.min(2, cards.length - 1);
    const frame = window.requestAnimationFrame(() => scrollToIndex(initialIndex, "auto"));
    return () => window.cancelAnimationFrame(frame);
  }, [cards.length, scrollToIndex]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const updateActiveCard = () => {
      window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        const center = track.getBoundingClientRect().left + track.clientWidth / 2;
        const cardElements = [...track.querySelectorAll<HTMLElement>(".performance-card")];
        const nearestIndex = cardElements.reduce((nearest, card, index) => {
          const distance = Math.abs(card.getBoundingClientRect().left + card.offsetWidth / 2 - center);
          const nearestDistance = Math.abs(cardElements[nearest].getBoundingClientRect().left + cardElements[nearest].offsetWidth / 2 - center);
          return distance < nearestDistance ? index : nearest;
        }, 0);
        setCurrentIndex(nearestIndex);
      }, 100);
    };

    track.addEventListener("scroll", updateActiveCard, { passive: true });
    return () => {
      track.removeEventListener("scroll", updateActiveCard);
      window.clearTimeout(scrollTimerRef.current);
    };
  }, [setCurrentIndex]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || cards.length < 2) return;

    let direction: -1 | 1 = 1;
    const timer = window.setInterval(() => {
      if (activeIndexRef.current >= cards.length - 1) direction = -1;
      else if (activeIndexRef.current <= 0) direction = 1;
      move(direction);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [cards.length, move]);

  const cardsWithActiveState = Children.map(children, (child, index) => {
    if (!isValidElement(child)) return child;
    const element = child as ReactElement<{ className?: string }>;
    const previousIndex = (activeIndex - 1 + cards.length) % cards.length;
    const nextIndex = (activeIndex + 1) % cards.length;
    const positionClass = index === activeIndex ? "is-active" : index === previousIndex ? "is-previous" : index === nextIndex ? "is-next" : "";
    const className = `${element.props.className ?? ""} ${positionClass}`.trim();
    return cloneElement(element, { className });
  });

  return (
    <div className="performance-carousel">
      <button className="performance-carousel-arrow performance-carousel-prev" type="button" aria-label="Previous services" onClick={() => move(-1)}>
        <span aria-hidden="true">←</span>
      </button>
      <div className="performance-cards" id="performance-service-cards" ref={trackRef}>
        {cardsWithActiveState}
      </div>
      <div className="performance-dots" role="group" aria-label="Choose a service">
        {cards.map((_, index) => (
          <button key={index} type="button" aria-label={`Show service ${index + 1}`} aria-current={index === activeIndex ? "true" : undefined} onClick={() => scrollToIndex(index)} />
        ))}
      </div>
      <button className="performance-carousel-arrow performance-carousel-next" type="button" aria-label="Next services" onClick={() => move(1)}>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
