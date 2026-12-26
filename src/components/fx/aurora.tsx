import { motion } from "framer-motion";

/** Three soft light fields that glide to a new arrangement on every page. */
const layouts: [string, string][][] = [
  [["-10vw", "-15vh"], ["55vw", "10vh"], ["20vw", "60vh"]],
  [["60vw", "-20vh"], ["-20vw", "40vh"], ["45vw", "55vh"]],
  [["20vw", "-25vh"], ["65vw", "55vh"], ["-15vw", "50vh"]],
];

const blobs = [
  { color: "var(--rose)", size: "62vmax", animation: "drift-a 16s ease-in-out infinite", strength: 30 },
  { color: "var(--aqua)", size: "52vmax", animation: "drift-b 21s ease-in-out infinite", strength: 20 },
  { color: "var(--glow)", size: "46vmax", animation: "drift-a 25s ease-in-out infinite reverse", strength: 24 },
];

export function Aurora({ page }: { page: number }) {
  const layout = layouts[Math.max(page, 0) % layouts.length] ?? [];
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          className="absolute left-0 top-0"
          initial={false}
          animate={{ x: layout[i]?.[0] ?? "0vw", y: layout[i]?.[1] ?? "0vh" }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            className="aurora-blob"
            style={{
              width: blob.size,
              height: blob.size,
              marginLeft: `calc(${blob.size} / -4)`,
              marginTop: `calc(${blob.size} / -4)`,
              background: `radial-gradient(closest-side, color-mix(in oklab, ${blob.color} ${blob.strength}%, transparent), transparent)`,
              animation: blob.animation,
            }}
          />
        </motion.div>
      ))}
      <div className="dot-grid absolute inset-0 opacity-60" />
    </div>
  );
}
