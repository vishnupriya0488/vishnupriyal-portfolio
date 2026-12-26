import * as Dialog from "@radix-ui/react-dialog";
import { useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";

import { Aurora } from "@/components/fx/aurora";
import { ParticlesField } from "@/components/fx/particles-field";
import { pageFor, pageIndex, pages, profile } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { TransitionLink, useTransitionNav } from "./transition";
import { useFullpageGestures } from "./use-fullpage-gestures";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="11" className="fill-card" />
      <rect x="8" y="22" width="6" height="10" rx="2" className="fill-rose" />
      <rect x="17" y="15" width="6" height="17" rx="2" className="fill-amber-glow" />
      <rect x="26" y="8" width="6" height="24" rx="2" className="fill-aqua" />
    </svg>
  );
}

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const known = pageIndex(pathname);
  const index = Math.max(known, 0);
  const meta = pageFor(pathname);
  const isSubPage = pathname.startsWith("/articles/");
  const { go } = useTransitionNav();
  const [menuOpen, setMenuOpen] = useState(false);

  const canMove = (direction: 1 | -1) => !!pages[index + direction];
  const move = (direction: 1 | -1) => {
    const target = pages[index + direction];
    if (target) go({ to: target.path });
  };
  const pull = useFullpageGestures(move, canMove, known >= 0 && !isSubPage && !menuOpen);
  const pullTarget = pull ? pages[index + pull.direction] : undefined;
  const prev = pages[index - 1];
  const next = pages[index + 1];

  return (
    <div data-accent={meta.accent} className="relative min-h-[100svh] overflow-x-clip">
      <a
        href="#page"
        className="sr-only z-[60] rounded-md bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>
      <Aurora page={index} />
      <ParticlesField mood={meta.style} />

      <header className="fixed inset-x-0 top-0 z-30 flex items-center justify-between gap-3 bg-linear-to-b from-background via-background/80 to-transparent px-4 pb-5 pt-4 sm:px-8">
        <TransitionLink to="/" className="flex min-w-0 items-center gap-2.5">
          <LogoMark className="size-9 shrink-0" />
          <span className="truncate font-display text-base font-bold">{profile.fullName}</span>
        </TransitionLink>
        <div className="flex shrink-0 items-center gap-2">
          <TransitionLink
            to="/hire"
            className="glass hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-colors hover:border-glow hover:text-glow sm:block"
          >
            Hire me
          </TransitionLink>
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger className="glass flex size-11 items-center justify-center rounded-full transition-colors hover:border-glow">
              <Menu className="size-5" />
              <span className="sr-only">Open menu</span>
            </Dialog.Trigger>
            <AnimatePresence>
              {menuOpen && (
                <Dialog.Portal forceMount>
                  <Dialog.Content asChild forceMount aria-describedby={undefined}>
                    <motion.div
                      data-accent={meta.accent}
                      className="fixed inset-0 z-40 overflow-y-auto bg-background/97 px-6 py-5 backdrop-blur-xl sm:px-12"
                      initial={{ clipPath: "circle(0% at 94% 5%)" }}
                      animate={{ clipPath: "circle(150% at 94% 5%)" }}
                      exit={{ clipPath: "circle(0% at 94% 5%)" }}
                      transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                    >
                      <div className="flex items-center justify-between">
                        <Dialog.Title className="font-mono text-sm text-muted-foreground">
                          Menu
                        </Dialog.Title>
                        <Dialog.Close className="glass flex size-11 items-center justify-center rounded-full hover:border-glow">
                          <X className="size-5" />
                          <span className="sr-only">Close menu</span>
                        </Dialog.Close>
                      </div>
                      <nav className="mx-auto mt-8 grid max-w-4xl gap-x-12 sm:grid-cols-2">
                        {pages.map((page, i) => (
                          <motion.div
                            key={page.path}
                            initial={{ opacity: 0, x: -40 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.18 + i * 0.045, duration: 0.45 }}
                            className="border-b"
                          >
                            <TransitionLink
                              to={page.path}
                              onClick={() => setMenuOpen(false)}
                              data-accent={page.accent}
                              aria-current={page.path === meta.path ? "page" : undefined}
                              className={cn(
                                "group flex items-baseline gap-4 py-3.5 font-display text-2xl font-bold transition-colors hover:text-glow sm:text-4xl",
                                page.path === meta.path && "text-glow",
                              )}
                            >
                              <span className="font-mono text-xs text-muted-foreground">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span className="transition-transform duration-300 group-hover:translate-x-2">
                                {page.label}
                              </span>
                            </TransitionLink>
                          </motion.div>
                        ))}
                      </nav>
                    </motion.div>
                  </Dialog.Content>
                </Dialog.Portal>
              )}
            </AnimatePresence>
          </Dialog.Root>
        </div>
      </header>

      <nav
        aria-label="Pages"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-1 lg:flex"
      >
        {pages.map((page) => {
          const active = page.path === meta.path;
          return (
            <TransitionLink
              key={page.path}
              to={page.path}
              aria-label={page.label}
              aria-current={active ? "page" : undefined}
              className="group flex h-6 items-center gap-3"
            >
              <span className="pointer-events-none translate-x-2 text-xs font-semibold opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
                {page.label}
              </span>
              <span
                className={cn(
                  "w-2 rounded-full transition-all duration-500",
                  active ? "shadow-glow h-6 bg-glow" : "h-2 bg-foreground/30 group-hover:bg-glow",
                )}
              />
            </TransitionLink>
          );
        })}
      </nav>

      {children}

      <AnimatePresence>
        {pull && pullTarget && (
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass pointer-events-none fixed inset-x-0 bottom-24 z-30 mx-auto w-56 overflow-hidden rounded-full px-5 py-2 text-center text-xs font-semibold"
          >
            <span
              className="absolute inset-y-0 left-0 bg-glow/30"
              style={{ width: `${pull.amount * 100}%` }}
            />
            <span className="relative">
              {pull.direction === 1 ? "Next" : "Back to"}: {pullTarget.label}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed inset-x-0 bottom-0 z-30 flex justify-center bg-linear-to-t from-background via-background/70 to-transparent px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-6">
        <div className="glass flex w-full max-w-sm items-center gap-2 rounded-full p-1.5">
          <button
            type="button"
            disabled={!prev}
            onClick={() => move(-1)}
            aria-label={prev ? `Previous page: ${prev.label}` : "Previous page"}
            className="flex size-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-secondary disabled:opacity-30"
          >
            <ChevronLeft className="size-5" />
          </button>
          <div className="min-w-0 flex-1 text-center">
            <p className="truncate text-sm font-semibold" aria-live="polite">
              {meta.label}
            </p>
            <div className="mx-auto mt-1 h-0.5 w-24 overflow-hidden rounded-full bg-foreground/15">
              <motion.div
                className="h-full bg-glow"
                initial={false}
                animate={{ width: `${((index + 1) / pages.length) * 100}%` }}
                transition={{ duration: 0.6 }}
              />
            </div>
          </div>
          <button
            type="button"
            disabled={!next}
            onClick={() => move(1)}
            aria-label={next ? `Next page: ${next.label}` : "Next page"}
            className="flex size-10 shrink-0 items-center justify-center rounded-full bg-glow text-primary-foreground transition-transform hover:scale-105 disabled:opacity-30"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
