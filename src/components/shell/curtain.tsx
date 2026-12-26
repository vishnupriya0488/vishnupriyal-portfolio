import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

import type { PageMeta, TransitionStyle } from "@/lib/portfolio";

const ease = [0.76, 0, 0.24, 1] as const;

const panel = "absolute bg-card";

function Iris() {
  const v: Variants = {
    hidden: { clipPath: "circle(0% at 50% 50%)" },
    cover: { clipPath: "circle(120% at 50% 50%)", transition: { duration: 0.6, ease } },
    reveal: { clipPath: "circle(0% at 88% 12%)", transition: { duration: 0.65, ease } },
  };
  return (
    <motion.div variants={v} className={`${panel} inset-0`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--glow)_40%,transparent),transparent_60%)]" />
    </motion.div>
  );
}

function Slash() {
  const make = (delay: number): Variants => ({
    hidden: { x: "-135%", skewX: -16 },
    cover: { x: "0%", skewX: -16, transition: { duration: 0.5, ease, delay } },
    reveal: { x: "135%", skewX: -16, transition: { duration: 0.55, ease, delay: 0.12 - delay } },
  });
  return (
    <>
      <motion.div variants={make(0)} className="absolute -inset-x-[30%] inset-y-0 bg-glow" />
      <motion.div variants={make(0.06)} className="absolute -inset-x-[30%] inset-y-0 bg-secondary" />
      <motion.div variants={make(0.12)} className={`${panel} -inset-x-[30%] inset-y-0`} />
    </>
  );
}

function Blinds() {
  return (
    <div className="absolute inset-0 flex flex-col">
      {Array.from({ length: 7 }, (_, i) => (
        <motion.div
          key={i}
          className="-mb-px flex-1 border-b-2 border-glow bg-card"
          variants={{
            hidden: { scaleY: 0, originY: 0 },
            cover: { scaleY: 1, originY: 0, transition: { duration: 0.34, ease, delay: i * 0.04 } },
            reveal: { scaleY: 0, originY: 1, transition: { duration: 0.34, ease, delay: i * 0.04 } },
          }}
        />
      ))}
    </div>
  );
}

function Mosaic() {
  const cols = 5;
  const rows = 7;
  return (
    <div
      className="absolute inset-0 grid"
      style={{
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
      }}
    >
      {Array.from({ length: cols * rows }, (_, i) => {
        const delay = ((i % cols) + Math.floor(i / cols)) * 0.028;
        return (
          <motion.div
            key={i}
            className={i % 7 === 3 ? "bg-secondary" : "bg-card"}
            variants={{
              hidden: { scale: 0, rotate: 45 },
              cover: { scale: 1.02, rotate: 0, transition: { duration: 0.3, ease, delay } },
              reveal: { scale: 0, rotate: -45, transition: { duration: 0.34, ease, delay } },
            }}
          />
        );
      })}
    </div>
  );
}

function Equalizer() {
  return (
    <div className="absolute inset-0 flex">
      {Array.from({ length: 12 }, (_, i) => {
        const delay = Math.abs(Math.sin(i * 1.7)) * 0.16;
        return (
          <motion.div
            key={i}
            className="-mr-px h-full flex-1 border-t-4 border-glow bg-card"
            variants={{
              hidden: { y: "102%" },
              cover: { y: "0%", transition: { duration: 0.42, ease, delay } },
              reveal: { y: "-102%", transition: { duration: 0.45, ease, delay } },
            }}
          />
        );
      })}
    </div>
  );
}

function Ripple() {
  const ring = (delay: number): Variants => ({
    hidden: { scale: 0 },
    cover: { scale: 1, transition: { duration: 0.56, ease, delay } },
    reveal: { scale: 0, opacity: 0, transition: { duration: 0.55, ease, delay: 0.1 - delay } },
  });
  const circle = "absolute left-1/2 top-full h-[280vmax] w-[280vmax] -ml-[140vmax] -mt-[140vmax] rounded-full";
  return (
    <>
      <motion.div variants={ring(0)} className={`${circle} bg-glow/70`} />
      <motion.div variants={ring(0.05)} className={`${circle} bg-secondary`} />
      <motion.div variants={ring(0.1)} className={`${circle} bg-card`} />
    </>
  );
}

function PageTurn() {
  return (
    <motion.div
      className={`${panel} inset-0 border-l-4 border-glow`}
      style={{ transformPerspective: 1600 }}
      variants={{
        hidden: { x: "102%", rotateY: -35, originX: 0 },
        cover: { x: "0%", rotateY: 0, originX: 0, transition: { duration: 0.6, ease } },
        reveal: { rotateY: -96, originX: 0, opacity: 0.4, transition: { duration: 0.65, ease } },
      }}
    >
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-transparent to-glow/20" />
    </motion.div>
  );
}

function Scan() {
  return (
    <motion.div
      className={`${panel} inset-0`}
      variants={{
        hidden: { clipPath: "inset(0% 0% 100% 0%)" },
        cover: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.56, ease } },
        reveal: { clipPath: "inset(100% 0% 0% 0%)", transition: { duration: 0.56, ease } },
      }}
    >
      <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent_0_3px,color-mix(in_oklab,var(--glow)_14%,transparent)_3px_4px)]" />
      <motion.div
        className="shadow-glow absolute inset-x-0 h-1 bg-glow"
        variants={{
          hidden: { top: "0%" },
          cover: { top: "99%", transition: { duration: 0.56, ease } },
          reveal: { top: "0%", opacity: 0, transition: { duration: 0.5, ease } },
        }}
      />
    </motion.div>
  );
}

function Burst() {
  const circle = "absolute left-1/2 top-1/2 h-[240vmax] w-[240vmax] -ml-[120vmax] -mt-[120vmax] rounded-full";
  const make = (delay: number): Variants => ({
    hidden: { scale: 0, rotate: 0 },
    cover: { scale: 1, rotate: 90, transition: { duration: 0.52, ease, delay } },
    reveal: { scale: 1.2, opacity: 0, transition: { duration: 0.5, ease, delay } },
  });
  return (
    <>
      <motion.div
        variants={make(0)}
        className={`${circle} bg-[conic-gradient(var(--rose),var(--amber),var(--lime),var(--aqua),var(--rose))]`}
      />
      <motion.div variants={make(0.09)} className={`${circle} bg-card`} />
    </>
  );
}

const styles: Record<TransitionStyle, () => ReactNode> = {
  iris: Iris,
  slash: Slash,
  blinds: Blinds,
  mosaic: Mosaic,
  equalizer: Equalizer,
  ripple: Ripple,
  pageturn: PageTurn,
  scan: Scan,
  burst: Burst,
};

export function Curtain({ meta }: { meta: PageMeta }) {
  const Shape = styles[meta.style];
  return (
    <motion.div
      aria-hidden
      data-accent={meta.accent}
      className="fixed inset-0 z-50 overflow-hidden"
      initial="hidden"
      animate="cover"
      exit="reveal"
    >
      <Shape />
      <motion.div
        className="absolute inset-0 flex items-center justify-center px-6"
        variants={{
          hidden: { opacity: 0, y: 30, letterSpacing: "0.3em" },
          cover: {
            opacity: 1,
            y: 0,
            letterSpacing: "0em",
            transition: { delay: 0.22, duration: 0.4 },
          },
          reveal: { opacity: 0, y: -30, transition: { duration: 0.22 } },
        }}
      >
        <span className="text-center font-display text-4xl font-extrabold text-glow sm:text-7xl">
          {meta.label}
        </span>
      </motion.div>
    </motion.div>
  );
}
