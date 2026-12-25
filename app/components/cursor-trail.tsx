"use client";

import { useEffect, useRef } from "react";

const POOL_SIZE = 24;
const COLORS = ["#2563eb", "#c6f432", "#ff6fb5", "#ffd23f", "#8b5cf6", "#25d366"];

interface Sparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  rotation: number;
  vRot: number;
}

export default function CursorTrail() {
  const nodesRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const pool: Sparkle[] = Array.from({ length: POOL_SIZE }, () => ({
      x: -100,
      y: -100,
      vx: 0,
      vy: 0,
      life: 0,
      maxLife: 1,
      size: 14,
      rotation: 0,
      vRot: 0,
    }));

    let cursor = 0;
    let lastX = -100;
    let lastY = -100;
    let rafId = 0;

    const spawn = (x: number, y: number) => {
      const s = pool[cursor];
      cursor = (cursor + 1) % POOL_SIZE;
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.4 + Math.random() * 1.1;
      s.x = x + (Math.random() - 0.5) * 10;
      s.y = y + (Math.random() - 0.5) * 10;
      s.vx = Math.cos(angle) * speed;
      s.vy = Math.sin(angle) * speed + 0.35;
      s.maxLife = 26 + Math.random() * 14;
      s.life = s.maxLife;
      s.size = 10 + Math.random() * 8;
      s.rotation = Math.random() * 360;
      s.vRot = (Math.random() - 0.5) * 6;
    };

    const handlePoint = (x: number, y: number) => {
      const dx = x - lastX;
      const dy = y - lastY;
      if (dx * dx + dy * dy < 36) return;
      lastX = x;
      lastY = y;
      spawn(x, y);
    };

    const onMove = (e: PointerEvent) => {
      handlePoint(e.clientX, e.clientY);
    };

    const onTouch = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (touch) handlePoint(touch.clientX, touch.clientY);
    };

    const animate = () => {
      for (let i = 0; i < POOL_SIZE; i++) {
        const s = pool[i];
        const el = nodesRef.current[i];
        if (!el) continue;

        if (s.life > 0) {
          s.x += s.vx;
          s.y += s.vy;
          s.rotation += s.vRot;
          s.life -= 1;

          const progress = s.life / s.maxLife;
          const scale = (s.size / 14) * (0.4 + progress * 0.8);
          el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0) translate(-50%, -50%) rotate(${s.rotation}deg) scale(${scale})`;
          el.style.opacity = String(progress * 0.9);
        } else {
          el.style.opacity = "0";
        }
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 9999,
      }}
    >
      {Array.from({ length: POOL_SIZE }, (_, i) => (
        <span
          key={i}
          ref={(el) => {
            nodesRef.current[i] = el;
          }}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            fontSize: "16px",
            lineHeight: 1,
            color: COLORS[i % COLORS.length],
            opacity: 0,
            willChange: "transform, opacity",
            userSelect: "none",
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}
