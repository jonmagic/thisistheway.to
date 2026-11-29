import { EngineLayout, ENGINE_CHAPTERS } from "@/layouts/EngineLayout";
import { Section } from "@/components/content/Section";
import { OverviewArchitectureDiagram } from "@/components/diagrams/ContinuousDiagrams";

export function EngineIndex() {
  return (
    <EngineLayout title="Build a Continuous Software Engine" isOverview>
      <header class="ce-intro">
        <p class="ce-eyebrow">Conceptual Architecture Guide</p>
        <h1>How to Build Your Own Continuous Software Engine</h1>
        <p>
          Stop trying to make an AI finish a giant task in one great prompt. Build a deterministic engine around coding agents so your repositories make continuous, verified progress while you focus on direction, outcomes, and taste.
        </p>
        <p>
          For the story of the repeated attempts and lessons that led to this guide, read{" "}
          <a href="https://jonmagic.com/posts/building-a-continuous-software-engine-the-hard-way/">
            Building a Continuous Software Engine the Hard Way
          </a>
          .
        </p>
      </header>

      <aside class="ce-info-box">
        <p class="ce-box-label">Building With a Coding Agent</p>
        <p>
          Give an agent{" "}
          <a href="/engine/llms-full.txt" onClick={(event) => event.stopPropagation()}>
            llms-full.txt
          </a>{" "}
          and say “Build an engine in LANGUAGE.” (Name a target repository too if you already have one in mind.) Ask it to start with the local fixture and show each milestone’s exit proof before moving on. The guide defines the proofs to pass; it does not claim an engine already passed them.
        </p>
      </aside>

      <Section id="the-shift">
        <h2>From Prompting to Building an Engine</h2>
        <p>
          Most engineers move through three stages when working with coding models. Each stage moves reliability out of fragile, one-off chats and into durable software you can inspect, test, and trust.
        </p>

        <div class="ce-shift-strip">
          <div class="ce-shift-card">
            <span class="ce-shift-era">Stage 1</span>
            <h3>Prompt Engineering</h3>
            <p>Craft a better single message and hope the model produces working code in one shot.</p>
          </div>
          <div class="ce-shift-card">
            <span class="ce-shift-era">Stage 2</span>
            <h3>Agent Engineering</h3>
            <p>Give the model tools in a chat loop and supervise it step by step until one task finishes.</p>
          </div>
          <div class="ce-shift-card ce-shift-active">
            <span class="ce-shift-era">Stage 3</span>
            <h3>Engine Architecture</h3>
            <p>Wrap fresh agent sessions inside deterministic state, verification, self-stewardship, discovery, and supervision primitives.</p>
          </div>
        </div>

        <p>
          Why call it an <strong>engine</strong> instead of a factory? A factory optimizes for stamping out identical copies of the same widget. Software work is the opposite: every bug fix, vertical feature, refactor, and experiment is unique. You want the consistency, speed, and safety of a reliable machine without pretending software development is an assembly line.
        </p>
        <p>
          <strong>Making an AI system more autonomous requires making the loop around it less magical and more boring.</strong> Coding agents excel at reading a codebase, implementing a focused change, and diagnosing a failing test. They are unreliable as their own scheduler, lock manager, process supervisor, or sole judge of their own work. Deterministic code owns the loop, budgets, leases, and hard checks, while judging intent belongs to a fresh-context independent reviewer or a human.
        </p>
        <p>
          This guide defines the core primitives, pluggable interfaces, and adversarial proof obligations of a continuous software engine without tying you to a single language, model vendor, database, or host. Scan this overview to grasp the whole machine, follow the build order below so each layer is proven before you add the next, and work through the six chapters to understand what breaks in multi-day unattended runs.
        </p>
      </Section>

      <Section id="build-order">
        <h2>Build in This Order</h2>
        <p>
          Trying to build the planner, multi-repo sync, and fleet supervision on day one hides basic bugs in landing and crash recovery. Keep the requested language, and keep the requested target if one was specified. If no target repository was named, start with the disposable local fixture and the engine’s own repository for self-hosting, and use other targets only with explicit authorization. Store the engine source repo, target branch, authorized providers and limits, and check commands as separate settings, and stay in disposable local repositories until you have permission to use a real target, credentials, or remote.
        </p>
        <ol>
          <li>
            <strong>Land one contract locally.</strong> Start with fixture builder and reviewer adapters running against real Git and real checks. Prove a passing goal lands once, a bad verdict never advances the branch, and a crash or ledger wipe does not repeat the landing. Expose <code>run</code>, <code>status</code>, and a credential-free <code>selfcheck</code>.
          </li>
          <li>
            <strong>Replace the fixture with <a href="/engine/verification-and-landing#builder-tools">a tool-using builder</a>.</strong> Prove the builder can read, edit, and run tests inside its workspace, and that it cannot write outside that boundary, alter verification policy, or leave child processes running. Land one real change to the engine through its normal entry point and independent review.
          </li>
          <li>
            <strong>Keep one repository moving.</strong> Add the durable scheduler, bounded planner, approval parking, recovery, and budgets. Prove the planner advances the approved ambition after the seed queue drains and that unrelated work keeps moving around parked goals. Inject an engine regression and a broken tip with no safe rollback, proving culprit-only charging in the first case and repair-only admission in the second. Restart mid-run and show what wakes next. Pass the single-repo paths in proof rows 1–7 before handing off.
          </li>
          <li>
            <strong>Run on a second repository and with a peer.</strong> Point the same executable at a second repository with its own config, checks, and state. Prove a peer race produces one landing, sync preserves human work, and consumer artifacts stay current (proof row 8). A language port does not count as a second-repo proof.
          </li>
          <li>
            <strong>Operate and finish.</strong> Add resumable events, bounded operator views, discovery, and fleet supervision. Prove status stays responsive through stalled probes, upgrades fail closed, and the engine meets the <a href="/engine/fleet-and-proof#readiness">final readiness bar</a>.
          </li>
        </ol>
        <h3>Hand Off the Work, Not the Authority</h3>
        <p>
          Landing one self-hosted change is an early proof, not handoff. Wait until step 3 passes, including the human-approved reviewer quality baseline. When you hand off, give the operator the verified commit, the <code>run</code>, <code>status</code>, <code>drain</code>, and <code>selfcheck</code> commands, where evidence lives, and any known limits. If authorized, the engine can continue steps 4–5 under the same ambition. If a proof is missing, hold off on handoff and keep unrelated authorized bootstrap work moving.
        </p>
        <p>
          Keep the operator-approved objective, current milestone, exit proof, and remaining gaps in version control. Seed one small goal for the next missing proof and let the planner propose the next step when the queue drains. Never let a worker replace or restart its own running engine, and stop once the readiness proofs pass and the ambition is satisfied. Changing the language, target, providers, or direction always requires human approval, and hitting a blocker is never a reason to change scope.
        </p>
      </Section>

      <Section id="first-run">
        <h2>First Run: A Local Fixture</h2>
        <p>
          Before spending tokens or touching a real branch, prove the core loop against a tiny local repo with no credentials or network access. Below is one possible <code>engine.json</code> (always read settings from a trusted source, never from a candidate’s working tree). Have your implementation agent write and commit four executable fixture files on <code>engine-demo</code> since the guide does not ship them: <code>greet</code> prints <code>bye</code> with no arguments and <code>version</code> with any argument, <code>check</code> fails unless <code>./greet</code> prints <code>hello</code>, <code>health</code> asserts <code>./greet --version</code> prints <code>version</code> and passes on the seed, and <code>metric</code> prints 1 if <code>./check</code> succeeds or 0 otherwise while exiting zero either way. The fixture builder changes only the no-argument output.
        </p>
        <pre><code>{`{
  "branch": "engine-demo",
  "checks": ["./check"],
  "healthChecks": ["./health"],
  "protectedPaths": ["engine.json", "goals/**", "check", "health", "metric"],
  "limits": { "attemptSeconds": 60, "maxAttempts": 3 },
  "models": { "code": "fixture-builder", "review": "fixture-reviewer" }
}`}</code></pre>
        <p>
          Run <code>engine selfcheck</code> with credentials unset and network off. It creates throwaway repos with <a href="/engine/state-and-contracts#contract-example">the greet contract</a>, verifies that <code>check</code> initially fails, and runs fixture providers through the real loop. Exit zero only if a valid accept advances the ref once, an incomplete verdict (<code>{'{"accept":true}'}</code>) leaves the ref unchanged, and both a crash after ref advance before ledger update and a ledger wipe replay without rebuilding or landing again. Example status lines look like <code>greet landed; evidence runs/a1/</code> or <code>greet rejected: malformed verdict; evidence runs/a2/</code>, and authorized readers can inspect those runs directly. This fixture proves the basic loop works, and it is not a substitute for the live tool-use or readiness proofs.
        </p>
      </Section>

      <Section id="core-ethos">
        <h2>Core Ethos</h2>
        <p>
          Every architectural choice in this guide flows from six principles. When you hit a design tradeoff while building your own engine, come back to these six rules.
        </p>

        <ol class="ce-ethos-list">
          <li>
            <div>
              <strong>The deterministic orchestrator owns the loop.</strong>
              Ordinary software controls state transitions, leases, rolling budgets, timeouts, retries, and landing. Coding agents perform bounded creative and analytical work inside that shell.
            </div>
          </li>
          <li>
            <div>
              <strong>Design for failure first, then prove it adversarially.</strong>
              Expect stuck subprocesses, dropped networks, host-load spikes, model oscillation, and ambiguous remote writes. Happy-path unit tests are not proof; crash-boundary and fault-injection tests are.
            </div>
          </li>
          <li>
            <div>
              <strong>Non-blocking over blocking.</strong>
              Waiting for human approval, an offline network, a flaky dependency, or a slow telemetry probe must never freeze unrelated ready work or tie up a worker slot.
            </div>
          </li>
          <li>
            <div>
              <strong>Zoomed-out ambition, zoomed-in goals.</strong>
              Keep ambitions focused on user and business outcomes with explicit stop rules, and keep goals small, concrete, and independently verifiable so changes land cleanly and isolate blame.
            </div>
          </li>
          <li>
            <div>
              <strong>Durable external state behind explicit interfaces.</strong>
              Treat every agent context window as disposable RAM. Keep intent, contracts, landing provenance, leases, and telemetry behind narrow interfaces. Git, SQLite, and plain files make a zero-infrastructure default adapter, and databases or hosted services can implement any interface.
            </div>
          </li>
          <li>
            <div>
              <strong>Approachable, human-readable evidence and bounded attention.</strong>
              Store raw command logs, diffs, review verdicts, and rollback reasons with a direct link for authorized readers so an engineer can verify ground truth in thirty seconds, and cap human triage queues so the engine never dumps dozens of stale decisions on a person.
            </div>
          </li>
        </ol>
      </Section>

      <Section id="architecture">
        <h2>How the Engine Runs</h2>
        <p>
          The engine is a boring deterministic core surrounded by pluggable interfaces and adapters. Durable intent and landing provenance survive any local wipe, while a local ledger tracks active leases, retries, approvals, and rolling budgets (operational state you lose on a wipe even though completed landings recover from provenance). Fresh agent sessions execute small contracts inside isolated workspaces, and broad direction flows through just-in-time decomposition, tiered admission, native self-stewardship, and stagnation-gated ambition discovery so bounded work compounds autonomously while high-risk boundaries pause cleanly for human judgment.
        </p>

        <OverviewArchitectureDiagram />

        <details class="ce-disclosure">
          <summary>Why not let one long-lived agent session run the whole loop?</summary>
          <div class="ce-disclosure-body">
            <p>
              Long-lived chat sessions accumulate stale assumptions, silently drift from edited requirements, and lose track of background processes when a context window compacts or a client disconnects. Worse, the same session that wrote a shortcut is primed to rationalize that shortcut during self-review.
            </p>
            <p>
              When a deterministic orchestrator fires up short-lived, single-purpose sessions in fresh sandboxes, every attempt starts clean, every failure leaves inspectable raw evidence on disk, and every judgment happens with zero attachment to how hard the builder tried.
            </p>
          </div>
        </details>
      </Section>

      <Section id="interfaces-map">
        <h2>Explicit Interfaces vs. Suggested Adapters</h2>
        <p>
          A common mistake when building an engine is hard-wiring Git CLI calls, one SQLite schema, one model SDK, one ticket tracker, or one transport directly into the scheduler. Keep those concerns behind narrow interfaces so concrete adapters remain swappable. Each row below defines the invariant your core relies on, a pragmatic low-friction default adapter, and interchangeable alternatives.
        </p>

        <table>
          <thead>
            <tr>
              <th>Interface</th>
              <th>Required Invariant</th>
              <th>Suggested Default Adapter</th>
              <th>Valid Alternatives</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Goal &amp; Ambition Store</strong></td>
              <td>Immutable content-hashed goal contracts; zoomed-out ambition; isolated discovery candidates</td>
              <td>Markdown files in Git + non-branch Git ref for candidates</td>
              <td>Postgres, document store, or issue tracker with content hashing</td>
            </tr>
            <tr>
              <td><strong>Landing Provenance</strong></td>
              <td>Durable mapping of landed goal, contract hash, attempt, and ambition ID to commit</td>
              <td>Structured Git commit trailers on target branch</td>
              <td>External release ledger keyed to commit SHAs</td>
            </tr>
            <tr>
              <td><strong>Local Ledger &amp; Fencing</strong></td>
              <td>Atomic leases with monotonic fences, retry history, and rolling budgets; completed landings recover from provenance</td>
              <td>Embedded SQLite in WAL mode</td>
              <td>Postgres or any transactional store with CAS updates</td>
            </tr>
            <tr>
              <td><strong>Workspace Isolation</strong></td>
              <td>Clean per-attempt sandbox that never mutates a human checkout or another worker</td>
              <td>Disposable Git worktree inside an OS sandbox</td>
              <td>Ephemeral containers, microVMs, cloud sandboxes, or CoW clones</td>
            </tr>
            <tr>
              <td><strong>Evidence &amp; Telemetry</strong></td>
              <td>Append-only raw run artifacts (logs, diffs, verdicts, model metadata) with read-only query tools</td>
              <td>Plain run directories + JSONL + read-only CLI/MCP</td>
              <td>Object storage (S3/GCS), log pipelines, or analytics warehouse</td>
            </tr>
            <tr>
              <td><strong>Execution &amp; Model Routing</strong></td>
              <td>Role and content-kind profiles (<code>code</code>, <code>prose</code>, <code>review</code>, <code>planner</code>, <code>judge</code>) with fallbacks; read-only roles refuse writes</td>
              <td>Coding-agent SDK sessions + deterministic shell commands</td>
              <td>Direct model API adapters, alternate harnesses, or remote runners</td>
            </tr>
            <tr>
              <td><strong>Process Watchdog</strong></td>
              <td>Isolated process tree terminated cleanly on timeout, livelock, or abrupt orchestrator exit</td>
              <td>Detached POSIX process group (<code>setsid</code> + parent-exit pipe)</td>
              <td>OS cgroups, job objects, or container lifecycle termination</td>
            </tr>
            <tr>
              <td><strong>Intake &amp; Approval Transport</strong></td>
              <td>Thin adapters that create contracts, surface capped decisions, and deduplicate callbacks</td>
              <td>CLI + proposal/promotion PRs + local dashboard actions</td>
              <td>Issue trackers, chat ops, RFC folders, or custom web apps</td>
            </tr>
            <tr>
              <td><strong>Distributed Lease &amp; Sync</strong></td>
              <td>Atomic CAS claim leases with TTL, clock-skew margin, and transient retry; non-destructive sync</td>
              <td>Atomic CAS Git refs + in-memory 3-way pull + FF push</td>
              <td>Redis, etcd, DynamoDB, or Postgres locks + merge queues</td>
            </tr>
            <tr>
              <td><strong>Event Stream &amp; Observability</strong></td>
              <td>Cursor-resumable domain event stream and bounded local status that never block workers</td>
              <td>Local HTTP dashboard over SSE + JSONL event log</td>
              <td>WebSockets, Kafka/NATS, OpenTelemetry, webhooks, or TUI</td>
            </tr>
            <tr>
              <td><strong>Fleet Supervision &amp; Upgrade</strong></td>
              <td>External supervisor owns restarts; engine exposes drain, <code>selfcheck</code>, version, and landing readiness</td>
              <td>OS service manager (<code>launchd</code> / <code>systemd</code>) + upgrade CLI</td>
              <td>Kubernetes, Nomad, or container fleet orchestrator</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <Section id="primitives">
        <h2>The Six Core Primitives</h2>
        <p>
          Build these six primitives in order. Each chapter explains the mental model, calls out the pluggable interfaces and concrete failure modes learned from multi-day unattended operation, and ends with adversarial verification criteria.
        </p>

        <ol class="ce-chapter-cards">
          {ENGINE_CHAPTERS.map((chapter) => (
            <li key={chapter.href}>
              <a href={chapter.href} class="ce-chapter-card">
                <span class="ce-chapter-num">Chapter {chapter.num}</span>
                <span class="ce-chapter-title">{chapter.fullTitle} →</span>
                <span class="ce-chapter-desc">{chapter.summary}</span>
              </a>
            </li>
          ))}
        </ol>

        <aside class="ce-info-box">
          <p class="ce-box-label">For Coding Agents</p>
          <p>
            Giving this guide to an agent to build your own implementation? Point it at the complete single-file specification at{" "}
            <a href="/engine/llms-full.txt" onClick={(event) => event.stopPropagation()}>
              /engine/llms-full.txt
            </a>{" "}
            (or the chapter index at{" "}
            <a href="/engine/llms.txt" onClick={(event) => event.stopPropagation()}>
              /engine/llms.txt
            </a>
            ). The full file includes the build order, handoff criteria, operating contracts, and adversarial proof matrix.
          </p>
        </aside>

        <p>
          Looking for how to turn individual agent misses into better instructions, tools, and repo-level gates? Pair this guide with <a href="/ai">Build with AI Agents</a>.
        </p>
      </Section>
    </EngineLayout>
  );
}
