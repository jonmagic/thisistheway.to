import { EngineLayout } from "@/layouts/EngineLayout";
import { Section } from "@/components/content/Section";
import { StatePlanesDiagram } from "@/components/diagrams/ContinuousDiagrams";

export function StateAndContractsPage() {
  return (
    <EngineLayout title="1. State, Contracts & Storage Interfaces">
      <header class="ce-intro">
        <p class="ce-eyebrow">Chapter 01 • Durable Foundations &amp; Storage Interfaces</p>
        <h1>State, Contracts &amp; Storage Interfaces</h1>
        <p>
          A coding agent’s context window is working memory, not a database. Before automating a single retry or parallel worker, put intent, landing provenance, active ownership, raw evidence, and workspace isolation behind explicit interfaces outside the chat window.
        </p>
      </header>

      <Section id="why-context-fails">
        <h2>Why Context Windows Are Ephemeral (and Where the Interfaces Go)</h2>
        <p>
          In an interactive chat, keeping requirements, progress notes, and decisions inside the conversation feels convenient. Once an engine runs continuously across retries, machine restarts, or parallel workers, chat memory breaks down. Context windows fill up, compact, or vanish when a process crashes. Two workers cannot safely share a chat transcript, and a human cannot revise a requirement mid-flight by editing a message from forty minutes ago.
        </p>
        <p>
          Split state across three explicit interfaces: a <strong>durable intent and provenance interface</strong> for authoritative truth, a <strong>reconstructible local ledger and evidence interface</strong> for fast coordination on one machine, and an <strong>isolated workspace interface</strong> where agents can do messy work and be discarded cleanly. Throughout this guide, Git, Markdown files, SQLite, and local run directories appear as a suggested zero-infrastructure default adapter, while any database, object store, or sandbox runtime that satisfies the interface works just as well.
        </p>

        <StatePlanesDiagram />
      </Section>

      <Section id="goal-contracts">
        <h2>Zoomed-Out Ambitions vs. Content-Hashed Goal Contracts</h2>
        <p>
          Separate long-term direction from executable work items inside your <strong>Goal &amp; Ambition Store interface</strong> (suggested default adapter: Markdown files checked into Git; alternatives: Postgres, a document store, or an issue tracker):
        </p>
        <ul>
          <li>
            <strong>Ambition stays zoomed out.</strong> Record the problem being solved, who benefits, end-state success criteria, architectural constraints, and explicit stop conditions. Ordinary goal authoring and automated planning should never edit the active ambition document.
          </li>
          <li>
            <strong>Goals stay zoomed in.</strong> Each goal describes one small, independently verifiable change: observable behavior, explicit non-goals, prerequisites, risk or approval policy, optional metric, and acceptance checks.
          </li>
        </ul>
        <p>
          Hash a canonical encoding of the goal's behavioral fields: title, body, separately stored acceptance criteria, non-goals and content kind, approval policy, executor, check command, and metric. Exclude scheduling hints such as priority, dependency ordering, or retry budget. Store the goal ID, contract hash, target, base SHA, fence, phase and evidence reference on every attempt. Recognize completed work by the goal and its contract hash, not the goal ID alone.
        </p>

        <div class="ce-failure-box">
          <p class="ce-box-label">Failure Mode Prevented: Stale Work &amp; Outdated Feedback</p>
          <p>
            Suppose a worker starts a goal, and five minutes later you edit the contract or delete the goal outright. Without contract hashing and lifecycle reconciliation, the worker finishes the outdated spec and lands stale code or keeps replaying review notes from the old contract. Check live contracts continuously: if a goal is deleted mid-flight, abort the worker and free its slot immediately; if its content hash changes, mark the running attempt <strong>superseded</strong>, clear stale review feedback tied to the old contract, and start fresh against the new hash. Reconcile dependency graphs (unknown, cyclic, or restored prerequisites) in one deterministic, order-independent pass.
          </p>
        </div>

        <details class="ce-disclosure">
          <summary>What belongs in a goal contract vs. what stays out?</summary>
          <div class="ce-disclosure-body">
            <p>
              Include what must be true when the goal finishes: the observable behavior, scope boundaries, explicit non-goals, prerequisites, and the verification check or target metric.
            </p>
            <p>
              Keep transient runtime noise (retry counts, worker PIDs, timestamps, and active lease holders) out of the contract store. Storing mutable runtime churn inside shared intent files creates merge conflicts and hides real requirement changes.
            </p>
          </div>
        </details>
      </Section>

      <Section id="worktrees-and-trailers">
        <h2>Workspace Isolation &amp; Durable Landing Provenance</h2>
        <p>
          Never let a builder edit a human checkout. Start each attempt at the current target commit with read-only project dependencies, then discard the workspace when the attempt ends. A disposable Git worktree provides the starting tree, not the security boundary. Use an OS sandbox or isolated worker as described in <a href="/engine/verification-and-landing#builder-tools">the builder tools section</a>.
        </p>
        <p>
          Behind your <strong>Landing Provenance interface</strong>, attach an atomic provenance record to every landed change naming the goal ID, exact contract hash, attempt ID, and originating ambition or discovery hypothesis. The suggested default adapter is plain <code>Key: value</code> Git commit trailers on the target branch; teams using external release systems can implement the same interface with a durable deployment ledger keyed to commit SHAs.
        </p>

        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">Why atomic provenance beats status files</h3>
            <p>
              A separate mutable status file drifts from reality after a revert, cherry-pick, or crash. Provenance tied directly to the landed commit travels with history: if the commit is on the branch, the contract landed; if it was reverted, history shows that too.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Rebuilding from scratch after a wipe</h3>
            <p>
              After a ledger wipe, recover landed and reverted contracts from target-branch history. That history cannot recover live leases, approvals, retries or provider spend. Fence out old workers, invalidate unsupported approvals, and recover recorded usage or wait out the budget window before admitting more model work.
            </p>
          </div>
        </div>
      </Section>

      <Section id="evidence-and-ledger">
        <h2>Raw Evidence, Local Ledger Fencing &amp; Degraded Local Status</h2>
        <p>
          Behind your <strong>Evidence &amp; Telemetry interface</strong>, write raw append-only artifacts for every attempt outside source control: the exact contract snapshot, prompt, tool and event stream, full diff, verbatim stdout/stderr from every check, review verdict, and which model profile and reasoning effort ran. Local run directories with JSONL logs are the simplest default adapter; object storage or log pipelines implement the same interface. Never rely on an agent’s summary alone when raw logs give humans and retry passes ground truth.
        </p>
        <p>
          Alongside raw evidence, keep a small <strong>Local Operational Ledger interface</strong> (suggested default adapter: embedded SQLite in WAL mode; alternative: Postgres or another transactional store). Keep the responsibility split razor-sharp:
        </p>

        <table>
          <thead>
            <tr>
              <th>Concern</th>
              <th>Durable Intent &amp; Provenance Interface</th>
              <th>Local Operational Ledger Interface</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ambition &amp; goal contracts</td>
              <td>Authoritative (e.g. Markdown in Git, or DB)</td>
              <td>Cached index + behavioral content hash</td>
            </tr>
            <tr>
              <td>Did a contract land?</td>
              <td>Authoritative (e.g. commit trailers, or release ledger)</td>
              <td>Derived mirror rebuilt on startup</td>
            </tr>
            <tr>
              <td>Active attempt ownership</td>
              <td>Distributed CAS lease interface (Ch. 5)</td>
              <td>Authoritative local lease + expiry</td>
            </tr>
            <tr>
              <td>Stale-writer protection</td>
              <td>Re-check live contract hash at landing</td>
              <td>Strictly increasing monotonic fencing token</td>
            </tr>
            <tr>
              <td>Retries, budgets, parked approvals &amp; evidence</td>
              <td>Never committed to source branch</td>
              <td>Authoritative local operational history</td>
            </tr>
          </tbody>
        </table>

        <h3>Monotonic Fencing Tokens</h3>
        <p>
          Give every lease acquisition a strictly increasing integer (token 41 for Attempt 1, token 42 for Attempt 2). Every ledger update and landing step must prove its token is still the highest issued for that goal so a waking, expired worker cannot apply late stale writes.
        </p>

        <aside class="ce-info-box">
          <p class="ce-box-label">Operational Portability &amp; Stalled-VCS Resilience</p>
          <p>
            <strong>Ban hardcoded local paths.</strong> When a project references a sibling repository or external specification, resolve it read-only through relative paths or configured environment variables rather than machine-specific absolute paths.
          </p>
          <p>
            <strong>Serve degraded local status when your VCS stalls.</strong> Validate trusted repository metadata directly from disk and let your status command report recorded tasks, decisions, and leases from the local ledger even if your local VCS binary or remote network calls stall.
          </p>
        </aside>
      </Section>

      <div class="ce-checkpoint">
        <p class="ce-box-label">Invariants &amp; Adversarial Proof Checklist</p>
        <ul>
          <li>Terminate the engine mid-run, delete the entire local ledger, restart it, and verify it reconstructs every landed goal from durable provenance without re-running finished work.</li>
          <li>Edit a goal’s behavioral text mid-flight and prove the running attempt is rejected as superseded and its old review feedback is cleared; change only its priority or retry budget and prove healthy in-flight work is not invalidated.</li>
          <li>Delete a goal while a worker is active and verify the worker aborts promptly and frees its slot.</li>
          <li>Present an expired lease with an older fencing token to both ledger writes and the landing critical section, and prove it is refused deterministically.</li>
          <li>Simulate a stalled VCS binary and verify local status returns recorded decisions and leases within a strict timeout instead of blocking.</li>
        </ul>
      </div>
    </EngineLayout>
  );
}
