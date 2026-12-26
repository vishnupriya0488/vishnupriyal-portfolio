import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Terminal } from "lucide-react";
import type { ComponentType } from "react";
import { SiCodechef, SiGithub, SiHackerrank, SiKaggle, SiLeetcode } from "react-icons/si";

import { Tilt } from "@/components/fx/tilt";
import { PageTitle } from "@/components/shell/reveal";
import { Page } from "@/components/shell/transition";
import { codingProfiles, pageHead, type CodingId } from "@/lib/portfolio";

export const Route = createFileRoute("/coding")({
  head: () =>
    pageHead("Coding Profiles", "Vishnupriya's GitHub and coding practice profiles."),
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
  const body = (
    <>
      <span className="flex items-center justify-between">
        <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary transition-transform duration-500 group-hover:rotate-[360deg]">
          <Icon className="size-7 text-glow" />
        </span>
        {profile.url ? (
          <ArrowUpRight className="size-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        ) : (
          <Clock className="size-5 text-muted-foreground" />
        )}
      </span>
      <span className="mt-6 block font-display text-2xl font-bold">{profile.name}</span>
      <span className="mt-2 block text-sm text-muted-foreground">{profile.blurb}</span>
      <span className="mt-5 block truncate font-mono text-xs">
        <span className="text-glow">&gt; </span>
        {profile.url ? profile.handle || "open profile" : "link coming soon"}
        <span className="ml-1 inline-block h-3 w-1.5 animate-[blink_1s_steps(1)_infinite] bg-glow align-middle" />
      </span>
    </>
  );
  const classes = "glass block h-full rounded-3xl p-6 transition-colors";
  return (
    <Tilt className="rounded-3xl">
      {profile.url ? (
        <a href={profile.url} target="_blank" rel="noopener noreferrer" className={`${classes} hover:border-glow`}>
          {body}
        </a>
      ) : (
        <div className={classes}>{body}</div>
      )}
    </Tilt>
  );
}

function Coding() {
  return (
    <Page path="/coding" className="justify-start">
      <PageTitle eyebrow="Coding profiles" title="Where I practise" lead="Code, queries and challenges." />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
