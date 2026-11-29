import { ComponentChildren } from "preact";
import { useEffect } from "preact/hooks";
import { useLocation } from "preact-iso";
import { ReadingProgress } from "@/components/nav/ReadingProgress";
import { cn } from "@/lib/utils";

export const ENGINE_CHAPTERS = [
  {
    href: "/engine/state-and-contracts",
    num: "01",
    label: "1. State & Storage",
    fullTitle: "State, Contracts & Storage Interfaces",
    shortLabel: "1. State",
    summary:
      "Replace ephemeral chat history with explicit storage interfaces for versioned goal contracts, durable landing provenance, local operational ledgers, and isolated workspaces, using Git and local files as a suggested zero-infrastructure adapter.",
  },
  {
    href: "/engine/verification-and-landing",
    num: "02",
    label: "2. Verification & Landing",
    fullTitle: "Independent Verification, Guardrails & Transactional Landing",
    shortLabel: "2. Verify",
    summary:
      "Give builders real tools inside confined workspaces, then separate building from judging with deterministic gates, fail-closed fresh-context review calibrated by a backtest corpus, compare-and-swap landing, and culprit-only rollback.",
  },
  {
    href: "/engine/liveness-and-recovery",
    num: "03",
    label: "3. Liveness & Self-Stewardship",
    fullTitle: "Never Getting Stuck: Watchdogs, Self-Stewardship & Liveness",
    shortLabel: "3. Liveness",
    summary:
      "Eliminate hangs and manual babysitting with process-group watchdogs, clean-exit backstops, classified retries, cross-task flake attribution, rolling budgets, and exhaustive finite-state scheduler liveness checks.",
  },
  {
    href: "/engine/ambition-and-steering",
    num: "04",
    label: "4. Ambition & Discovery",
    fullTitle: "Ambition, Discovery & Human Steering",
    shortLabel: "4. Ambition",
    summary:
      "Keep ambitions zoomed out on outcomes and goals zoomed in on verifiable steps, unify just-in-time decomposition with tiered admission, run disposable experiments and blind-judged ambition discovery, and keep human attention strictly bounded.",
  },
  {
    href: "/engine/multiplayer-coordination",
    num: "05",
    label: "5. Multiplayer & Multi-Repo",
    fullTitle: "Multiplayer, Multi-Repo & Distributed Coordination",
    shortLabel: "5. Multiplayer",
    summary:
      "Coordinate across teammates, machines, and sibling repositories using pluggable intake transports, atomic compare-and-swap leases with transient-failure resilience, portable read-only references, and consumer-driven integration gates.",
  },
  {
    href: "/engine/fleet-and-proof",
    num: "06",
    label: "6. Fleet Ops & Proof",
    fullTitle: "Fleet Operations, Observability & Proof",
    shortLabel: "6. Fleet & Proof",
    summary:
      "Operate multiple projects safely with non-blocking observability, read-only telemetry and development-story reporting, fail-closed fleet self-upgrade interlocks, and the adversarial proof suite that separates working engines from prototypes.",
  },
] as const;

const BUILD_GUIDE = { href: "/engine/build", label: "Build Guide" } as const;
const GUIDE_STEPS = [
  { href: "/engine", label: "Overview" },
  ...ENGINE_CHAPTERS,
  BUILD_GUIDE,
] as const;

function BuildGuideCallout({ active, className }: { active: boolean; className: string }) {
  return (
    <a
      href={BUILD_GUIDE.href}
      aria-current={active ? "page" : undefined}
      class={cn(
        "block rounded-md border border-blueprint-200 bg-blueprint-50 px-3 py-2 text-blueprint-700 hover:border-blueprint-500 hover:underline dark:border-blueprint-800 dark:bg-blueprint-900/40 dark:text-blueprint-400",
        active && "border-blueprint-500 dark:border-blueprint-400",
        className
      )}
    >
      <span class="block font-semibold">Ready to build your engine?</span>
      <span>Start here →</span>
    </a>
  );
}

interface EngineLayoutProps {
  title: string;
  isOverview?: boolean;
  children: ComponentChildren;
}

export function EngineLayout({
  title,
  isOverview = false,
  children,
}: EngineLayoutProps) {
  const { path: locationPath } = useLocation();
  const path = locationPath.replace(/\/$/, "");
  const stepIndex = GUIDE_STEPS.findIndex((step) => step.href === path);
  const previousStep = stepIndex > 0 ? GUIDE_STEPS[stepIndex - 1] : undefined;
  const nextStep = stepIndex >= 0 ? GUIDE_STEPS[stepIndex + 1] : undefined;

  useEffect(() => {
    document.title = isOverview
      ? "Build a Continuous Software Engine | ThisIsTheWay.to"
      : `${title} | Continuous Software Engine | ThisIsTheWay.to`;
  }, [title, isOverview]);

  return (
    <div class="ce-guide min-h-screen transition-colors">
      <ReadingProgress />
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="lg:grid lg:grid-cols-[minmax(0,1fr)_240px] lg:gap-12">
          <main class="min-w-0 py-12 lg:py-16">
            <nav
              aria-label="Site navigation"
              class="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm"
            >
              <a
                href="/"
                class="text-blueprint-500 hover:underline dark:text-blueprint-400"
              >
                ← ThisIsTheWay.to
              </a>
              <a
                href="/ai"
                class="text-slate-600 hover:text-blueprint-500 hover:underline dark:text-slate-400 dark:hover:text-blueprint-400"
              >
                Build with AI Agents
              </a>
            </nav>

            {!isOverview && (
              <header class="mb-6">
                <a
                  href="/engine"
                  class="text-sm font-semibold text-blueprint-600 hover:underline dark:text-blueprint-400"
                >
                  Build a Continuous Software Engine
                </a>
              </header>
            )}

            <nav
              aria-label="Continuous software engine chapters"
              class="mb-8 flex flex-wrap gap-x-4 gap-y-2 border-b border-slate-200 pb-4 text-sm dark:border-slate-700 lg:hidden"
            >
              <a
                href="/engine"
                aria-current={path === "/engine" ? "page" : undefined}
                class={cn(
                  "rounded px-1.5 py-0.5 transition-colors",
                  path === "/engine"
                    ? "bg-blueprint-50 font-semibold text-blueprint-600 dark:bg-blueprint-900/40 dark:text-blueprint-400"
                    : "text-slate-600 hover:text-blueprint-500 dark:text-slate-400 dark:hover:text-blueprint-400"
                )}
              >
                Overview
              </a>
              {ENGINE_CHAPTERS.map(({ href, shortLabel }) => (
                <a
                  key={href}
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                  class={cn(
                    "rounded px-1.5 py-0.5 transition-colors",
                    path === href
                      ? "bg-blueprint-50 font-semibold text-blueprint-600 dark:bg-blueprint-900/40 dark:text-blueprint-400"
                      : "text-slate-600 hover:text-blueprint-500 dark:text-slate-400 dark:hover:text-blueprint-400"
                  )}
                >
                  {shortLabel}
                </a>
              ))}
              <BuildGuideCallout active={path === BUILD_GUIDE.href} className="mt-1 basis-full" />
            </nav>

            <article class="prose-container ce-article">{children}</article>

            {(previousStep || nextStep) && (
              <nav
                aria-label="Continue guide"
                class="mt-12 flex flex-wrap justify-between gap-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-700"
              >
                {previousStep ? (
                  <a
                    href={previousStep.href}
                    class="font-semibold text-blueprint-600 hover:underline dark:text-blueprint-400"
                  >
                    ← Previous: {previousStep.label}
                  </a>
                ) : (
                  <span />
                )}
                {nextStep && (
                  <a
                    href={nextStep.href}
                    class="font-semibold text-blueprint-600 hover:underline dark:text-blueprint-400"
                  >
                    Next: {nextStep.label} →
                  </a>
                )}
              </nav>
            )}

            <footer class="mt-16 border-t border-slate-200 py-8 dark:border-slate-800">
              <div class="flex flex-col items-center justify-between gap-4 text-sm text-slate-500 dark:text-slate-400 sm:flex-row">
                <div class="flex items-center gap-4">
                  <a
                    href="/engine"
                    class="font-medium transition-colors hover:text-blueprint-500 dark:hover:text-blueprint-400"
                  >
                    Guide overview
                  </a>
                  <span aria-hidden="true" class="text-slate-300 dark:text-slate-600">·</span>
                  <a
                    href="/"
                    class="transition-colors hover:text-blueprint-500 dark:hover:text-blueprint-400"
                  >
                    ThisIsTheWay.to
                  </a>
                </div>

                <div class="flex items-center gap-4">
                  <a
                    href="/engine/llms.txt"
                    onClick={(event) => event.stopPropagation()}
                    class="transition-colors hover:text-blueprint-500 dark:hover:text-blueprint-400"
                  >
                    llms.txt
                  </a>
                  <a
                    href="/engine/llms-full.txt"
                    onClick={(event) => event.stopPropagation()}
                    class="transition-colors hover:text-blueprint-500 dark:hover:text-blueprint-400"
                  >
                    llms-full.txt
                  </a>
                  <a
                    href="https://github.com/jonmagic/thisistheway.to"
                    class="flex items-center gap-1.5 transition-colors hover:text-blueprint-500 dark:hover:text-blueprint-400"
                  >
                    <svg
                      class="h-4 w-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fill-rule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clip-rule="evenodd"
                      />
                    </svg>
                    <span>Source</span>
                  </a>
                </div>
              </div>
            </footer>
          </main>

          <aside class="hidden lg:block">
            <nav
              aria-label="Continuous software engine chapters"
              class="sticky top-4 py-16 text-sm"
            >
              <p class="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                The Guide
              </p>
              <a
                href="/engine"
                aria-current={path === "/engine" ? "page" : undefined}
                class={cn(
                  "mb-3 block rounded px-2 py-1 transition-colors",
                  path === "/engine"
                    ? "bg-blueprint-50 font-semibold text-blueprint-600 dark:bg-blueprint-900/40 dark:text-blueprint-400"
                    : "text-slate-600 hover:text-blueprint-500 dark:text-slate-400 dark:hover:text-blueprint-400"
                )}
              >
                Overview &amp; Ethos
              </a>
              <ol class="space-y-1.5">
                {ENGINE_CHAPTERS.map(({ href, label }) => (
                  <li key={href}>
                    <a
                      href={href}
                      aria-current={path === href ? "page" : undefined}
                      class={cn(
                        "block rounded px-2 py-1 transition-colors",
                        path === href
                          ? "bg-blueprint-50 font-semibold text-blueprint-600 dark:bg-blueprint-900/40 dark:text-blueprint-400"
                          : "text-slate-600 hover:text-blueprint-500 dark:text-slate-400 dark:hover:text-blueprint-400"
                      )}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
              <BuildGuideCallout active={path === BUILD_GUIDE.href} className="mt-3" />
            </nav>
          </aside>
        </div>
      </div>
    </div>
  );
}
