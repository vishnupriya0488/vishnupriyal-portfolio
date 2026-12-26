import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ChartColumn,
  ChartLine,
  ChartScatter,
  Database,
  Lightbulb,
  Search,
  Sheet,
  Sparkles,
} from "lucide-react";
import type { ComponentType } from "react";
import { SiMysql, SiNumpy, SiPandas, SiPython } from "react-icons/si";

import { CountUp } from "@/components/fx/count-up";
import { PageTitle } from "@/components/shell/reveal";
import { Page } from "@/components/shell/transition";
import { pageHead, skillGroups, spokenLanguages, sqlConcepts, type SkillIcon } from "@/lib/portfolio";

export const Route = createFileRoute("/skills")({
  head: () =>
    pageHead("Skills", "SQL, Python, MySQL, Power BI, Tableau, Excel, Pandas, NumPy and Matplotlib skills."),
  component: Skills,
});

const icons: Record<SkillIcon, ComponentType<{ className?: string }>> = {
  sql: Database,
  python: SiPython,
  mysql: SiMysql,
  powerbi: ChartColumn,
  tableau: ChartScatter,
  excel: Sheet,
  pandas: SiPandas,
  numpy: SiNumpy,
  matplotlib: ChartLine,
  clean: Sparkles,
  eda: Search,
  interpret: Lightbulb,
};

const bars = ["bg-rose", "bg-amber-glow", "bg-aqua", "bg-lime-glow"];

function Skills() {
  return (
    <Page path="/skills" className="justify-start">
      <PageTitle
        eyebrow="Skills"
        title="The tools on my bench"
        lead="Bars show my own rating of how comfortable I am with each."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {skillGroups.map((group, g) => (
          <motion.section
            key={group.title}
            className="glass rounded-3xl p-6"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ type: "spring", stiffness: 90, damping: 16, delay: (g % 2) * 0.12 }}
          >
            <h2 className="mb-6 text-lg font-bold">{group.title}</h2>
            <ul className="space-y-5">
              {group.skills.map((skill, i) => {
                const Icon = icons[skill.icon];
                return (
                  <motion.li
                    key={skill.name}
                    className="flex items-center gap-4"
                    initial="hidden"
                    whileInView="shown"
                    whileHover="hover"
                    viewport={{ once: true }}
                  >
                    <motion.span
                      className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-secondary"
                      variants={{
                        hidden: { scale: 0, rotate: -120 },
                        shown: {
                          scale: 1,
                          rotate: 0,
                          transition: { type: "spring", delay: 0.2 + i * 0.12 },
                        },
                        hover: { rotate: [0, -12, 12, 0], scale: 1.12 },
                      }}
                    >
                      <Icon className="size-6 text-glow" />
                    </motion.span>
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex items-baseline justify-between gap-3 text-sm font-semibold">
                        <span className="truncate">{skill.name}</span>
                        <span className="font-mono text-muted-foreground">
                          <CountUp value={skill.level} suffix="%" delay={0.2 + i * 0.12} />
                        </span>
                      </div>
                      <div
                        className="h-2.5 overflow-hidden rounded-full bg-foreground/10"
                        role="meter"
                        aria-label={skill.name}
                        aria-valuenow={skill.level}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <motion.div
                          className={`h-full rounded-full ${bars[(g + i) % bars.length]}`}
                          variants={{
                            hidden: { width: "0%" },
                            shown: {
                              width: `${skill.level}%`,
                              transition: { duration: 1.4, delay: 0.25 + i * 0.12, ease: [0.16, 1, 0.3, 1] },
                            },
                            hover: { filter: "brightness(1.3)" },
                          }}
                        />
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          </motion.section>
        ))}
      </div>

      <h2 className="mt-12 text-lg font-bold">SQL concepts</h2>
      <ul className="mt-4 flex flex-wrap gap-3">
        {sqlConcepts.map((concept, i) => (
          <motion.li
            key={concept}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: i * 0.06 }}
            whileHover={{ y: -5, rotate: -3 }}
            className="glass rounded-full px-4 py-2 font-mono text-sm"
          >
            {concept}
          </motion.li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted-foreground">
        Languages I speak: {spokenLanguages.join(" and ")}.
      </p>
    </Page>
  );
}
