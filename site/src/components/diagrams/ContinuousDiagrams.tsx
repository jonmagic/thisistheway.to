import { ComponentChildren } from "preact";

interface DiagramFrameProps {
  caption: string;
  children: ComponentChildren;
}

function DiagramFrame({ caption, children }: DiagramFrameProps) {
  return (
    <figure class="ce-diagram-figure">
      {children}
      <figcaption class="ce-diagram-caption">{caption}</figcaption>
    </figure>
  );
}

/**
 * Shared SVG arrow marker definitions using CSS variables so diagrams adapt to light and dark mode.
 */
function ArrowDefs({ idPrefix }: { idPrefix: string }) {
  return (
    <defs>
      <marker
        id={`${idPrefix}-arrow`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--ce-muted)" />
      </marker>
      <marker
        id={`${idPrefix}-arrow-accent`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--ce-accent)" />
      </marker>
      <marker
        id={`${idPrefix}-arrow-success`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--ce-success)" />
      </marker>
      <marker
        id={`${idPrefix}-arrow-warn`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--ce-warn)" />
      </marker>
      <marker
        id={`${idPrefix}-arrow-danger`}
        viewBox="0 0 10 10"
        refX="8.5"
        refY="5"
        markerWidth="6.5"
        markerHeight="6.5"
        orient="auto-start-reverse"
      >
        <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--ce-danger)" />
      </marker>
    </defs>
  );
}

/**
 * Overview Diagram: High-level architecture of a continuous engineering system.
 */
export function OverviewArchitectureDiagram() {
  return (
    <DiagramFrame caption="A deterministic orchestrator owns the loop while keeping storage, workspaces, model execution, intake, event streaming, and fleet upgrades behind explicit interfaces. Git, local files, and SQLite make a clean zero-infrastructure default adapter, and any backend that implements each interface can replace them.">
      <svg
        role="img"
        aria-label="Architecture diagram of a continuous software engine showing a deterministic orchestrator coordinating contracts, isolated workspaces, independent verification, transactional landing, self-stewardship, ambition discovery, and explicit pluggable interfaces."
        viewBox="0 0 760 404"
        font-family="var(--font-sans)"
      >
        <ArrowDefs idPrefix="ov" />

        {/* Outer Orchestrator Boundary */}
        <rect
          x="16"
          y="16"
          width="728"
          height="252"
          rx="14"
          fill="var(--ce-panel)"
          stroke="var(--ce-accent-border)"
          stroke-width="1.5"
          stroke-dasharray="6 4"
        />
        <text
          x="34"
          y="40"
          font-size="11"
          font-weight="700"
          letter-spacing="0.08em"
          fill="var(--ce-accent)"
          font-family="var(--font-mono)"
        >
          DETERMINISTIC ORCHESTRATOR (STATE MACHINE, BUDGETS, WATCHDOGS &amp; LANDING)
        </text>

        {/* Step 1: Plan & Contract */}
        <rect
          x="36"
          y="64"
          width="148"
          height="92"
          rx="10"
          fill="var(--ce-page)"
          stroke="var(--ce-border-strong)"
          stroke-width="1.5"
        />
        <text x="50" y="88" font-size="10" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">
          01 / CONTRACT
        </text>
        <text x="50" y="109" font-size="13" font-weight="700" fill="var(--ce-ink)">
          Pick Ready Goal
        </text>
        <text x="50" y="128" font-size="11" fill="var(--ce-body)">
          Hash contract, claim
        </text>
        <text x="50" y="143" font-size="11" fill="var(--ce-body)">
          lease &amp; fencing token
        </text>

        {/* Arrow 1 -> 2 */}
        <line
          x1="184"
          y1="110"
          x2="216"
          y2="110"
          stroke="var(--ce-accent)"
          stroke-width="2"
          marker-end="url(#ov-arrow-accent)"
        />

        {/* Step 2: Isolated Build */}
        <rect
          x="218"
          y="64"
          width="154"
          height="92"
          rx="10"
          fill="var(--ce-accent-soft)"
          stroke="var(--ce-accent)"
          stroke-width="1.5"
        />
        <text x="232" y="88" font-size="10" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">
          02 / ISOLATE
        </text>
        <text x="232" y="109" font-size="13" font-weight="700" fill="var(--ce-ink)">
          Build in Sandbox
        </text>
        <text x="232" y="128" font-size="11" fill="var(--ce-body)">
          Routed agent session
        </text>
        <text x="232" y="143" font-size="11" fill="var(--ce-body)">
          under watchdog group
        </text>

        {/* Arrow 2 -> 3 */}
        <line
          x1="372"
          y1="110"
          x2="404"
          y2="110"
          stroke="var(--ce-accent)"
          stroke-width="2"
          marker-end="url(#ov-arrow-accent)"
        />

        {/* Step 3: Verify & Review */}
        <rect
          x="406"
          y="64"
          width="158"
          height="92"
          rx="10"
          fill="var(--ce-page)"
          stroke="var(--ce-border-strong)"
          stroke-width="1.5"
        />
        <text x="420" y="88" font-size="10" font-weight="700" fill="var(--ce-purple)" font-family="var(--font-mono)">
          03 / VERIFY
        </text>
        <text x="420" y="109" font-size="13" font-weight="700" fill="var(--ce-ink)">
          Gates + Fresh Review
        </text>
        <text x="420" y="128" font-size="11" fill="var(--ce-body)">
          Tests, ratchets &amp; fail-
        </text>
        <text x="420" y="143" font-size="11" fill="var(--ce-body)">
          closed blind reviewer
        </text>

        {/* Arrow 3 -> 4 */}
        <line
          x1="564"
          y1="110"
          x2="594"
          y2="110"
          stroke="var(--ce-success)"
          stroke-width="2"
          marker-end="url(#ov-arrow-success)"
        />

        {/* Step 4: Transactional Land */}
        <rect
          x="596"
          y="64"
          width="128"
          height="92"
          rx="10"
          fill="var(--ce-success-soft)"
          stroke="var(--ce-success-border)"
          stroke-width="1.5"
        />
        <text x="610" y="88" font-size="10" font-weight="700" fill="var(--ce-success)" font-family="var(--font-mono)">
          04 / LAND
        </text>
        <text x="610" y="109" font-size="13" font-weight="700" fill="var(--ce-ink)">
          Rebase &amp; Land
        </text>
        <text x="610" y="128" font-size="11" fill="var(--ce-body)">
          Policy + health check
        </text>
        <text x="610" y="143" font-size="11" fill="var(--ce-body)">
          post-land or rollback
        </text>

        {/* Feedback / Retry & Steering Bar inside Orchestrator */}
        <rect
          x="36"
          y="186"
          width="326"
          height="62"
          rx="8"
          fill="var(--ce-warn-soft)"
          stroke="var(--ce-warn-border)"
          stroke-width="1.2"
        />
        <text x="50" y="208" font-size="11" font-weight="700" fill="var(--ce-warn)" font-family="var(--font-mono)">
          SELF-STEWARDSHIP &amp; LIVENESS
        </text>
        <text x="50" y="227" font-size="10.5" fill="var(--ce-body)">
          Flake repair • Bounded triage • Rolling budgets
        </text>

        <rect
          x="384"
          y="186"
          width="340"
          height="62"
          rx="8"
          fill="var(--ce-purple-soft)"
          stroke="var(--ce-purple-border)"
          stroke-width="1.2"
        />
        <text x="398" y="208" font-size="11" font-weight="700" fill="var(--ce-purple)" font-family="var(--font-mono)">
          AMBITION, DISCOVERY &amp; BOUNDED STEERING
        </text>
        <text x="398" y="227" font-size="10.5" fill="var(--ce-body)">
          JIT steps • Disposable spikes • Capped Needs You
        </text>

        {/* Arrows from Verify/Land back to Recovery & Steering */}
        <path
          d="M 485 156 L 485 170 L 200 170 L 200 184"
          fill="none"
          stroke="var(--ce-warn)"
          stroke-width="1.5"
          marker-end="url(#ov-arrow-warn)"
        />
        <path
          d="M 660 156 L 660 184"
          fill="none"
          stroke="var(--ce-muted)"
          stroke-width="1.5"
          marker-end="url(#ov-arrow)"
        />

        {/* Explicit Plug-In Interfaces Layer */}
        <rect
          x="16"
          y="296"
          width="354"
          height="92"
          rx="10"
          fill="var(--ce-page)"
          stroke="var(--ce-border-strong)"
          stroke-width="1.5"
        />
        <text x="34" y="320" font-size="10.5" font-weight="700" fill="var(--ce-ink)" font-family="var(--font-mono)">
          DURABLE INTENT &amp; SYNC INTERFACES
        </text>
        <text x="34" y="341" font-size="11" fill="var(--ce-body)">
          Goals, ambitions, landing provenance &amp; CAS leases
        </text>
        <text x="34" y="361" font-size="10.5" fill="var(--ce-muted)">
          Default adapter: Git + Markdown (or DB / Redis)
        </text>

        <rect
          x="390"
          y="296"
          width="354"
          height="92"
          rx="10"
          fill="var(--ce-page)"
          stroke="var(--ce-border-strong)"
          stroke-width="1.5"
        />
        <text x="408" y="320" font-size="10.5" font-weight="700" fill="var(--ce-ink)" font-family="var(--font-mono)">
          LEDGER, EVIDENCE &amp; EVENT INTERFACES
        </text>
        <text x="408" y="341" font-size="11" fill="var(--ce-body)">
          Fenced leases, raw run logs, telemetry &amp; event stream
        </text>
        <text x="408" y="361" font-size="10.5" fill="var(--ce-muted)">
          Default adapter: SQLite + Disk + SSE (or S3 / Broker)
        </text>

        {/* Bidirectional vertical arrows to Durable Layer */}
        <line
          x1="193"
          y1="268"
          x2="193"
          y2="294"
          stroke="var(--ce-muted)"
          stroke-width="1.5"
          marker-start="url(#ov-arrow)"
          marker-end="url(#ov-arrow)"
        />
        <line
          x1="567"
          y1="268"
          x2="567"
          y2="294"
          stroke="var(--ce-muted)"
          stroke-width="1.5"
          marker-start="url(#ov-arrow)"
          marker-end="url(#ov-arrow)"
        />
      </svg>
    </DiagramFrame>
  );
}

/**
 * Chapter 1 Diagram: Durable state interfaces vs. ephemeral context windows.
 */
export function StatePlanesDiagram() {
  return (
    <DiagramFrame caption="Three distinct interfaces keep the engine recoverable across crashes and wipes: a durable intent and provenance store holds truth, a reconstructible local ledger arbitrates active leases with monotonic fencing tokens, and every attempt runs in an isolated workspace whose chat window can be discarded safely. Git, SQLite, and Git worktrees are suggested default adapters, not hard requirements.">
      <svg
        role="img"
        aria-label="Diagram comparing the Durable Intent and Provenance Interface, Local Operational Ledger and Evidence Interface, and Isolated Workspace Interface connected by content-hashed contracts, fencing tokens, and commit-time checks."
        viewBox="0 0 760 364"
        font-family="var(--font-sans)"
      >
        <ArrowDefs idPrefix="st" />

        {/* Column 1: Durable Intent & Provenance Interface */}
        <rect
          x="16"
          y="20"
          width="224"
          height="244"
          rx="12"
          fill="var(--ce-page)"
          stroke="var(--ce-accent)"
          stroke-width="1.5"
        />
        <rect
          x="16"
          y="20"
          width="224"
          height="36"
          rx="12"
          fill="var(--ce-accent-soft)"
        />
        <rect x="16" y="44" width="224" height="12" fill="var(--ce-accent-soft)" />
        <text x="28" y="43" font-size="9.5" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">
          1. INTENT STORE (E.G. GIT)
        </text>

        <rect x="30" y="70" width="196" height="52" rx="7" fill="var(--ce-surface)" stroke="var(--ce-border)" />
        <text x="42" y="90" font-size="12" font-weight="700" fill="var(--ce-ink)">Ambition &amp; Goal Store</text>
        <text x="42" y="108" font-size="10.5" fill="var(--ce-body)">Content hash = contract ID</text>

        <rect x="30" y="134" width="196" height="52" rx="7" fill="var(--ce-surface)" stroke="var(--ce-border)" />
        <text x="42" y="154" font-size="12" font-weight="700" fill="var(--ce-ink)">Landing Provenance</text>
        <text x="42" y="172" font-size="10.5" fill="var(--ce-body)">Goal + Hash + Ambition ID</text>

        <rect x="30" y="198" width="196" height="52" rx="7" fill="var(--ce-surface)" stroke="var(--ce-border)" />
        <text x="42" y="218" font-size="12" font-weight="700" fill="var(--ce-ink)">Target History</text>
        <text x="42" y="236" font-size="10.5" fill="var(--ce-body)">Rebuilds any wiped ledger</text>

        {/* Column 2: Local Ledger & Evidence Interface */}
        <rect
          x="268"
          y="20"
          width="224"
          height="244"
          rx="12"
          fill="var(--ce-page)"
          stroke="var(--ce-purple-border)"
          stroke-width="1.5"
        />
        <rect
          x="268"
          y="20"
          width="224"
          height="36"
          rx="12"
          fill="var(--ce-purple-soft)"
        />
        <rect x="268" y="44" width="224" height="12" fill="var(--ce-purple-soft)" />
        <text x="280" y="43" font-size="9.5" font-weight="700" fill="var(--ce-purple)" font-family="var(--font-mono)">
          2. LEDGER STORE (E.G. SQLITE)
        </text>

        <rect x="282" y="70" width="196" height="52" rx="7" fill="var(--ce-surface)" stroke="var(--ce-border)" />
        <text x="294" y="90" font-size="12" font-weight="700" fill="var(--ce-ink)">Leases &amp; Fencing Tokens</text>
        <text x="294" y="108" font-size="10.5" fill="var(--ce-body)">Monotonic #42 beats #41</text>

        <rect x="282" y="134" width="196" height="52" rx="7" fill="var(--ce-surface)" stroke="var(--ce-border)" />
        <text x="294" y="154" font-size="12" font-weight="700" fill="var(--ce-ink)">Retries &amp; Rolling Budgets</text>
        <text x="294" y="172" font-size="10.5" fill="var(--ce-body)">Strategies, cooldowns, caps</text>

        <rect x="282" y="198" width="196" height="52" rx="7" fill="var(--ce-surface)" stroke="var(--ce-border)" />
        <text x="294" y="218" font-size="12" font-weight="700" fill="var(--ce-ink)">Evidence Store (e.g. Disk)</text>
        <text x="294" y="236" font-size="10.5" fill="var(--ce-body)">Raw logs, diffs &amp; verdicts</text>

        {/* Column 3: Isolated Workspace Interface */}
        <rect
          x="520"
          y="20"
          width="224"
          height="244"
          rx="12"
          fill="var(--ce-page)"
          stroke="var(--ce-warn-border)"
          stroke-width="1.5"
          stroke-dasharray="5 3"
        />
        <rect
          x="520"
          y="20"
          width="224"
          height="36"
          rx="12"
          fill="var(--ce-warn-soft)"
        />
        <rect x="520" y="44" width="224" height="12" fill="var(--ce-warn-soft)" />
        <text x="530" y="43" font-size="9.5" font-weight="700" fill="var(--ce-warn)" font-family="var(--font-mono)">
          3. WORKSPACE (E.G. WORKTREE)
        </text>

        <rect x="534" y="70" width="196" height="52" rx="7" fill="var(--ce-surface)" stroke="var(--ce-border)" />
        <text x="546" y="90" font-size="12" font-weight="700" fill="var(--ce-ink)">Disposable Sandbox</text>
        <text x="546" y="108" font-size="10.5" fill="var(--ce-body)">Worktree, container, or VM</text>

        <rect x="534" y="134" width="196" height="52" rx="7" fill="var(--ce-surface)" stroke="var(--ce-border)" />
        <text x="546" y="154" font-size="12" font-weight="700" fill="var(--ce-ink)">Agent Context Window</text>
        <text x="546" y="172" font-size="10.5" fill="var(--ce-body)">Disposable scratchpad only</text>

        <rect x="534" y="198" width="196" height="52" rx="7" fill="var(--ce-surface)" stroke="var(--ce-border)" />
        <text x="546" y="218" font-size="12" font-weight="700" fill="var(--ce-ink)">Candidate Change</text>
        <text x="546" y="236" font-size="10.5" fill="var(--ce-body)">Must match live hash &amp; token</text>

        {/* Arrows between columns */}
        <line x1="240" y1="96" x2="266" y2="96" stroke="var(--ce-accent)" stroke-width="1.8" marker-end="url(#st-arrow-accent)" />
        <line x1="492" y1="96" x2="518" y2="96" stroke="var(--ce-accent)" stroke-width="1.8" marker-end="url(#st-arrow-accent)" />

        {/* Bottom Guard Banner */}
        <rect
          x="16"
          y="286"
          width="728"
          height="68"
          rx="10"
          fill="var(--ce-success-soft)"
          stroke="var(--ce-success-border)"
          stroke-width="1.5"
        />
        <text x="34" y="308" font-size="11" font-weight="700" fill="var(--ce-success)" font-family="var(--font-mono)">
          COMMIT-TIME GUARD: CONTRACT HASH + FENCING TOKEN CHECK
        </text>
        <text x="34" y="327" font-size="11" fill="var(--ce-body)">
          If a goal is edited or deleted mid-flight (hash changes or vanishes) or a newer attempt takes over (higher token),
        </text>
        <text x="34" y="343" font-size="11" fill="var(--ce-body)">
          the stale candidate is aborted cleanly, stale feedback clears, and nothing outdated can land.
        </text>

        <path d="M 632 264 L 632 284" fill="none" stroke="var(--ce-success)" stroke-width="1.8" marker-end="url(#st-arrow-success)" />
        <path d="M 128 286 L 128 266" fill="none" stroke="var(--ce-success)" stroke-width="1.8" marker-end="url(#st-arrow-success)" />
      </svg>
    </DiagramFrame>
  );
}

/**
 * Chapter 2 Diagram A: Verification funnel with fresh-context review.
 */
export function VerificationFunnelDiagram() {
  return (
    <DiagramFrame caption="The builder never grades its own work. Every candidate passes through deterministic gates first, then an independent reviewer that starts with a blank context window and inspects only the contract, diff, and raw gate evidence, followed by a post-rebase pre-landing health check on the exact commit that will land.">
      <svg
        role="img"
        aria-label="Verification funnel diagram showing Builder Worktree feeding Deterministic Gates, then Fresh-Context Independent Reviewer with zero builder chat history, then Rebase and Pre-Landing Health Check before merging to Main."
        viewBox="0 0 760 250"
        font-family="var(--font-sans)"
      >
        <ArrowDefs idPrefix="vf" />

        {/* Stage 1: Builder */}
        <rect x="16" y="42" width="144" height="114" rx="10" fill="var(--ce-surface)" stroke="var(--ce-border-strong)" stroke-width="1.5" />
        <text x="28" y="65" font-size="10" font-weight="700" fill="var(--ce-muted)" font-family="var(--font-mono)">STAGE 1</text>
        <text x="28" y="86" font-size="13" font-weight="700" fill="var(--ce-ink)">Builder Agent</text>
        <text x="28" y="106" font-size="11" fill="var(--ce-body)">Writes code &amp; tests</text>
        <text x="28" y="122" font-size="11" fill="var(--ce-body)">in isolated worktree</text>
        <text x="28" y="142" font-size="10" fill="var(--ce-muted)" font-family="var(--font-mono)">(context discarded)</text>

        <line x1="160" y1="99" x2="188" y2="99" stroke="var(--ce-accent)" stroke-width="2" marker-end="url(#vf-arrow-accent)" />

        {/* Stage 2: Deterministic Gates */}
        <rect x="190" y="42" width="166" height="114" rx="10" fill="var(--ce-accent-soft)" stroke="var(--ce-accent)" stroke-width="1.5" />
        <text x="202" y="65" font-size="10" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">STAGE 2 / FAST</text>
        <text x="202" y="86" font-size="13" font-weight="700" fill="var(--ce-ink)">Deterministic Gates</text>
        <text x="202" y="106" font-size="11" fill="var(--ce-body)">• Unit &amp; integration tests</text>
        <text x="202" y="122" font-size="11" fill="var(--ce-body)">• Typecheck, lint, doc ratchet</text>
        <text x="202" y="138" font-size="11" fill="var(--ce-body)">• Supply-chain guardrails</text>

        <line x1="356" y1="99" x2="384" y2="99" stroke="var(--ce-accent)" stroke-width="2" marker-end="url(#vf-arrow-accent)" />

        {/* Stage 3: Independent Reviewer */}
        <rect x="386" y="42" width="176" height="114" rx="10" fill="var(--ce-purple-soft)" stroke="var(--ce-purple-border)" stroke-width="1.5" />
        <text x="398" y="65" font-size="10" font-weight="700" fill="var(--ce-purple)" font-family="var(--font-mono)">STAGE 3 / FRESH</text>
        <text x="398" y="86" font-size="13" font-weight="700" fill="var(--ce-ink)">Independent Review</text>
        <text x="398" y="106" font-size="11" fill="var(--ce-body)">Sees ONLY: goal contract,</text>
        <text x="398" y="122" font-size="11" fill="var(--ce-body)">candidate diff &amp; raw gate logs.</text>
        <text x="398" y="140" font-size="10.5" font-weight="600" fill="var(--ce-purple)">Zero builder chat history.</text>

        <line x1="562" y1="99" x2="590" y2="99" stroke="var(--ce-success)" stroke-width="2" marker-end="url(#vf-arrow-success)" />

        {/* Stage 4: Rebase & Land */}
        <rect x="592" y="42" width="152" height="114" rx="10" fill="var(--ce-success-soft)" stroke="var(--ce-success-border)" stroke-width="1.5" />
        <text x="604" y="65" font-size="10" font-weight="700" fill="var(--ce-success)" font-family="var(--font-mono)">STAGE 4 / EXACT</text>
        <text x="604" y="86" font-size="13" font-weight="700" fill="var(--ce-ink)">Rebase &amp; Health</text>
        <text x="604" y="106" font-size="11" fill="var(--ce-body)">Rebase onto live HEAD,</text>
        <text x="604" y="122" font-size="11" fill="var(--ce-body)">re-run health check on</text>
        <text x="604" y="138" font-size="11" fill="var(--ce-body)">exact landing commit</text>

        {/* Rejection loop along bottom */}
        <path
          d="M 273 156 L 273 206 L 88 206 L 88 158"
          fill="none"
          stroke="var(--ce-danger)"
          stroke-width="1.5"
          stroke-dasharray="5 3"
          marker-end="url(#vf-arrow-danger)"
        />
        <path
          d="M 474 156 L 474 206 L 273 206"
          fill="none"
          stroke="var(--ce-danger)"
          stroke-width="1.5"
          stroke-dasharray="5 3"
        />
        <path
          d="M 668 156 L 668 206 L 474 206"
          fill="none"
          stroke="var(--ce-danger)"
          stroke-width="1.5"
          stroke-dasharray="5 3"
        />
        <rect x="192" y="190" width="376" height="30" rx="15" fill="var(--ce-danger-soft)" stroke="var(--ce-danger-border)" />
        <text x="380" y="209" text-anchor="middle" font-size="11" font-weight="600" fill="var(--ce-danger)">
          Any failure returns structured evidence to a fresh attempt
        </text>
      </svg>
    </DiagramFrame>
  );
}

/**
 * Chapter 2 Diagram B: Culprit-only rollback timeline.
 */
export function CulpritRollbackDiagram() {
  return (
    <DiagramFrame caption="When main goes red after concurrent or subtle regressions, culprit-only rollback reverts agent commits newest-first until health passes, then replays innocent later commits while leaving human commits untouched.">
      <svg
        role="img"
        aria-label="Timeline showing culprit-only rollback: human commit H1 is protected, agent commits A2 and A1 are reverted newest-first until healthy, then innocent commit A2 is replayed while culprit A1 stays reverted."
        viewBox="0 0 760 276"
        font-family="var(--font-sans)"
      >
        <ArrowDefs idPrefix="rb" />

        {/* Row 1: Broken Main */}
        <text x="20" y="32" font-size="11" font-weight="700" fill="var(--ce-danger)" font-family="var(--font-mono)">
          1. TARGET BRANCH HEALTH CHECK FAILS
        </text>
        <line x1="60" y1="68" x2="660" y2="68" stroke="var(--ce-border-strong)" stroke-width="2.5" />

        <circle cx="96" cy="68" r="20" fill="var(--ce-accent-soft)" stroke="var(--ce-accent)" stroke-width="2" />
        <text x="96" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ce-ink)">H1</text>
        <text x="96" y="102" text-anchor="middle" font-size="10.5" fill="var(--ce-muted)">Human (protected)</text>

        <circle cx="276" cy="68" r="20" fill="var(--ce-danger-soft)" stroke="var(--ce-danger)" stroke-width="2" />
        <text x="276" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ce-danger)">A1</text>
        <text x="276" y="102" text-anchor="middle" font-size="10.5" fill="var(--ce-danger)">Agent (hidden culprit)</text>

        <circle cx="456" cy="68" r="20" fill="var(--ce-surface)" stroke="var(--ce-border-strong)" stroke-width="2" />
        <text x="456" y="72" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ce-ink)">A2</text>
        <text x="456" y="102" text-anchor="middle" font-size="10.5" fill="var(--ce-muted)">Agent (innocent)</text>

        <rect x="572" y="50" width="166" height="36" rx="8" fill="var(--ce-danger-soft)" stroke="var(--ce-danger-border)" />
        <text x="655" y="72" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ce-danger)">Health Check: RED</text>

        {/* Row 2: Revert newest-first */}
        <text x="20" y="142" font-size="11" font-weight="700" fill="var(--ce-warn)" font-family="var(--font-mono)">
          2. PROBE NEWEST-FIRST (STOP AT HUMAN BOUNDARY)
        </text>
        <rect x="20" y="156" width="720" height="38" rx="8" fill="var(--ce-warn-soft)" stroke="var(--ce-warn-border)" />
        <text x="36" y="179" font-size="11.5" fill="var(--ce-body)">
          Test without A2 → still RED.   Test without A2 &amp; A1 → GREEN!   Culprit identified: <tspan font-weight="700" fill="var(--ce-danger)">A1</tspan>.   H1 never touched.
        </text>

        {/* Row 3: Recovered Main */}
        <text x="20" y="222" font-size="11" font-weight="700" fill="var(--ce-success)" font-family="var(--font-mono)">
          3. REVERT CULPRIT &amp; SPARE INNOCENT COMMITS
        </text>
        <line x1="60" y1="248" x2="660" y2="248" stroke="var(--ce-success-border)" stroke-width="2.5" />

        <circle cx="96" cy="248" r="18" fill="var(--ce-accent-soft)" stroke="var(--ce-accent)" stroke-width="2" />
        <text x="96" y="252" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ce-ink)">H1</text>

        <circle cx="236" cy="248" r="18" fill="var(--ce-danger-soft)" stroke="var(--ce-danger)" stroke-width="1.5" stroke-dasharray="4 2" />
        <text x="236" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ce-danger)">−A1</text>

        <circle cx="386" cy="248" r="18" fill="var(--ce-success-soft)" stroke="var(--ce-success)" stroke-width="2" />
        <text x="386" y="252" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ce-success)">A2&apos;</text>

        <rect x="492" y="230" width="252" height="36" rx="8" fill="var(--ce-success-soft)" stroke="var(--ce-success-border)" />
        <text x="618" y="252" text-anchor="middle" font-size="11.5" font-weight="700" fill="var(--ce-success)">GREEN • A2 Spared • A1 Re-queued</text>
      </svg>
    </DiagramFrame>
  );
}

/**
 * Chapter 3 Diagram A: Process-group watchdog & failure classification.
 */
export function WatchdogRecoveryDiagram() {
  return (
    <DiagramFrame caption="A watchdog treats every stalled, spinning, or offline attempt differently so the system neither leaks stray subprocesses nor burns its retry budget on transient outages.">
      <svg
        role="img"
        aria-label="Diagram of process-group watchdog and failure classification routing to livelock abort, network-drop park without burning retries, strategy rotation, and oscillation block."
        viewBox="0 0 760 310"
        font-family="var(--font-sans)"
      >
        <ArrowDefs idPrefix="wd" />

        {/* Left: Orchestrator + Process Group */}
        <rect x="16" y="34" width="220" height="242" rx="12" fill="var(--ce-panel)" stroke="var(--ce-accent)" stroke-width="1.5" />
        <text x="30" y="58" font-size="10" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">
          ISOLATED PROCESS GROUP
        </text>
        <rect x="30" y="72" width="192" height="58" rx="8" fill="var(--ce-page)" stroke="var(--ce-border-strong)" />
        <text x="42" y="94" font-size="12" font-weight="700" fill="var(--ce-ink)">Watchdog Supervisor</text>
        <text x="42" y="112" font-size="10.5" fill="var(--ce-body)">Parent-exit + wall clock</text>

        <line x1="126" y1="130" x2="126" y2="154" stroke="var(--ce-accent)" stroke-width="1.8" marker-end="url(#wd-arrow-accent)" />

        <rect x="30" y="156" width="192" height="104" rx="8" fill="var(--ce-page)" stroke="var(--ce-border-strong)" stroke-dasharray="4 3" />
        <text x="42" y="178" font-size="12" font-weight="700" fill="var(--ce-ink)">Detached PGID (setsid)</text>
        <text x="42" y="198" font-size="10.5" fill="var(--ce-body)">• Coding agent process</text>
        <text x="42" y="215" font-size="10.5" fill="var(--ce-body)">• Test runners &amp; servers</text>
        <text x="42" y="232" font-size="10.5" fill="var(--ce-body)">• Nested subprocesses</text>
        <text x="42" y="250" font-size="10" font-weight="600" fill="var(--ce-danger)">Stops entire process group</text>

        {/* Right: 4 Failure Classifications */}
        <rect x="284" y="16" width="460" height="60" rx="9" fill="var(--ce-warn-soft)" stroke="var(--ce-warn-border)" />
        <text x="300" y="38" font-size="11" font-weight="700" fill="var(--ce-warn)" font-family="var(--font-mono)">
          1. LIVELOCK (BUSY, ZERO FILE DIFF)
        </text>
        <text x="300" y="57" font-size="10.5" fill="var(--ce-body)">
          Agent keeps talking or polling without editing files → abort early &amp; rotate strategy.
        </text>

        <rect x="284" y="88" width="460" height="60" rx="9" fill="var(--ce-accent-soft)" stroke="var(--ce-accent-border)" />
        <text x="300" y="110" font-size="11" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">
          2. NETWORK / PROVIDER OUTAGE
        </text>
        <text x="300" y="129" font-size="10.5" fill="var(--ce-body)">
          Park goal in waiting state with backoff without burning attempt retry budget.
        </text>

        <rect x="284" y="160" width="460" height="60" rx="9" fill="var(--ce-purple-soft)" stroke="var(--ce-purple-border)" />
        <text x="300" y="182" font-size="11" font-weight="700" fill="var(--ce-purple)" font-family="var(--font-mono)">
          3. REPEATED FAILURE SIGNATURE
        </text>
        <text x="300" y="201" font-size="10.5" fill="var(--ce-body)">
          Rotate strategy (narrow scope, switch model/prompt angle, or inspect evidence).
        </text>

        <rect x="284" y="232" width="460" height="60" rx="9" fill="var(--ce-danger-soft)" stroke="var(--ce-danger-border)" />
        <text x="300" y="254" font-size="11" font-weight="700" fill="var(--ce-danger)" font-family="var(--font-mono)">
          4. A → B → A OSCILLATION / FILE REVERSAL
        </text>
        <text x="300" y="273" font-size="10.5" fill="var(--ce-body)">
          Detect repeating diff/failure hash cycles → stop thrashing and escalate cleanly.
        </text>

        {/* Connecting branches */}
        <path d="M 236 155 L 260 155 L 260 46 L 282 46" fill="none" stroke="var(--ce-muted)" stroke-width="1.6" marker-end="url(#wd-arrow)" />
        <path d="M 260 118 L 282 118" fill="none" stroke="var(--ce-muted)" stroke-width="1.6" marker-end="url(#wd-arrow)" />
        <path d="M 260 190 L 282 190" fill="none" stroke="var(--ce-muted)" stroke-width="1.6" marker-end="url(#wd-arrow)" />
        <path d="M 260 155 L 260 262 L 282 262" fill="none" stroke="var(--ce-muted)" stroke-width="1.6" marker-end="url(#wd-arrow)" />
      </svg>
    </DiagramFrame>
  );
}

/**
 * Chapter 3 Diagram B: Unified pure scheduler state machine & liveness.
 */
export function SchedulerLivenessDiagram() {
  return (
    <DiagramFrame caption="When dispatch, dependency checks, approval waits, and planning share one pure readiness model, you can exhaustively model-check every finite state combination to guarantee no silent deadlock can hide.">
      <svg
        role="img"
        aria-label="Finite-state liveness diagram showing a single pure scheduler decision function mapping Ready, Active, Approval-Waiting, Network-Parked, Blocked, and Planning states with guaranteed progress edges."
        viewBox="0 0 760 270"
        font-family="var(--font-sans)"
      >
        <ArrowDefs idPrefix="ls" />

        {/* Center Pure Decision Box */}
        <rect x="248" y="88" width="264" height="92" rx="12" fill="var(--ce-accent-soft)" stroke="var(--ce-accent)" stroke-width="2" />
        <text x="380" y="114" text-anchor="middle" font-size="10.5" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">
          ONE PURE DECISION FUNCTION
        </text>
        <text x="380" y="136" text-anchor="middle" font-size="13.5" font-weight="700" fill="var(--ce-ink)">
          nextAction(worldState)
        </text>
        <text x="380" y="158" text-anchor="middle" font-size="11" fill="var(--ce-body)">
          Exhaustively checked for dead states
        </text>

        {/* Top-left: Ready Queue */}
        <rect x="18" y="20" width="176" height="58" rx="9" fill="var(--ce-page)" stroke="var(--ce-border-strong)" stroke-width="1.4" />
        <text x="32" y="43" font-size="12" font-weight="700" fill="var(--ce-ink)">Ready Goals</text>
        <text x="32" y="61" font-size="10.5" fill="var(--ce-body)">Deps met, not leased</text>

        {/* Bottom-left: Parked / Blocked */}
        <rect x="18" y="190" width="176" height="58" rx="9" fill="var(--ce-warn-soft)" stroke="var(--ce-warn-border)" stroke-width="1.4" />
        <text x="32" y="213" font-size="12" font-weight="700" fill="var(--ce-warn)">Parked / Waiting</text>
        <text x="32" y="231" font-size="10.5" fill="var(--ce-body)">Approval, network, or deps</text>

        {/* Top-right: Dispatch Worker */}
        <rect x="566" y="20" width="176" height="58" rx="9" fill="var(--ce-success-soft)" stroke="var(--ce-success-border)" stroke-width="1.4" />
        <text x="580" y="43" font-size="12" font-weight="700" fill="var(--ce-success)">Dispatch Worker</text>
        <text x="580" y="61" font-size="10.5" fill="var(--ce-body)">If slot free &amp; ready exists</text>

        {/* Middle-right: Invoke Planner */}
        <rect x="566" y="105" width="176" height="58" rx="9" fill="var(--ce-purple-soft)" stroke="var(--ce-purple-border)" stroke-width="1.4" />
        <text x="580" y="128" font-size="12" font-weight="700" fill="var(--ce-purple)">Invoke Planner</text>
        <text x="580" y="146" font-size="10.5" fill="var(--ce-body)">If queue empty &amp; ambition open</text>

        {/* Bottom-right: Explicit Idle / Escalate */}
        <rect x="566" y="190" width="176" height="58" rx="9" fill="var(--ce-page)" stroke="var(--ce-border-strong)" stroke-width="1.4" />
        <text x="580" y="213" font-size="12" font-weight="700" fill="var(--ce-ink)">Explicit Wait / Done</text>
        <text x="580" y="231" font-size="10.5" fill="var(--ce-body)">Named wake trigger required</text>

        {/* Arrows into pure function */}
        <path d="M 194 49 L 224 49 L 224 114 L 246 114" fill="none" stroke="var(--ce-muted)" stroke-width="1.6" marker-end="url(#ls-arrow)" />
        <path d="M 194 219 L 224 219 L 224 154 L 246 154" fill="none" stroke="var(--ce-muted)" stroke-width="1.6" marker-end="url(#ls-arrow)" />

        {/* Arrows out of pure function */}
        <path d="M 512 110 L 538 110 L 538 49 L 564 49" fill="none" stroke="var(--ce-success)" stroke-width="1.8" marker-end="url(#ls-arrow-success)" />
        <line x1="512" y1="134" x2="564" y2="134" stroke="var(--ce-accent)" stroke-width="1.8" marker-end="url(#ls-arrow-accent)" />
        <path d="M 512 158 L 538 158 L 538 219 L 564 219" fill="none" stroke="var(--ce-muted)" stroke-width="1.6" marker-end="url(#ls-arrow)" />
      </svg>
    </DiagramFrame>
  );
}

/**
 * Chapter 4 Diagram: Ambition, Non-Blocking Steering & Self-Improvement.
 */
export function AmbitionSteeringDiagram() {
  return (
    <DiagramFrame caption="One unified steering pipeline turns complicated requirements into steady progress: approve an objective once, decompose it just-in-time into the next 1–2 small vertical steps, route each step through tiered admission (auto vs. human-gated), and feed real discoveries from Step 1 into Step 2.">
      <svg
        role="img"
        aria-label="Diagram of the unified Intent to Just-in-Time Decomposition to Tiered Admission to Verified Execution pipeline, showing approved objectives, repo history, and failure signals feeding a read-only decomposer, auto-admit and human-gated admission tiers, verified execution, non-blocking approval parking, and feedback returning for the next step."
        viewBox="0 0 760 364"
        font-family="var(--font-sans)"
      >
        <ArrowDefs idPrefix="am" />

        {/* Column 1: Intent & Signals */}
        <rect x="16" y="20" width="166" height="76" rx="10" fill="var(--ce-accent-soft)" stroke="var(--ce-accent)" stroke-width="1.5" />
        <text x="28" y="42" font-size="9.5" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">APPROVED INTENT</text>
        <text x="28" y="61" font-size="12" font-weight="700" fill="var(--ce-ink)">Ambition &amp; Specs</text>
        <text x="28" y="79" font-size="10" fill="var(--ce-body)">Broad objectives, guardrails</text>

        <rect x="16" y="114" width="166" height="76" rx="10" fill="var(--ce-surface)" stroke="var(--ce-border-strong)" stroke-width="1.4" />
        <text x="28" y="136" font-size="9.5" font-weight="700" fill="var(--ce-muted)" font-family="var(--font-mono)">LIVE REALITY</text>
        <text x="28" y="155" font-size="12" font-weight="700" fill="var(--ce-ink)">Repo &amp; Landed Work</text>
        <text x="28" y="173" font-size="10" fill="var(--ce-body)">Step 1 findings guide Step 2</text>

        <rect x="16" y="208" width="166" height="76" rx="10" fill="var(--ce-warn-soft)" stroke="var(--ce-warn-border)" stroke-width="1.4" />
        <text x="28" y="230" font-size="9.5" font-weight="700" fill="var(--ce-warn)" font-family="var(--font-mono)">FAILURE SIGNALS</text>
        <text x="28" y="249" font-size="12" font-weight="700" fill="var(--ce-ink)">Escalations &amp; Misses</text>
        <text x="28" y="267" font-size="10" fill="var(--ce-body)">Splits &amp; recurring repairs</text>

        {/* Column 2: Read-Only JIT Decomposer */}
        <rect x="214" y="70" width="160" height="164" rx="12" fill="var(--ce-purple-soft)" stroke="var(--ce-purple-border)" stroke-width="1.6" />
        <text x="226" y="94" font-size="9.5" font-weight="700" fill="var(--ce-purple)" font-family="var(--font-mono)">JIT DECOMPOSER</text>
        <text x="226" y="114" font-size="12.5" font-weight="700" fill="var(--ce-ink)">Next 1–2 Steps</text>
        <text x="226" y="135" font-size="10" fill="var(--ce-body)">• Read-only planner</text>
        <text x="226" y="153" font-size="10" fill="var(--ce-body)">• Small vertical steps</text>
        <text x="226" y="171" font-size="10" fill="var(--ce-body)">• Simplify &amp; doc passes</text>
        <text x="226" y="189" font-size="10" fill="var(--ce-body)">• Split stalled goals</text>
        <text x="226" y="207" font-size="10" fill="var(--ce-body)">• Self-fix from patterns</text>

        {/* Arrows Col 1 -> Col 2 (non-overlapping) */}
        <path d="M 182 58 L 198 58 L 198 112 L 212 112" fill="none" stroke="var(--ce-accent)" stroke-width="1.6" marker-end="url(#am-arrow-accent)" />
        <line x1="182" y1="152" x2="212" y2="152" stroke="var(--ce-muted)" stroke-width="1.6" marker-end="url(#am-arrow)" />
        <path d="M 182 246 L 198 246 L 198 192 L 212 192" fill="none" stroke="var(--ce-warn)" stroke-width="1.6" marker-end="url(#am-arrow-warn)" />

        {/* Column 3: Tiered Admission Policy */}
        <rect x="406" y="20" width="164" height="114" rx="10" fill="var(--ce-success-soft)" stroke="var(--ce-success-border)" stroke-width="1.5" />
        <text x="418" y="42" font-size="9.5" font-weight="700" fill="var(--ce-success)" font-family="var(--font-mono)">ADMISSION: AUTO</text>
        <text x="418" y="61" font-size="12" font-weight="700" fill="var(--ce-ink)">Auto-Admit Steps</text>
        <text x="418" y="80" font-size="10" fill="var(--ce-body)">Under approved objective,</text>
        <text x="418" y="95" font-size="10" fill="var(--ce-body)">refactors &amp; self-fixes;</text>
        <text x="418" y="110" font-size="10" fill="var(--ce-body)">contract + spec check</text>

        <rect x="406" y="170" width="164" height="114" rx="10" fill="var(--ce-page)" stroke="var(--ce-accent)" stroke-width="1.5" />
        <text x="418" y="192" font-size="9.5" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">ADMISSION: HUMAN</text>
        <text x="418" y="211" font-size="12" font-weight="700" fill="var(--ce-ink)">Human-Gated</text>
        <text x="418" y="230" font-size="10" fill="var(--ce-body)">New ambiguous asks,</text>
        <text x="418" y="245" font-size="10" fill="var(--ce-body)">scope shifts, or high-</text>
        <text x="418" y="260" font-size="10" fill="var(--ce-body)">risk boundaries</text>

        {/* Arrows Col 2 -> Col 3 (cleanly separated) */}
        <path d="M 374 122 L 390 122 L 390 77 L 404 77" fill="none" stroke="var(--ce-success)" stroke-width="1.6" marker-end="url(#am-arrow-success)" />
        <path d="M 374 182 L 390 182 L 390 227 L 404 227" fill="none" stroke="var(--ce-accent)" stroke-width="1.6" marker-end="url(#am-arrow-accent)" />

        {/* Column 4: Execution & Non-Blocking Landing Park */}
        <rect x="602" y="20" width="142" height="114" rx="10" fill="var(--ce-surface)" stroke="var(--ce-border-strong)" stroke-width="1.5" />
        <text x="614" y="42" font-size="9.5" font-weight="700" fill="var(--ce-muted)" font-family="var(--font-mono)">EXECUTE</text>
        <text x="614" y="61" font-size="12" font-weight="700" fill="var(--ce-ink)">Worker Pool</text>
        <text x="614" y="80" font-size="10" fill="var(--ce-body)">Verified build &amp; land,</text>
        <text x="614" y="95" font-size="10" fill="var(--ce-body)">plus metric-gated</text>
        <text x="614" y="110" font-size="10" fill="var(--ce-body)">experiments</text>

        <rect x="602" y="170" width="142" height="114" rx="10" fill="var(--ce-purple-soft)" stroke="var(--ce-purple-border)" stroke-width="1.5" />
        <text x="614" y="192" font-size="9.5" font-weight="700" fill="var(--ce-purple)" font-family="var(--font-mono)">NON-BLOCKING</text>
        <text x="614" y="211" font-size="12" font-weight="700" fill="var(--ce-ink)">Approval Park</text>
        <text x="614" y="230" font-size="10" fill="var(--ce-body)">High-risk landings</text>
        <text x="614" y="245" font-size="10" fill="var(--ce-body)">park; slots stay free;</text>
        <text x="614" y="260" font-size="10" fill="var(--ce-body)">feedback accumulates</text>

        {/* Arrows Col 3 -> Col 4 */}
        <line x1="570" y1="77" x2="600" y2="77" stroke="var(--ce-success)" stroke-width="1.6" marker-end="url(#am-arrow-success)" />
        <line x1="570" y1="227" x2="600" y2="227" stroke="var(--ce-accent)" stroke-width="1.6" marker-end="url(#am-arrow-accent)" />
        <line x1="673" y1="134" x2="673" y2="168" stroke="var(--ce-muted)" stroke-width="1.5" marker-end="url(#am-arrow)" />

        {/* Bottom Feedback Loop */}
        <path
          d="M 673 284 L 673 324 L 99 324 L 99 286"
          fill="none"
          stroke="var(--ce-muted)"
          stroke-width="1.5"
          stroke-dasharray="5 3"
          marker-end="url(#am-arrow)"
        />
        <text x="386" y="346" text-anchor="middle" font-size="10.5" fill="var(--ce-muted)">
          Step discoveries, accumulated human feedback &amp; failure patterns inform the next decomposition pass
        </text>
      </svg>
    </DiagramFrame>
  );
}

/**
 * Chapter 4 Diagram B: Continuous Ambition Discovery (stagnation -> spike -> blind judge -> human promotion).
 */
export function AmbitionDiscoveryDiagram() {
  return (
    <DiagramFrame caption="When an approved ambition plateaus, Continuous Ambition Discovery tests candidate hypotheses in disposable checkouts under exploration quotas, scores evidence with a blind cross-provider judge, and opens a human-gated promotion proposal without rewriting active ambition directly.">
      <svg
        role="img"
        aria-label="Diagram of Continuous Ambition Discovery flowing from Stagnation Detector to Isolated Candidate Store, Disposable Spikes under Fleet Quotas, Blind Tool-Less Cross-Provider Judge, Human-Gated Promotion, and Outcome Attribution."
        viewBox="0 0 760 256"
        font-family="var(--font-sans)"
      >
        <ArrowDefs idPrefix="ad" />

        {/* Stage 1: Stagnation & Candidate Store */}
        <rect x="16" y="32" width="152" height="120" rx="10" fill="var(--ce-surface)" stroke="var(--ce-border-strong)" stroke-width="1.5" />
        <text x="28" y="54" font-size="9.5" font-weight="700" fill="var(--ce-muted)" font-family="var(--font-mono)">1. TRIGGER</text>
        <text x="28" y="74" font-size="12.5" font-weight="700" fill="var(--ce-ink)">Stagnation Gate</text>
        <text x="28" y="94" font-size="10.5" fill="var(--ce-body)">Detects plateau; stores</text>
        <text x="28" y="110" font-size="10.5" fill="var(--ce-body)">candidates off main</text>
        <text x="28" y="132" font-size="9.5" fill="var(--ce-muted)" font-family="var(--font-mono)">(e.g. non-branch ref)</text>

        <line x1="168" y1="92" x2="196" y2="92" stroke="var(--ce-accent)" stroke-width="1.8" marker-end="url(#ad-arrow-accent)" />

        {/* Stage 2: Disposable Spike */}
        <rect x="198" y="32" width="166" height="120" rx="10" fill="var(--ce-accent-soft)" stroke="var(--ce-accent)" stroke-width="1.5" />
        <text x="210" y="54" font-size="9.5" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">2. SPIKE</text>
        <text x="210" y="74" font-size="12.5" font-weight="700" fill="var(--ce-ink)">Disposable Sandbox</text>
        <text x="210" y="94" font-size="10.5" fill="var(--ce-body)">Fleet lock + daily quota;</text>
        <text x="210" y="110" font-size="10.5" fill="var(--ce-body)">bounded evidence only;</text>
        <text x="210" y="126" font-size="10.5" fill="var(--ce-body)">invalidated on config edit</text>

        <line x1="364" y1="92" x2="392" y2="92" stroke="var(--ce-accent)" stroke-width="1.8" marker-end="url(#ad-arrow-accent)" />

        {/* Stage 3: Blind Cross-Provider Judge */}
        <rect x="394" y="32" width="168" height="120" rx="10" fill="var(--ce-purple-soft)" stroke="var(--ce-purple-border)" stroke-width="1.5" />
        <text x="406" y="54" font-size="9.5" font-weight="700" fill="var(--ce-purple)" font-family="var(--font-mono)">3. BLIND JUDGE</text>
        <text x="406" y="74" font-size="12.5" font-weight="700" fill="var(--ce-ink)">Cross-Provider Eval</text>
        <text x="406" y="94" font-size="10.5" fill="var(--ce-body)">Tool-less, different vendor;</text>
        <text x="406" y="110" font-size="10.5" fill="var(--ce-body)">inconclusive = reject;</text>
        <text x="406" y="126" font-size="10.5" fill="var(--ce-body)">records negative evidence</text>

        <line x1="562" y1="92" x2="590" y2="92" stroke="var(--ce-success)" stroke-width="1.8" marker-end="url(#ad-arrow-success)" />

        {/* Stage 4: Human-Gated Promotion */}
        <rect x="592" y="32" width="152" height="120" rx="10" fill="var(--ce-success-soft)" stroke="var(--ce-success-border)" stroke-width="1.5" />
        <text x="604" y="54" font-size="9.5" font-weight="700" fill="var(--ce-success)" font-family="var(--font-mono)">4. PROMOTE</text>
        <text x="604" y="74" font-size="12.5" font-weight="700" fill="var(--ce-ink)">Human Approval</text>
        <text x="604" y="94" font-size="10.5" fill="var(--ce-body)">Opens promotion PR or</text>
        <text x="604" y="110" font-size="10.5" fill="var(--ce-body)">review card; never edits</text>
        <text x="604" y="126" font-size="10.5" fill="var(--ce-body)">active ambition directly</text>

        {/* Bottom Attribution Feedback Loop */}
        <path
          d="M 668 152 L 668 206 L 92 206 L 92 154"
          fill="none"
          stroke="var(--ce-muted)"
          stroke-width="1.5"
          stroke-dasharray="5 3"
          marker-end="url(#ad-arrow)"
        />
        <rect x="110" y="190" width="540" height="32" rx="16" fill="var(--ce-surface)" stroke="var(--ce-border-strong)" />
        <text x="380" y="210" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ce-body)">
          Outcome reconciliation traces linked landings, failures &amp; rollbacks back to each hypothesis
        </text>
      </svg>
    </DiagramFrame>
  );
}

/**
 * Chapter 5 Diagram: Multiplayer, Multi-Repo & Distributed Coordination Interfaces.
 */
export function MultiplayerSyncDiagram() {
  return (
    <DiagramFrame caption="Teammates and peer machines coordinate through explicit interfaces: pluggable intake adapters feed the contract store, distributed compare-and-swap leases prevent duplicate work (Git refs are a zero-infra default adapter; Redis, etcd, or Postgres implement the same interface), and landing-time provenance deduplication protects against expired workers.">
      <svg
        role="img"
        aria-label="Diagram of multiplayer and multi-machine coordination showing Pluggable Intake Adapters feeding an Admission Boundary into a Shared Coordination and Lease Interface, with two peer machines coordinating via compare-and-swap leases, transient renewal resilience, and provenance deduplication."
        viewBox="0 0 760 368"
        font-family="var(--font-sans)"
      >
        <ArrowDefs idPrefix="mp" />

        {/* Top Row: Pluggable Intake -> Admission Boundary -> Shared Coordination Interface */}
        <rect x="16" y="18" width="184" height="84" rx="10" fill="var(--ce-surface)" stroke="var(--ce-border-strong)" stroke-width="1.4" />
        <text x="28" y="40" font-size="9.5" font-weight="700" fill="var(--ce-muted)" font-family="var(--font-mono)">INTAKE ADAPTERS</text>
        <text x="28" y="60" font-size="12.5" font-weight="700" fill="var(--ce-ink)">Any Team Surface</text>
        <text x="28" y="78" font-size="10" fill="var(--ce-body)">Tickets, design docs, CLI,</text>
        <text x="28" y="92" font-size="10" fill="var(--ce-body)">chat, or proposal PRs</text>

        <line x1="200" y1="60" x2="226" y2="60" stroke="var(--ce-accent)" stroke-width="1.8" marker-end="url(#mp-arrow-accent)" />

        <rect x="228" y="18" width="206" height="84" rx="10" fill="var(--ce-purple-soft)" stroke="var(--ce-purple-border)" stroke-width="1.5" />
        <text x="240" y="40" font-size="9.5" font-weight="700" fill="var(--ce-purple)" font-family="var(--font-mono)">ADMISSION POLICY</text>
        <text x="240" y="60" font-size="12.5" font-weight="700" fill="var(--ce-ink)">Goal Contract Store</text>
        <text x="240" y="78" font-size="10" fill="var(--ce-body)">Approve objective once;</text>
        <text x="240" y="92" font-size="10" fill="var(--ce-body)">steps auto-admit or gate</text>

        <line x1="434" y1="60" x2="462" y2="60" stroke="var(--ce-success)" stroke-width="1.8" marker-end="url(#mp-arrow-success)" />

        {/* Shared Coordination & Lease Interface */}
        <rect x="464" y="18" width="280" height="118" rx="12" fill="var(--ce-accent-soft)" stroke="var(--ce-accent)" stroke-width="1.8" />
        <text x="480" y="40" font-size="10" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">LEASE &amp; SYNC INTERFACE</text>
        <text x="480" y="61" font-size="12.5" font-weight="700" fill="var(--ce-ink)">Target Branch + CAS Leases</text>
        <text x="480" y="81" font-size="10.5" fill="var(--ce-body)">• Default: Git ref CAS + 3-way pull</text>
        <text x="480" y="98" font-size="10.5" fill="var(--ce-body)">• Alternatives: Redis, etcd, Postgres</text>
        <text x="480" y="115" font-size="10.5" fill="var(--ce-body)">• Deduplicated status callbacks</text>

        {/* Bottom Machines */}
        <rect x="16" y="210" width="332" height="138" rx="12" fill="var(--ce-page)" stroke="var(--ce-success-border)" stroke-width="1.6" />
        <text x="32" y="234" font-size="10.5" font-weight="700" fill="var(--ce-success)" font-family="var(--font-mono)">MACHINE A (LEASE WINNER)</text>
        <text x="32" y="256" font-size="13" font-weight="700" fill="var(--ce-ink)">Wins CAS Claim → Runs Goal</text>
        <text x="32" y="277" font-size="11" fill="var(--ce-body)">1. Heartbeats lease with clock-skew margin</text>
        <text x="32" y="295" font-size="11" fill="var(--ce-body)">2. Retries transient renewal inside TTL</text>
        <text x="32" y="313" font-size="11" fill="var(--ce-body)">3. Checks provenance before landing</text>
        <text x="32" y="331" font-size="11" fill="var(--ce-body)">4. Verified fast-forward-only publish</text>

        <rect x="412" y="210" width="332" height="138" rx="12" fill="var(--ce-page)" stroke="var(--ce-border-strong)" stroke-width="1.5" />
        <text x="428" y="234" font-size="10.5" font-weight="700" fill="var(--ce-muted)" font-family="var(--font-mono)">MACHINE B (PEER WORKSTATION)</text>
        <text x="428" y="256" font-size="13" font-weight="700" fill="var(--ce-ink)">CAS Rejected → Skips Goal</text>
        <text x="428" y="277" font-size="11" fill="var(--ce-body)">• Sees live lease held by Machine A</text>
        <text x="428" y="295" font-size="11" fill="var(--ce-body)">• Picks another unleased goal instead</text>
        <text x="428" y="313" font-size="11" fill="var(--ce-body)">• Reclaims only after TTL + skew passes</text>
        <text x="428" y="331" font-size="11" fill="var(--ce-body)">• Provenance check stops double landing</text>

        {/* Sync Arrows between Coordination Interface and Machines */}
        <path
          d="M 550 136 L 550 168 L 182 168 L 182 208"
          fill="none"
          stroke="var(--ce-success)"
          stroke-width="1.8"
          marker-start="url(#mp-arrow-success)"
          marker-end="url(#mp-arrow-success)"
        />
        <rect x="220" y="153" width="278" height="28" rx="14" fill="var(--ce-success-soft)" stroke="var(--ce-success-border)" />
        <text x="359" y="171" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ce-success)">
          CAS lease won • sync • verified publish
        </text>

        <path
          d="M 642 136 L 642 208"
          fill="none"
          stroke="var(--ce-muted)"
          stroke-width="1.6"
          stroke-dasharray="5 3"
          marker-start="url(#mp-arrow)"
          marker-end="url(#mp-arrow)"
        />
        <rect x="574" y="154" width="136" height="26" rx="13" fill="var(--ce-surface)" stroke="var(--ce-border)" />
        <text x="642" y="171" text-anchor="middle" font-size="10.5" font-weight="600" fill="var(--ce-muted)">
          CAS rejected
        </text>
      </svg>
    </DiagramFrame>
  );
}

/**
 * Chapter 6 Diagram: Non-blocking observability, fail-closed fleet upgrades, and adversarial proof foundation.
 */
export function FleetProofDiagram() {
  return (
    <DiagramFrame caption="Production fleets isolate observability from workers and keep process upgrades fail-closed behind an external supervision interface, grounded in an adversarial proof suite that tests crashes, abrupt exits, and deadlocks directly.">
      <svg
        role="img"
        aria-label="Diagram of Fleet Operations and Proof showing Worker Loops emitting to a Non-Blocking Event and Telemetry Interface (e.g. SSE, CLI/MCP, Broker), an External Supervisor running Fail-Closed Drain, Selfcheck, Reload, and Readiness Interlocks, and an Adversarial Proof Suite foundation."
        viewBox="0 0 760 360"
        font-family="var(--font-sans)"
      >
        <ArrowDefs idPrefix="fp" />

        {/* Left Top: Managed Project Loops */}
        <rect x="16" y="18" width="346" height="118" rx="12" fill="var(--ce-page)" stroke="var(--ce-accent)" stroke-width="1.6" />
        <text x="32" y="40" font-size="10" font-weight="700" fill="var(--ce-accent)" font-family="var(--font-mono)">
          MANAGED PROJECT LOOPS (ISOLATED PER REPO)
        </text>
        <rect x="32" y="54" width="96" height="64" rx="8" fill="var(--ce-surface)" stroke="var(--ce-border-strong)" />
        <text x="80" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ce-ink)">Repo A</text>
        <text x="80" y="99" text-anchor="middle" font-size="10" fill="var(--ce-body)">Local ledger</text>

        <rect x="141" y="54" width="96" height="64" rx="8" fill="var(--ce-surface)" stroke="var(--ce-border-strong)" />
        <text x="189" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ce-ink)">Repo B</text>
        <text x="189" y="99" text-anchor="middle" font-size="10" fill="var(--ce-body)">Post-land hook</text>

        <rect x="250" y="54" width="96" height="64" rx="8" fill="var(--ce-surface)" stroke="var(--ce-border-strong)" />
        <text x="298" y="79" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ce-ink)">Repo C</text>
        <text x="298" y="99" text-anchor="middle" font-size="10" fill="var(--ce-body)">Branch-pinned</text>

        {/* Right Top: Non-Blocking Event & Telemetry Interface */}
        <rect x="398" y="18" width="346" height="118" rx="12" fill="var(--ce-purple-soft)" stroke="var(--ce-purple-border)" stroke-width="1.6" />
        <text x="414" y="40" font-size="10" font-weight="700" fill="var(--ce-purple)" font-family="var(--font-mono)">
          EVENT STREAM &amp; TELEMETRY INTERFACE
        </text>
        <text x="414" y="63" font-size="12.5" font-weight="700" fill="var(--ce-ink)">Cursor-Resumable, Never Blocking</text>
        <text x="414" y="83" font-size="10.5" fill="var(--ce-body)">• Default: local SSE dashboard + read-only CLI/MCP</text>
        <text x="414" y="100" font-size="10.5" fill="var(--ce-body)">• Alternatives: WebSockets, Kafka/NATS, OTel, TUI</text>
        <text x="414" y="117" font-size="10.5" fill="var(--ce-body)">• Async remote probes; fast degraded local status</text>

        {/* One-way non-blocking arrow from Loops -> Observability */}
        <line x1="362" y1="77" x2="396" y2="77" stroke="var(--ce-purple)" stroke-width="1.8" marker-end="url(#fp-arrow-accent)" />

        {/* Middle: External Supervision & Fail-Closed Upgrade Interlock */}
        <rect x="16" y="160" width="728" height="92" rx="12" fill="var(--ce-warn-soft)" stroke="var(--ce-warn-border)" stroke-width="1.5" />
        <text x="32" y="183" font-size="10" font-weight="700" fill="var(--ce-warn)" font-family="var(--font-mono)">
          SUPERVISION &amp; UPGRADE INTERFACE (E.G. LAUNCHD / SYSTEMD / K8S; NEVER SELF-RESTARTING)
        </text>

        <rect x="32" y="196" width="154" height="42" rx="7" fill="var(--ce-page)" stroke="var(--ce-border-strong)" />
        <text x="109" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ce-ink)">1. Drain All Repos</text>
        <text x="109" y="229" text-anchor="middle" font-size="9.5" fill="var(--ce-body)">Block if unconfirmed</text>

        <line x1="186" y1="217" x2="208" y2="217" stroke="var(--ce-warn)" stroke-width="1.6" marker-end="url(#fp-arrow-warn)" />

        <rect x="210" y="196" width="154" height="42" rx="7" fill="var(--ce-page)" stroke="var(--ce-border-strong)" />
        <text x="287" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ce-ink)">2. Install &amp; Selfcheck</text>
        <text x="287" y="229" text-anchor="middle" font-size="9.5" fill="var(--ce-body)">Throwaway repo proof</text>

        <line x1="364" y1="217" x2="386" y2="217" stroke="var(--ce-warn)" stroke-width="1.6" marker-end="url(#fp-arrow-warn)" />

        <rect x="388" y="196" width="154" height="42" rx="7" fill="var(--ce-page)" stroke="var(--ce-border-strong)" />
        <text x="465" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ce-ink)">3. Reload Supervisor</text>
        <text x="465" y="229" text-anchor="middle" font-size="9.5" fill="var(--ce-body)">Verify live version</text>

        <line x1="542" y1="217" x2="564" y2="217" stroke="var(--ce-success)" stroke-width="1.6" marker-end="url(#fp-arrow-success)" />

        <rect x="566" y="196" width="162" height="42" rx="7" fill="var(--ce-success-soft)" stroke="var(--ce-success-border)" />
        <text x="647" y="214" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ce-success)">4. Fail-Closed Ready</text>
        <text x="647" y="229" text-anchor="middle" font-size="9.5" fill="var(--ce-body)">New land or roll back</text>

        {/* Bottom Foundation: Adversarial Proof Suite */}
        <rect x="16" y="274" width="728" height="72" rx="12" fill="var(--ce-success-soft)" stroke="var(--ce-success-border)" stroke-width="1.6" />
        <text x="32" y="298" font-size="10.5" font-weight="700" fill="var(--ce-success)" font-family="var(--font-mono)">
          ADVERSARIAL PROOF SUITE (REQUIRED BEFORE TRUSTING UNATTENDED RUNS)
        </text>
        <text x="32" y="319" font-size="11" fill="var(--ce-body)">
          Abrupt process-group exit • Crash failpoints at commit/land/rollback • Finite-state scheduler liveness
        </text>
        <text x="32" y="336" font-size="11" fill="var(--ce-body)">
          Fail-closed review parsing &amp; backtest corpus • Culprit-only rollback • CAS lease races • End-to-end selfcheck
        </text>
      </svg>
    </DiagramFrame>
  );
}
