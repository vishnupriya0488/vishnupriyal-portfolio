import { createFileRoute } from "@tanstack/react-router";
import { motion, useSpring } from "framer-motion";
import { ArrowUpRight, ChartColumn, Database, Sparkles } from "lucide-react";
import type { PointerEvent } from "react";

import { Tilt } from "@/components/fx/tilt";
import { riseContainer, riseItem } from "@/components/shell/reveal";
import { Page, TransitionLink } from "@/components/shell/transition";
import { pageHead, profile, services } from "@/lib/portfolio";

export const Route = createFileRoute("/hire")({
  head: () =>
    pageHead("Hire Me", "Hire Vishnupriya for entry-level data analyst work: dashboards, SQL and data cleaning."),
  component: Hire,
});

const MotionLink = motion.create(TransitionLink);
const icons = [ChartColumn, Database, Sparkles];

/** Magnetic button with a trail of blurred echoes on hover. */
function HireButton() {
  const x = useSpring(0, { stiffness: 220, damping: 14 });
  const y = useSpring(0, { stiffness: 220, damping: 14 });
  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.28);
    y.set((event.clientY - box.top - box.height / 2) * 0.28);
  };

  return (
    <div
      className="relative flex items-center justify-center py-14"
      onPointerMove={onMove}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {[0, 1, 2].map((ring) => (
        <motion.span
          key={ring}
          aria-hidden
          className="absolute h-24 w-64 rounded-full border border-glow"
          animate={{ scale: [1, 1.9], opacity: [0.55, 0] }}
          transition={{ duration: 2.7, delay: ring * 0.9, repeat: Infinity, ease: "easeOut" }}
        />
      ))}
      <span
        aria-hidden
        className="absolute size-72 animate-[spin-slow_7s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent,var(--rose),transparent_35%,var(--amber),transparent_70%,var(--aqua),transparent)] opacity-40 blur-2xl"
      />
      <motion.div style={{ x, y }} initial="rest" animate="rest" whileHover="hover" whileFocus="hover" whileTap="hover" className="relative">
        {[1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute inset-0 rounded-full bg-glow"
            style={{ filter: `blur(${i * 3}px)` }}
            variants={{
              rest: { x: 0, opacity: 0, scaleX: 1 },
              hover: {
                x: [0, -i * 22, 0, i * 22, 0],
                opacity: 0.42 / i,
                scaleX: 1 + i * 0.03,
                transition: { x: { duration: 1.1, repeat: Infinity, delay: i * 0.035 } },
              },
            }}
          />
        ))}
        <MotionLink
          to="/contact"
          variants={{ rest: { scale: 1 }, hover: { scale: 1.07 } }}
          className="shadow-glow relative flex items-center gap-3 overflow-hidden rounded-full bg-glow px-12 py-6 font-display text-2xl font-extrabold text-primary-foreground sm:text-3xl"
        >
          <motion.span
            className="flex items-center gap-3"
            variants={{
              rest: { filter: "blur(0px)", x: 0 },
              hover: { filter: ["blur(5px)", "blur(0px)"], x: [-10, 0], transition: { duration: 0.35 } },
            }}
          >
            Hire me <ArrowUpRight className="size-7" />
          </motion.span>
          <motion.span
            aria-hidden
            className="absolute inset-y-0 w-16 -skew-x-12 bg-foreground/45 blur-md"
            variants={{
              rest: { left: "-30%" },
              hover: { left: "130%", transition: { duration: 0.8, repeat: Infinity, repeatDelay: 0.5 } },
            }}
          />
        </MotionLink>
      </motion.div>
    </div>
  );
}

function Hire() {
  return (
    <Page path="/hire" className="items-center text-center">
      <motion.div variants={riseContainer} initial="hidden" animate="shown" className="w-full">
        <motion.p variants={riseItem} className="mb-4 text-sm font-semibold text-glow">
          Open to data analyst roles
        </motion.p>
        <motion.h1
          variants={riseItem}
          className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl"
        >
          Let's turn your data into <span className="text-gradient">decisions</span>
        </motion.h1>
        <motion.p variants={riseItem} className="mx-auto mt-5 max-w-xl text-lg text-muted-foreground">
          {profile.firstName} is ready to clean it, query it, chart it and explain what it means.
        </motion.p>
        <motion.div variants={riseItem}>
          <HireButton />
        </motion.div>
        <ul className="grid gap-4 text-left sm:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[i] ?? Sparkles;
            return (
              <motion.li
                key={service.title}
                initial={{ opacity: 0, y: 50, rotate: (i - 1) * 4 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.5 + i * 0.12, type: "spring", stiffness: 120, damping: 14 }}
              >
                <Tilt className="glass rounded-2xl p-6">
                  <Icon className="size-7 text-glow" />
                  <h2 className="mt-4 text-lg font-bold">{service.title}</h2>
                  <p className="mt-2 text-sm text-muted-foreground">{service.text}</p>
                </Tilt>
              </motion.li>
            );
          })}
        </ul>
      </motion.div>
    </Page>
  );
}
