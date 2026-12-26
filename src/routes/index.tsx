import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

import { CountUp } from "@/components/fx/count-up";
import { Tilt } from "@/components/fx/tilt";
import { riseContainer, riseItem } from "@/components/shell/reveal";
import { Page, TransitionLink } from "@/components/shell/transition";
import { HeroVisual } from "@/components/three/scene-frame";
import { achievements, certifications, journey, pageHead, profile } from "@/lib/portfolio";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Home",
      "Portfolio of Vishnupriya Lakshmanan, a data analyst in Bengaluru working with SQL, Python, Power BI and Tableau.",
    ),
  component: Home,
});

const inView = {
  initial: "hidden",
  whileInView: "shown",
  viewport: { once: true, margin: "-60px" },
} as const;

function Home() {
  return (
    <Page path="/" className="justify-start">
      <section className="grid min-h-[calc(100svh-14rem)] items-center gap-2 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <motion.div
          variants={riseContainer}
          initial="hidden"
          animate="shown"
          className="order-2 min-w-0 lg:order-1"
        >
          <motion.p
            variants={riseItem}
            className="mb-4 flex items-center gap-2 text-sm font-semibold text-muted-foreground"
          >
            <MapPin className="size-4 text-glow" /> {profile.location}
          </motion.p>
          <h1 className="font-extrabold leading-[0.95]">
            <motion.span
              variants={riseItem}
              className="block text-[clamp(1.9rem,9.6vw,5.25rem)] lg:text-[clamp(2.4rem,4.6vw,4.25rem)]"
            >
              {profile.firstName}
            </motion.span>
            <motion.span
              variants={riseItem}
              className="text-gradient block pb-2 text-[clamp(1.6rem,7.6vw,4rem)] lg:text-[clamp(2rem,4.2vw,3.5rem)]"
            >
              {profile.role}
            </motion.span>
          </h1>
          <motion.p
            variants={riseItem}
            className="mt-4 max-w-md text-lg text-muted-foreground sm:text-xl"
          >
            {profile.tagline}
          </motion.p>
          <motion.div variants={riseItem} className="mt-8 flex flex-wrap gap-3">
            <TransitionLink
              to="/hire"
              className="shadow-glow inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground transition-transform hover:scale-105"
            >
              Hire me <ArrowUpRight className="size-4" />
            </TransitionLink>
            <TransitionLink
              to="/projects"
              className="glass rounded-full px-7 py-3.5 font-semibold transition-colors hover:border-glow"
            >
              See my projects
            </TransitionLink>
          </motion.div>
        </motion.div>
        <motion.div
          className="order-1 min-w-0 lg:order-2"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <HeroVisual className="h-[34svh] min-h-60 w-full sm:h-[44svh] lg:h-[62svh]" />
        </motion.div>
      </section>

      <button
        type="button"
        onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
        className="mx-auto mt-4 flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-glow"
      >
        About me
        <motion.span animate={{ y: [0, 5, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown className="size-4" />
        </motion.span>
      </button>

      <section id="about" className="scroll-mt-24 pt-20">
        <motion.div variants={riseContainer} {...inView}>
          <motion.h2 variants={riseItem} className="text-3xl font-extrabold sm:text-5xl">
            About me
          </motion.h2>
          <motion.p
            variants={riseItem}
            className="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground sm:text-2xl"
          >
            {profile.intro}
          </motion.p>
        </motion.div>

        <h2 className="mt-14 text-2xl font-extrabold sm:text-4xl">Achievements</h2>
        <motion.ul
          variants={riseContainer}
          {...inView}
          className="mt-6 grid gap-4 sm:grid-cols-2"
        >
          {achievements.map((item, i) => (
            <motion.li key={item.title} variants={riseItem}>
              <Tilt className="glass rounded-2xl p-5 sm:p-7">
                <p className="flex items-baseline gap-2">
                  <span className="font-display text-5xl font-extrabold text-glow sm:text-6xl">
                    <CountUp value={item.value} delay={i * 0.1} />
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">{item.unit}</span>
                </p>
                <h3 className="mt-3 text-lg font-bold">{item.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{item.text}</p>
              </Tilt>
            </motion.li>
          ))}
        </motion.ul>

        <h2 className="mt-20 text-2xl font-extrabold sm:text-4xl">The path so far</h2>
        <ol className="relative mt-8 space-y-4 pl-7">
          <motion.span
            aria-hidden
            className="absolute bottom-2 left-2 top-2 w-px origin-top bg-linear-to-b from-rose via-amber-glow to-aqua"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeInOut" }}
          />
          {journey.map((step) => (
            <motion.li
              key={step.title}
              className="glass relative rounded-2xl p-5"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.6 }}
            >
              <span className="absolute -left-6 top-6 size-2.5 rounded-full bg-glow" />
              <p className="font-mono text-xs text-glow">{step.when}</p>
              <h3 className="mt-1 text-lg font-bold">{step.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
            </motion.li>
          ))}
        </ol>

        <h2 className="mt-14 text-xl font-bold">Certifications</h2>
        <motion.ul variants={riseContainer} {...inView} className="mt-4 flex flex-wrap gap-3">
          {certifications.map((name) => (
            <motion.li
              key={name}
              variants={riseItem}
              whileHover={{ y: -4 }}
              className="glass rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              {name}
            </motion.li>
          ))}
        </motion.ul>
      </section>
    </Page>
  );
}
