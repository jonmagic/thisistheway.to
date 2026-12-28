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
          This guide explains how the pieces fit together and what can go wrong when the engine runs unattended. The six chapters cover the design and how to test it, without tying you to a language, model vendor, database, or host.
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
              <th>Required behavior</th>
              <th>Suggested default</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Goal &amp; Ambition Store</strong></td>
              <td>Keep the broad ambition separate from routine goal edits. Bind behavior and landing authority to immutable, content-hashed goal contracts. Isolate discovery candidates from active intent.</td>
              <td>Markdown files in Git and a non-branch Git ref for discovery candidates. Alternatives include Postgres, a document store or an issue tracker with immutable content hashing.</td>
            </tr>
            <tr>
              <td><strong>Landing Provenance</strong></td>
              <td>Atomically bind each landed commit to its goal ID, contract hash, attempt ID and ambition ID. Preserve that mapping through a complete local ledger wipe.</td>
              <td>Structured <code>Key: value</code> Git commit trailers on the target branch. Another option is an external release or deployment ledger keyed to commit SHAs.</td>
            </tr>
            <tr>
              <td><strong>Local Ledger &amp; Fencing</strong></td>
              <td>Provide transactional leases with atomic acquisition and strictly increasing per-goal fences scoped to a ledger generation. Track retry history, rolling budgets and parked approvals. Recover completed landings from provenance.</td>
              <td>Embedded SQLite in WAL mode. Alternatives include Postgres or another transactional store with compare-and-swap updates.</td>
            </tr>
            <tr>
              <td><strong>Workspace Isolation</strong></td>
              <td>Give each attempt a clean sandbox at the target commit. Workers can write only inside their own workspace and never modify a human checkout or another worker’s files.</td>
              <td>A disposable Git worktree inside an OS sandbox. Alternatives include ephemeral containers, microVMs, cloud sandboxes or copy-on-write clones on isolated workers.</td>
            </tr>
            <tr>
              <td><strong>Evidence &amp; Telemetry</strong></td>
              <td>Keep raw run artifacts private and append-only. Record the contract snapshot, prompt, tool and event logs, diff, verbatim gate stdout and stderr, review verdict, model and effort. Provide bounded, read-only queries.</td>
              <td>Run directories with JSONL logs and read-only CLI or stdio MCP tools. Alternatives include object storage (S3 or GCS), log pipelines or an analytics warehouse.</td>
            </tr>
            <tr>
              <td><strong>Execution &amp; Model Routing</strong></td>
              <td>Configure independent model profiles by role and content kind (for example, <code>code</code>, <code>prose</code>, <code>review</code> and <code>planner</code>) with optional reasoning effort and ordered cross-provider fallbacks. Read-only roles refuse writes. Continuous Ambition Discovery requires a blind, tool-less <code>judge</code> from a different provider to score anonymized spike evidence. An inconclusive verdict never supports promotion.</td>
              <td>Coding-agent SDK sessions and deterministic shell commands. Alternatives include direct model APIs, other agent harnesses or remote runners.</td>
            </tr>
            <tr>
              <td><strong>Process Watchdog</strong></td>
              <td>Cleanly terminate the entire isolated process tree on completion, timeout, livelock or abrupt orchestrator exit, including <code>SIGKILL</code>. Enforce a bounded clean-exit deadline.</td>
              <td>A detached POSIX process group (<code>setsid</code>) with a parent-exit pipe. Alternatives include OS cgroups, Windows job objects or container lifecycle termination.</td>
            </tr>
            <tr>
              <td><strong>Intake &amp; Approval Transport</strong></td>
              <td>Use thin adapters to create standard contracts, cap the decisions shown to humans, revalidate actions against authoritative state and deduplicate outbound callbacks.</td>
              <td>A CLI, researched proposal and promotion PRs, and authenticated, opt-in local dashboard actions. Alternatives include issue trackers (Jira, Linear or GitHub Issues), Slack commands, RFC folders or custom web apps.</td>
            </tr>
            <tr>
              <td><strong>Distributed Lease &amp; Sync</strong></td>
              <td>Claim leases by atomic compare-and-swap (CAS) with a TTL, periodic heartbeat and clock-skew margin. Retry transient renewals within the TTL. Sync non-destructively and publish only verified fast-forwards.</td>
              <td>Atomic compare-and-swap on non-branch Git refs, in-memory three-way merge pulls and verified fast-forward pushes. Alternatives include conditional locks in Redis, etcd, DynamoDB, Consul or Postgres with hosted merge queues.</td>
            </tr>
            <tr>
              <td><strong>Event Stream &amp; Observability</strong></td>
              <td>Stream domain events with strictly increasing cursors and resume without gaps or reordering. Keep fast, bounded local status independent of remote probes even during outages. Status queries and the stream must never block workers.</td>
              <td>A local HTTP dashboard streaming Server-Sent Events (SSE) and a JSONL event log. Alternatives include WebSockets, Kafka, NATS, OpenTelemetry exporters, webhooks or a terminal UI.</td>
            </tr>
            <tr>
              <td><strong>Fleet Supervision &amp; Upgrade</strong></td>
              <td>An external supervisor owns process lifecycle and restarts. The engine never restarts itself. It exposes <code>drain</code>, <code>selfcheck</code>, the live version, verified tip and post-restart landing progress.</td>
              <td>An OS service manager (<code>launchd</code> or <code>systemd</code>) and an upgrade CLI with interlocks. Alternatives include Kubernetes, Nomad or other container fleet orchestrators.</td>
            </tr>
          </tbody>
        </table>
        <p>A conforming adapter may differ from the suggested default if it preserves all of the interface’s invariants.</p>
      </Section>

      <Section id="primitives">
        <h2>The Six Core Primitives</h2>
        <p>
          Each chapter explains one part of the engine, where it can fail, and how to test it. If you’re ready to build, follow the <a id="build-order" href="/engine/build#build-order">build order</a> and start with the <a id="first-run" href="/engine/build#first-run">local fixture</a>.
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
            Give an agent{" "}
            <a href="/engine/llms-full.txt" onClick={(event) => event.stopPropagation()}>
              /engine/llms-full.txt
            </a>{" "}
            (or the chapter index at{" "}
            <a href="/engine/llms.txt" onClick={(event) => event.stopPropagation()}>
              /engine/llms.txt
            </a>
            ) and say “Build an engine in LANGUAGE.” Name a target repository if you have one in mind. Ask the agent to start with the local fixture and show that each milestone passes its required checks before moving on. Have it run the engine outside its own shell session, either under a service manager or as a detached process, because restarting the agent’s shell stops anything running inside it.
          </p>
        </aside>

        <p>
          Looking for how to turn individual agent misses into better instructions, tools, and repo-level gates? Pair this guide with <a href="/ai">Build with AI Agents</a>.
        </p>
      </Section>
    </EngineLayout>
  );
}
