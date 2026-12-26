import { ClientOnly } from "@tanstack/react-router";
import { useInView, useReducedMotion } from "framer-motion";
import { Component, lazy, Suspense, useRef, type ReactNode } from "react";

import type { Viz } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

const HeroScene = lazy(() => import("./hero-scene"));
const ProjectScene = lazy(() => import("./project-scene"));

/** Decorative 3D: if WebGL is unavailable or a scene fails, show the glow instead. */
class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Glow() {
  return (
    <div className="absolute inset-0 m-auto size-1/2 animate-pulse rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--glow)_45%,transparent),transparent)]" />
  );
}

/** Mounts its scene only while on screen, which also frees WebGL contexts. */
function SceneFrame({
  className,
  children,
}: {
  className?: string;
  children: (still: boolean) => ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "120px" });
  const still = !!useReducedMotion();
  return (
    <div ref={ref} className={cn("relative", className)} aria-hidden>
      {inView ? (
        <ClientOnly fallback={<Glow />}>
          <SceneBoundary fallback={<Glow />}>
            <Suspense fallback={<Glow />}>{children(still)}</Suspense>
          </SceneBoundary>
        </ClientOnly>
      ) : (
        <Glow />
      )}
    </div>
  );
}

export function HeroVisual({ className }: { className?: string }) {
  return (
    <SceneFrame {...(className ? { className } : {})}>
      {(still) => <HeroScene still={still} />}
    </SceneFrame>
  );
}

export function ProjectVisual({
  viz,
  active,
  className,
}: {
  viz: Viz;
  active: boolean;
  className?: string;
}) {
  return (
    <SceneFrame {...(className ? { className } : {})}>
      {(still) => <ProjectScene viz={viz} active={active} still={still} />}
    </SceneFrame>
  );
}
