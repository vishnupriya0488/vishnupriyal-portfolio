import { useEffect, useRef, useState } from "react";

import type { TransitionStyle } from "@/lib/portfolio";

type Rgb = { r: number; g: number; b: number };

type Particle = {
  color: { value: string; rgb: Rgb };
  shape: string;
  vx: number;
  vy: number;
  vx_i: number;
  vy_i: number;
};

type PJS = {
  particles: {
    array: Particle[];
    move: { speed: number; enable: boolean; direction: string };
    line_linked: { enable: boolean; color_rgb_line: Rgb; opacity: number };
    shape: { type: string };
  };
  interactivity: {
    status?: string;
    mouse: { pos_x?: number | null; pos_y?: number | null };
    events: { onhover: { mode: string } };
  };
};

declare global {
  interface Window {
    particlesJS?: (id: string, config: unknown) => void;
    pJSDom?: { pJS: PJS }[];
  }
}

const ROSE = "#ff5c9d";
const AMBER = "#ffb24a";
const AQUA = "#4fe3d8";
const LIME = "#a6ee6a";

type Mood = {
  colors: string[];
  speed: number;
  /** Average drift; [0, 0] is free movement. */
  drift: [number, number];
  lines: boolean;
  lineColor: string;
  shape: "circle" | "edge" | "triangle";
  hover: "grab" | "repulse" | "bubble";
};

const moods: Record<TransitionStyle, Mood> = {
  iris: { colors: [ROSE, AQUA, AMBER], speed: 1.6, drift: [0, 0], lines: true, lineColor: ROSE, shape: "circle", hover: "grab" },
  slash: { colors: [AMBER, ROSE], speed: 2.6, drift: [0.35, -0.8], lines: false, lineColor: AMBER, shape: "circle", hover: "repulse" },
  blinds: { colors: [AQUA], speed: 0.9, drift: [0, 0], lines: true, lineColor: AQUA, shape: "circle", hover: "grab" },
  mosaic: { colors: [ROSE, AMBER, AQUA], speed: 1.2, drift: [0, 0], lines: false, lineColor: ROSE, shape: "edge", hover: "bubble" },
  equalizer: { colors: [LIME, AQUA], speed: 2.2, drift: [0, -0.9], lines: false, lineColor: LIME, shape: "triangle", hover: "repulse" },
  ripple: { colors: [AMBER, ROSE], speed: 1.3, drift: [0, 0], lines: true, lineColor: AMBER, shape: "circle", hover: "bubble" },
  pageturn: { colors: [AQUA, "#f5eef4"], speed: 0.6, drift: [-0.5, 0.15], lines: false, lineColor: AQUA, shape: "circle", hover: "grab" },
  scan: { colors: [LIME], speed: 2.8, drift: [0, 1], lines: false, lineColor: LIME, shape: "edge", hover: "grab" },
  burst: { colors: [ROSE, AMBER, AQUA, LIME], speed: 2, drift: [0, 0], lines: true, lineColor: ROSE, shape: "circle", hover: "repulse" },
};

function hexToRgb(hex: string): Rgb {
  const n = parseInt(hex.slice(1), 16);
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function applyMood(pJS: PJS, mood: Mood) {
  pJS.particles.move.speed = mood.speed;
  pJS.particles.shape.type = mood.shape;
  pJS.particles.line_linked.enable = mood.lines;
  pJS.particles.line_linked.color_rgb_line = hexToRgb(mood.lineColor);
  pJS.interactivity.events.onhover.mode = mood.hover;
  const [dx, dy] = mood.drift;
  pJS.particles.array.forEach((p, i) => {
    const hex = mood.colors[i % mood.colors.length] ?? ROSE;
    p.color = { value: hex, rgb: hexToRgb(hex) };
    p.shape = mood.shape;
    const jitter = dx === 0 && dy === 0 ? 1 : 0.35;
    p.vx = dx + (Math.random() - 0.5) * jitter;
    p.vy = dy + (Math.random() - 0.5) * jitter;
    p.vx_i = p.vx;
    p.vy_i = p.vy;
  });
}

function loadParticlesScript(): Promise<void> {
  if (window.particlesJS) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    // particles.js needs non-strict JavaScript, so it ships as a classic script.
    script.src = "/vendor/particles.js";
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("particles failed to load"));
    document.head.appendChild(script);
  });
}

export function ParticlesField({ mood }: { mood: TransitionStyle }) {
  const [ready, setReady] = useState(false);
  const pjs = useRef<PJS | null>(null);

  useEffect(() => {
    let cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 768px)").matches;

    loadParticlesScript()
      .then(() => {
        // Initialise once per page load; later pages only retune the running field.
        if (cancelled || !window.particlesJS) return;
        if (!document.querySelector("#particles-field canvas")) {
          window.particlesJS("particles-field", {
            particles: {
              number: { value: small ? 34 : 78, density: { enable: false } },
              color: { value: ROSE },
              shape: { type: "circle", polygon: { nb_sides: 6 } },
              opacity: { value: 0.65, random: true },
              size: { value: 3.2, random: true },
              line_linked: { enable: true, distance: small ? 110 : 150, color: ROSE, opacity: 0.22, width: 1 },
              move: { enable: !reduced, speed: 1.6, direction: "none", out_mode: "out" },
            },
            interactivity: {
              detect_on: "window",
              events: { onhover: { enable: !reduced, mode: "grab" }, onclick: { enable: false }, resize: true },
              modes: {
                grab: { distance: 190, line_linked: { opacity: 0.7 } },
                repulse: { distance: 130, duration: 0.4 },
                bubble: { distance: 180, size: 8, duration: 0.3, opacity: 0.9 },
              },
            },
            retina_detect: false,
          });
        }
        pjs.current = window.pJSDom?.[0]?.pJS ?? null;
        setReady(true);
      })
      .catch(() => {
        // Decorative only: the page works without it.
      });

    // particles.js listens for the mouse only; forward touches so phones react too.
    const touch = (event: TouchEvent) => {
      const point = event.touches[0];
      if (!pjs.current || !point) return;
      pjs.current.interactivity.mouse.pos_x = point.clientX;
      pjs.current.interactivity.mouse.pos_y = point.clientY;
      pjs.current.interactivity.status = "mousemove";
    };
    const release = () => {
      if (pjs.current) pjs.current.interactivity.status = "mouseleave";
    };
    window.addEventListener("touchmove", touch, { passive: true });
    window.addEventListener("touchend", release, { passive: true });
    return () => {
      cancelled = true;
      window.removeEventListener("touchmove", touch);
      window.removeEventListener("touchend", release);
    };
  }, []);

  useEffect(() => {
    if (ready && pjs.current) applyMood(pjs.current, moods[mood]);
  }, [mood, ready]);

  return <div id="particles-field" aria-hidden className="pointer-events-none fixed inset-0 z-0" />;
}
