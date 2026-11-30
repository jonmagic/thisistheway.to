export interface PageMeta {
  title: string;
  ogTitle: string;
  description: string;
  image: string;
  imageAlt: string;
  type: "website" | "article";
  canonicalPath: string;
}

export const SITE_ORIGIN = "https://thisistheway.to";

const DEFAULT_META: PageMeta = {
  title: "ThisIsTheWay.to",
  ogTitle: "ThisIsTheWay.to",
  description:
    "Opinionated architectural guides to building with AI agents and continuous software engines.",
  image: "/og/home.png",
  imageAlt:
    "ThisIsTheWay.to — Practical guides to building with AI agents and continuous software engines",
  type: "website",
  canonicalPath: "/",
};

const ROUTE_META: Record<string, PageMeta> = {
  "/": DEFAULT_META,
  "/ai": {
    title: "Build with AI Agents | ThisIsTheWay.to",
    ogTitle: "Build with AI Agents",
    description:
      "Turning agent misses into systemic improvements—observability, instructions, tooling, guardrails, and verification gates.",
    image: "/og/ai.png",
    imageAlt: "Build with AI Agents — Turning agent misses into systemic improvements",
    type: "article",
    canonicalPath: "/ai",
  },
  "/ai/primitives": {
    title: "The Five Levers | Build with AI Agents | ThisIsTheWay.to",
    ogTitle: "The Five Levers — Build with AI Agents",
    description:
      "Observability, instructions, tooling, guardrails, and verification: the five levers you can change after an agent miss.",
    image: "/og/ai.png",
    imageAlt: "The Five Levers — Build with AI Agents",
    type: "article",
    canonicalPath: "/ai/primitives",
  },
  "/ai/miss-taxonomy": {
    title: "How Agents Fail | Build with AI Agents | ThisIsTheWay.to",
    ogTitle: "How Agents Fail — Build with AI Agents",
    description:
      "A practical taxonomy of why coding agents miss and which systemic fix addresses each root cause.",
    image: "/og/ai.png",
    imageAlt: "How Agents Fail — Build with AI Agents",
    type: "article",
    canonicalPath: "/ai/miss-taxonomy",
  },
  "/ai/graduation": {
    title: "Tightening the Loop | Build with AI Agents | ThisIsTheWay.to",
    ogTitle: "Tightening the Loop — Build with AI Agents",
    description:
      "When lightweight guidance should graduate into automated repo gates and verification checks.",
    image: "/og/ai.png",
    imageAlt: "Tightening the Loop — Build with AI Agents",
    type: "article",
    canonicalPath: "/ai/graduation",
  },
  "/engine": {
    title: "Build a Continuous Software Engine | ThisIsTheWay.to",
    ogTitle: "How to Build Your Own Continuous Software Engine",
    description:
      "Wrap fresh coding agent sessions inside a boring deterministic core with explicit interfaces and adapters for state, verification, self-stewardship, ambition discovery, multiplayer sync, and adversarial proof.",
    image: "/og/engine.png",
    imageAlt:
      "How to Build Your Own Continuous Software Engine — 01 Contract, 02 Isolate, 03 Verify, 04 Land",
    type: "article",
    canonicalPath: "/engine",
  },
  "/engine/build": {
    title: "Build and Test Your Engine | ThisIsTheWay.to",
    ogTitle: "Build and Test Your Continuous Software Engine",
    description:
      "Start with a local Git fixture, verify each build milestone, and know when the engine is ready for handoff.",
    image: "/og/engine.png",
    imageAlt: "How to Build Your Own Continuous Software Engine",
    type: "article",
    canonicalPath: "/engine/build",
  },
  "/engine/state-and-contracts": {
    title: "1. State, Contracts & Storage Interfaces | ThisIsTheWay.to",
    ogTitle: "1. State, Contracts & Storage Interfaces",
    description:
      "Separate durable intent, landing provenance, reconstructible ledgers, and isolated workspaces behind explicit interfaces, with Git and local files as a suggested zero-infrastructure adapter.",
    image: "/og/engine-state.png",
    imageAlt: "Chapter 01: State, Contracts & Storage Interfaces",
    type: "article",
    canonicalPath: "/engine/state-and-contracts",
  },
  "/engine/verification-and-landing": {
    title: "2. Independent Verification, Guardrails & Transactional Landing | ThisIsTheWay.to",
    ogTitle: "2. Independent Verification, Guardrails & Transactional Landing",
    description:
      "Separate building from judging with deterministic gates, doc and portability ratchets, fail-closed backtested review, path-scoped landing modes, post-land hooks, and culprit-only rollback.",
    image: "/og/engine-verify.png",
    imageAlt: "Chapter 02: Independent Verification, Guardrails & Transactional Landing",
    type: "article",
    canonicalPath: "/engine/verification-and-landing",
  },
  "/engine/liveness-and-recovery": {
    title: "3. Never Getting Stuck: Watchdogs, Self-Stewardship & Liveness | ThisIsTheWay.to",
    ogTitle: "3. Never Getting Stuck: Watchdogs, Self-Stewardship & Liveness",
    description:
      "Eliminate hangs and babysitting with process-group watchdogs, clean-exit backstops, cross-task flake attribution, bounded pre-escalation triage, rolling budgets, and finite-state liveness proofs.",
    image: "/og/engine-liveness.png",
    imageAlt: "Chapter 03: Never Getting Stuck: Watchdogs, Self-Stewardship & Liveness",
    type: "article",
    canonicalPath: "/engine/liveness-and-recovery",
  },
  "/engine/ambition-and-steering": {
    title: "4. Ambition, Discovery & Human Steering | ThisIsTheWay.to",
    ogTitle: "4. Ambition, Discovery & Human Steering",
    description:
      "Keep ambitions zoomed out on outcomes, decompose just-in-time through tiered admission, run disposable experiments and blind-judged ambition discovery, and keep human triage strictly bounded.",
    image: "/og/engine-ambition.png",
    imageAlt: "Chapter 04: Ambition, Discovery & Human Steering",
    type: "article",
    canonicalPath: "/engine/ambition-and-steering",
  },
  "/engine/multiplayer-coordination": {
    title: "5. Multiplayer, Multi-Repo & Distributed Coordination | ThisIsTheWay.to",
    ogTitle: "5. Multiplayer, Multi-Repo & Distributed Coordination",
    description:
      "Coordinate teammates, machines, and sibling repositories using pluggable intake transports, atomic compare-and-swap leases with transient-failure resilience, and portable sibling references.",
    image: "/og/engine-multiplayer.png",
    imageAlt: "Chapter 05: Multiplayer, Multi-Repo & Distributed Coordination",
    type: "article",
    canonicalPath: "/engine/multiplayer-coordination",
  },
  "/engine/fleet-and-proof": {
    title: "6. Fleet Operations, Observability & Proof | ThisIsTheWay.to",
    ogTitle: "6. Fleet Operations, Observability & Proof",
    description:
      "Operate multiple projects safely with non-blocking observability, read-only telemetry, fail-closed self-upgrade interlocks, and the adversarial proof suite required to trust an autonomous engine.",
    image: "/og/engine-fleet.png",
    imageAlt: "Chapter 06: Fleet Operations, Observability & Proof",
    type: "article",
    canonicalPath: "/engine/fleet-and-proof",
  },
};

const LEGACY_REDIRECT_PREFIX = /^\/(?:eng-loops|eng-loop|factory)(?:\/|$)/;

export function getPageMeta(rawUrl?: string): PageMeta {
  const normalized = (rawUrl ?? "/").replace(/\/+$/, "") || "/";
  if (LEGACY_REDIRECT_PREFIX.test(normalized)) {
    return ROUTE_META["/engine"]!;
  }
  return ROUTE_META[normalized] ?? DEFAULT_META;
}
