import { createFileRoute } from "@tanstack/react-router";
import { motion, type Variants } from "framer-motion";
import type { ComponentType } from "react";
import { FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import { SiGithub, SiInstagram, SiYoutube } from "react-icons/si";

import { PageTitle } from "@/components/shell/reveal";
import { Page, TransitionLink } from "@/components/shell/transition";
import { pageHead, socials, type SocialId } from "@/lib/portfolio";

export const Route = createFileRoute("/connect")({
  head: () => pageHead("Social", "Find Vishnupriya Lakshmanan on LinkedIn, GitHub and other networks."),
  component: Connect,
});

/** Each network moves in its own way. */
const looks: Record<
  SocialId,
  { Icon: ComponentType<{ className?: string }>; fill: string; motion: Variants }
> = {
  linkedin: {
    Icon: FaLinkedinIn,
    fill: "bg-aqua",
    motion: { hover: { y: [0, -18, 0, -8, 0], transition: { duration: 0.8 } } },
  },
  instagram: {
    Icon: SiInstagram,
    fill: "bg-[conic-gradient(var(--amber),var(--rose),var(--aqua),var(--amber))]",
    motion: { hover: { rotate: 360, scale: 1.1, transition: { duration: 0.7 } } },
  },
  github: {
    Icon: SiGithub,
    fill: "bg-foreground",
    motion: { hover: { rotate: [0, -16, 14, -9, 6, 0], transition: { duration: 0.7 } } },
  },
  youtube: {
    Icon: SiYoutube,
    fill: "bg-rose",
    motion: { hover: { scale: [1, 1.28, 0.95, 1.14, 1], transition: { duration: 0.7 } } },
  },
  twitter: {
    Icon: FaXTwitter,
    fill: "bg-amber-glow",
    motion: { hover: { rotateY: 360, transition: { duration: 0.8 } } },
  },
};

function Connect() {
  return (
    <Page path="/connect" className="items-center text-center">
      <PageTitle eyebrow="Social links" title="Find me around the web" className="mx-auto" />
      <ul className="flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-8 sm:gap-x-10">
        {socials.map((social, i) => {
          const look = looks[social.id];
          const tile = (
            <>
              <motion.span
                variants={look.motion}
                className="relative flex size-24 items-center justify-center sm:size-28"
              >
                <span
                  className={`absolute inset-0 rounded-[2rem] opacity-0 blur-xl transition-opacity group-hover:opacity-70 group-focus-visible:opacity-70 ${look.fill}`}
                />
                <span className="glass relative flex size-full items-center justify-center overflow-hidden rounded-[2rem]">
                  <span
                    className={`absolute inset-0 translate-y-full transition-transform duration-500 group-hover:translate-y-0 group-focus-visible:translate-y-0 ${look.fill}`}
                  />
                  <look.Icon className="relative size-10 transition-colors group-hover:text-background group-focus-visible:text-background" />
                </span>
              </motion.span>
              <span className="mt-3 block font-semibold">{social.name}</span>
              <span className="block text-xs text-muted-foreground">
                {social.url ? "Follow" : "Coming soon"}
              </span>
            </>
          );
          return (
            <motion.li
              key={social.id}
              initial={{ opacity: 0, x: Math.cos(i * 1.26) * 220, y: Math.sin(i * 1.26) * 220, scale: 0 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 90, damping: 13, delay: 0.3 + i * 0.09 }}
            >
              <motion.div animate={{ y: [0, -9, 0] }} transition={{ duration: 3.6, repeat: Infinity, delay: i * 0.4 }}>
                {social.url ? (
                  <motion.a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover="hover"
                    whileFocus="hover"
                    whileTap="hover"
                    className="group block w-28 sm:w-32"
                  >
                    {tile}
                  </motion.a>
                ) : (
                  <motion.div whileHover="hover" whileTap="hover" className="group w-28 sm:w-32">
                    {tile}
                  </motion.div>
                )}
              </motion.div>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-14 text-muted-foreground">Prefer to write directly?</p>
      <TransitionLink
        to="/contact"
        className="shadow-glow mt-3 rounded-full bg-primary px-8 py-3.5 font-bold text-primary-foreground transition-transform hover:scale-105"
      >
        Send me a message
      </TransitionLink>
    </Page>
  );
}
