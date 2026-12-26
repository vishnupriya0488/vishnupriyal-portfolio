import { motion } from "framer-motion";
import { Fragment, type ReactNode } from "react";

import { cn } from "@/lib/utils";

export const riseContainer = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

export const riseItem = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

/** Page heading with a per-word entrance. */
export function PageTitle({
  eyebrow,
  title,
  lead,
  className,
}: {
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={cn("mb-10 max-w-3xl", className)}
      variants={riseContainer}
      initial="hidden"
      animate="shown"
    >
      <motion.p variants={riseItem} className="mb-3 text-sm font-semibold text-glow">
        {eyebrow}
      </motion.p>
      <h1 className="text-4xl font-extrabold leading-[1.05] sm:text-6xl">
        {title.split(" ").map((word, i) => (
          <Fragment key={`${word}-${i}`}>
            <motion.span variants={riseItem} className="inline-block">
              {word}
            </motion.span>{" "}
          </Fragment>
        ))}
      </h1>
      {lead && (
        <motion.p variants={riseItem} className="mt-4 text-base text-muted-foreground sm:text-lg">
          {lead}
        </motion.p>
      )}
    </motion.div>
  );
}
