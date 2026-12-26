import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Terminal } from "lucide-react";
import type { ComponentType } from "react";
import { SiCodechef, SiGithub, SiHackerrank, SiKaggle, SiLeetcode } from "react-icons/si";

import { Tilt } from "@/components/fx/tilt";
import { PageTitle } from "@/components/shell/reveal";
import { Page } from "@/components/shell/transition";
import { codingProfiles, pageHead, type CodingId } from "@/lib/portfolio";

export const Route = createFileRoute("/coding")({
  head: () =>
    pageHead("Coding Profiles", "Vishnupriya Lakshmanan's code and project files on GitHub."),
  component: Coding,
});

const icons: Record<CodingId, ComponentType<{ className?: string }>> = {
  github: SiGithub,
  leetcode: SiLeetcode,
  skillrack: Terminal,
  hackerrank: SiHackerrank,
  kaggle: SiKaggle,
  codechef: SiCodechef,
};

function Card({ profile }: { profile: (typeof codingProfiles)[number] }) {
  const Icon = icons[profile.id];
  return (
    <Tilt className="rounded-3xl">
      <a
        href={profile.url}
        target="_blank"
        rel="noopener noreferrer"
        className="glass block h-full rounded-3xl p-6 transition-colors hover:border-glow"
      >
        <span className="flex items-center justify-between">
          <span className="flex size-16 items-center justify-center rounded-2xl bg-secondary transition-transform duration-500 group-hover:rotate-[360deg]">
            <Icon className="size-8 text-glow" />
          </span>
          <ArrowUpRight className="size-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </span>
        <span className="mt-6 block font-display text-3xl font-bold">{profile.name}</span>
        <span className="mt-2 block text-muted-foreground">{profile.blurb}</span>
        <span className="mt-6 block truncate font-mono text-sm">
          <span className="text-glow">&gt; </span>
          {profile.handle}
          <span className="ml-1 inline-block h-3.5 w-2 animate-[blink_1s_steps(1)_infinite] bg-glow align-middle" />
        </span>
      </a>
    </Tilt>
  );
}

function Coding() {
  return (
    <Page path="/coding">
      <PageTitle
        eyebrow="Coding profiles"
        title="Where my code lives"
        lead="Open my GitHub to see the work."
        className="mx-auto text-center"
      />
      <ul className="mx-auto grid w-full max-w-md gap-4">
        {codingProfiles.map((profile, i) => (
          <motion.li
            key={profile.id}
            initial={{ opacity: 0, scale: 0.4, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 220, damping: 15, delay: 0.35 + i * 0.1 }}
          >
            <Card profile={profile} />
          </motion.li>
        ))}
      </ul>
    </Page>
  );
}
