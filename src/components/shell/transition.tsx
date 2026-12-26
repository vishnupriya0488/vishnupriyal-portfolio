import { useRouter, useRouterState, Link } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from "react";

import { pageFor, type PageMeta, type PagePath, type TransitionStyle } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

import { Curtain } from "./curtain";

export type NavTarget = { to: PagePath } | { to: "/articles/$slug"; params: { slug: string } };

type TransitionState = {
  go: (target: NavTarget) => void;
  /** The path being left while a curtain is closing over it. */
  leavingFrom: string | null;
  /** False on the very first load, so server-rendered pages are visible at once. */
  hasNavigated: () => boolean;
};

const TransitionContext = createContext<TransitionState | null>(null);

export function useTransitionNav(): TransitionState {
  const value = useContext(TransitionContext);
  if (!value) throw new Error("useTransitionNav must be used inside TransitionProvider");
  return value;
}

const COVER_MS = 620;
const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function TransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const reduced = useReducedMotion();
  const [curtain, setCurtain] = useState<{ meta: PageMeta; from: string } | null>(null);
  const busy = useRef(false);
  const navigated = useRef(false);
  const firstPath = useRef(pathname);
  if (pathname !== firstPath.current) navigated.current = true;

  const go = useCallback(
    async (target: NavTarget) => {
      const path = target.to === "/articles/$slug" ? `/articles/${target.params.slug}` : target.to;
      if (busy.current || path === pathname) return;
      const navigate = () =>
        target.to === "/articles/$slug"
          ? router.navigate({ to: target.to, params: target.params })
          : router.navigate({ to: target.to });
      navigated.current = true;
      if (reduced) {
        await navigate();
        return;
      }
      busy.current = true;
      setCurtain({ meta: pageFor(path), from: pathname });
      try {
        const preload =
          target.to === "/articles/$slug"
            ? router.preloadRoute({ to: target.to, params: target.params })
            : router.preloadRoute({ to: target.to });
        await Promise.all([wait(COVER_MS), preload.catch(() => undefined)]);
        await navigate();
        await wait(90);
      } finally {
        setCurtain(null);
        busy.current = false;
      }
    },
    [pathname, reduced, router],
  );

  const hasNavigated = useCallback(() => navigated.current, []);
  const value = useMemo<TransitionState>(
    () => ({ go: (t) => void go(t), leavingFrom: curtain?.from ?? null, hasNavigated }),
    [go, curtain, hasNavigated],
  );

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <AnimatePresence>{curtain && <Curtain key="curtain" meta={curtain.meta} />}</AnimatePresence>
    </TransitionContext.Provider>
  );
}

type TransitionLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: PagePath;
};

/** A real link (crawlable, open-in-new-tab) that plays the destination's transition. */
export function TransitionLink({ to, onClick, children, className, ...rest }: TransitionLinkProps) {
  const { go } = useTransitionNav();
  return (
    <Link
      {...(rest as Record<string, unknown>)}
      to={to}
      className={cn(className)}
      onClick={(event) => {
        onClick?.(event);
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        go({ to });
      }}
    >
      {children}
    </Link>
  );
}

/** Where each page starts from as it arrives. */
const entrances: Record<TransitionStyle, TargetAndTransition> = {
  iris: { opacity: 0, scale: 1.12 },
  slash: { opacity: 0, x: 90, skewX: -5 },
  blinds: { opacity: 0, rotateX: -22, y: -30 },
  mosaic: { opacity: 0, scale: 0.86 },
  equalizer: { opacity: 0, y: 120 },
  ripple: { opacity: 0, scale: 0.92, y: 60 },
  pageturn: { opacity: 0, rotateY: 24, x: 80 },
  scan: { opacity: 0, y: -50 },
  burst: { opacity: 0, scale: 0.75, rotate: -4 },
};

const rest: TargetAndTransition = {
  opacity: 1,
  x: 0,
  y: 0,
  scale: 1,
  rotate: 0,
  rotateX: 0,
  rotateY: 0,
  skewX: 0,
};

export function Page({
  path,
  children,
  className,
}: {
  path: string;
  children: ReactNode;
  className?: string;
}) {
  const { leavingFrom, hasNavigated } = useTransitionNav();
  const style = pageFor(path).style;
  const leaving = leavingFrom === path;
  return (
    <motion.main
      id="page"
      className={cn(
        "relative z-10 mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-5 pb-32 pt-24 sm:px-10 lg:px-16",
        className,
      )}
      style={{ transformPerspective: 1400 }}
      initial={hasNavigated() ? entrances[style] : false}
      animate={leaving ? { opacity: 0.2, scale: 0.94, y: -24 } : rest}
      transition={{ duration: leaving ? 0.55 : 0.85, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.main>
  );
}
