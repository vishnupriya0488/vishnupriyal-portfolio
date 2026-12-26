import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Download, ExternalLink } from "lucide-react";
import { useEffect, useState } from "react";

import { Tilt } from "@/components/fx/tilt";
import { PageTitle } from "@/components/shell/reveal";
import { Page } from "@/components/shell/transition";
import { pageHead, profile } from "@/lib/portfolio";

export const Route = createFileRoute("/resume")({
  head: () => pageHead("Resume", "Download Vishnupriya Lakshmanan's data analyst resume as a PDF."),
  component: Resume,
});

type Phase = "idle" | "working" | "done";

function DownloadButton() {
  const [phase, setPhase] = useState<Phase>("idle");

  useEffect(() => {
    if (phase === "idle") return;
    const timer = setTimeout(
      () => setPhase(phase === "working" ? "done" : "idle"),
      phase === "working" ? 1100 : 2400,
    );
    return () => clearTimeout(timer);
  }, [phase]);

  const label = { idle: "Download resume", working: "Preparing", done: "Download started" }[phase];
  const Icon = phase === "done" ? Check : Download;

  return (
    // A plain download link: the file saves on the click itself, the animation follows.
    <motion.a
      href={profile.resumeFile}
      download={profile.resumeName}
      onClick={() => setPhase("working")}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileFocus="hover"
      whileTap={{ scale: 0.96 }}
      className="shadow-glow relative inline-flex min-w-72 items-center justify-center gap-3 overflow-hidden rounded-full border border-glow px-8 py-5 text-lg font-bold"
    >
      <motion.span
        aria-hidden
        className="absolute inset-0 origin-left bg-glow"
        variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 } }}
        transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
      />
      {phase !== "idle" && (
        <motion.span
          aria-hidden
          className="absolute inset-y-0 left-0 bg-foreground/35"
          initial={{ width: "0%" }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.05, ease: "easeInOut" }}
        />
      )}
      <motion.span
        className="relative flex items-center gap-3"
        variants={{ rest: { color: "var(--foreground)" }, hover: { color: "var(--primary-foreground)" } }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={phase}
            initial={{ opacity: 0, y: -18, rotate: -30 }}
            animate={
              phase === "working"
                ? { opacity: 1, y: [0, 6, 0], rotate: 0, transition: { y: { repeat: Infinity, duration: 0.6 } } }
                : { opacity: 1, y: 0, rotate: 0 }
            }
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.18 }}
          >
            <Icon className="size-5" />
          </motion.span>
        </AnimatePresence>
        <span aria-live="polite">{label}</span>
      </motion.span>
    </motion.a>
  );
}

function Resume() {
  return (
    <Page path="/resume">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
        <div className="min-w-0">
          <PageTitle
            eyebrow="Resume"
            title="One page, the whole story"
            lead="Education, skills, internship, projects, published research and certifications."
          />
          <div className="flex flex-col items-start gap-5">
            <DownloadButton />
            <a
              href={profile.resumeFile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-glow"
            >
              Open in a new tab <ExternalLink className="size-4" />
            </a>
          </div>
        </div>

        <motion.div
          className="relative mx-auto w-full max-w-sm"
          initial={{ opacity: 0, rotateY: -50, y: 40 }}
          animate={{ opacity: 1, rotateY: 0, y: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformPerspective: 1200 }}
        >
          <motion.div initial="rest" whileHover="fan" animate="rest" className="relative">
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-xl bg-glow/35"
              variants={{ rest: { rotate: -3, x: -6 }, fan: { rotate: -9, x: -26 } }}
            />
            <motion.span
              aria-hidden
              className="absolute inset-0 rounded-xl bg-rose/30"
              variants={{ rest: { rotate: 3, x: 6 }, fan: { rotate: 9, x: 26 } }}
            />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <Tilt strength={14} className="overflow-hidden rounded-xl">
                <a href={profile.resumeFile} target="_blank" rel="noopener noreferrer">
                  <img
                    src={profile.resumePreview}
                    alt={`Preview of ${profile.fullName}'s resume`}
                    width={1075}
                    height={1521}
                    fetchPriority="high"
                    className="block h-auto w-full"
                  />
                </a>
              </Tilt>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </Page>
  );
}
