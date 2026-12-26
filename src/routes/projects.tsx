import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SiGithub } from "react-icons/si";

import { Tilt } from "@/components/fx/tilt";
import { PageTitle } from "@/components/shell/reveal";
import { Page } from "@/components/shell/transition";
import { ProjectVisual } from "@/components/three/scene-frame";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { pageHead, profile, projects, type Project } from "@/lib/portfolio";

export const Route = createFileRoute("/projects")({
  head: () =>
    pageHead(
      "Projects",
      "Data analytics projects in supply chain, telecom churn, CRM and Medicare fraud detection.",
    ),
  component: Projects,
});

const filters = ["All", "Dashboard", "Analysis", "Machine learning"] as const;

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [active, setActive] = useState(false);
  return (
    <div
      className="h-full"
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
    >
      <Tilt className="glass rounded-3xl transition-colors hover:border-glow">
        <button type="button" onClick={onOpen} className="flex h-full w-full flex-col rounded-3xl text-left">
          <ProjectVisual viz={project.viz} active={active} className="h-52 w-full sm:h-60" />
          <span className="flex flex-1 flex-col p-6 pt-2">
            <span className="text-xs font-semibold text-glow">{project.category}</span>
            <span className="mt-1 font-display text-xl font-bold sm:text-2xl">{project.title}</span>
            <span className="mt-2 text-sm text-muted-foreground">{project.summary}</span>
            <span className="mt-4 flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span key={tool} className="rounded-full bg-secondary px-3 py-1 font-mono text-[0.7rem]">
                  {tool}
                </span>
              ))}
            </span>
            <span className="mt-5 flex items-center gap-1.5 text-sm font-bold">
              View details
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </span>
        </button>
      </Tilt>
    </div>
  );
}

function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<Project | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const visible = projects.filter((p) => filter === "All" || p.category === filter);

  return (
    <Page path="/projects" className="justify-start">
      <PageTitle
        eyebrow="Projects"
        title="Questions I've put to data"
        lead="Move over a card to spin its model. Open it to see how the work was done."
      />
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects" data-no-swipe>
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
            className="relative rounded-full px-4 py-2 text-sm font-semibold"
          >
            {filter === name && (
              <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-glow" />
            )}
            <span className={filter === name ? "relative text-primary-foreground" : "relative text-muted-foreground"}>
              {name}
            </span>
          </button>
        ))}
      </div>

      <motion.ul layout className="grid gap-5 sm:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => (
            <motion.li
              key={project.id}
              layout
              initial={{ opacity: 0, y: 60, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-20px" }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard
                project={project}
                onOpen={() => {
                  setOpen(project);
                  setIsOpen(true);
                }}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      <a
        href={profile.github}
        target="_blank"
        rel="noopener noreferrer"
        className="glass mx-auto mt-10 inline-flex items-center gap-2 self-center rounded-full px-6 py-3 text-sm font-semibold hover:border-glow"
      >
        <SiGithub className="size-4" /> More on my GitHub
      </a>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent data-accent="rose" className="max-h-[85svh] w-[calc(100%-2rem)] overflow-y-auto rounded-3xl sm:max-w-xl">
          {open && (
            <>
              <DialogHeader className="text-left">
                <DialogTitle className="pr-6 font-display text-2xl leading-tight">{open.title}</DialogTitle>
                <DialogDescription className="text-base">{open.question}</DialogDescription>
              </DialogHeader>
              <ol className="space-y-3">
                {open.approach.map((step, i) => (
                  <motion.li
                    key={step}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.1 }}
                    className="flex gap-3 text-sm"
                  >
                    <span className="font-mono text-glow">{i + 1}</span>
                    <span>{step}</span>
                  </motion.li>
                ))}
              </ol>
              <p className="font-mono text-xs text-muted-foreground">{open.tools.join("  /  ")}</p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Page>
  );
}
