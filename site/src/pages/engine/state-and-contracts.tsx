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
          Split state across three explicit interfaces: a <strong>durable intent and provenance interface</strong> for authoritative truth, a <strong>local ledger and evidence interface</strong> for fast coordination (leases, retries, approvals, and budgets) on one machine, and an <strong>isolated workspace interface</strong> where agents can do messy work and be discarded cleanly. Throughout this guide, Git, Markdown files, SQLite, and local run directories appear as a suggested zero-infrastructure default adapter, while any database, object store, or sandbox runtime that satisfies the interface works just as well.
        </p>

        <StatePlanesDiagram />
      </Section>

      <Section id="one-way-state-flow">
        <h2>One-Way State Flow</h2>
        <p>
          State moves in one direction, similar to Redux with side effects in sagas, paired with a Kubernetes-style reconciliation pass so the engine picks up edits people make or commits that arrive from <code>git pull</code> outside the loop.
        </p>
        <ul>
          <li><strong>Keep each kind of truth in one place.</strong> Durable intent and landing provenance, such as goal files and commit trailers, are the source of truth. The operational ledger just tracks what the engine is currently doing, so you can delete it and rebuild it from durable state at any time.</li>
          <li><strong>Reconcile on every tick before scheduling.</strong> Because people edit goals and pull commits outside the loop, each tick brings the ledger back in line with durable intent and Git history before deciding what to run next instead of waiting for a restart.</li>
          <li><strong>Change state only through actions.</strong> Approve, reject, retry, dismiss, pause, and drain each write one small atomic transition or control record for the next tick to apply, so neither the CLI nor a dashboard reaches directly into a running worker.</li>
          <li><strong>Run effects at the edges and write results back through fences.</strong> Agent sessions, checks, review, push and pull, and post-land hooks all run as isolated effects, and their results enter state only through a fenced transition so a stale worker cannot overwrite newer state.</li>
          <li><strong>Treat every view as a projection.</strong> Scheduling input, <code>status</code>, and dashboards only read state and never mutate it. When you click a button in a dashboard, it posts an action and waits for the next authoritative snapshot.</li>
        </ul>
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
          Treat the <strong>content hash of a goal’s behavioral fields</strong> as the immutable contract identifier for any running attempt, binding intent and landing authorization to a single version. In the example below, intent lives in <code>ambitionId</code>, <code>title</code>, <code>body</code>, <code>scope</code>, <code>acceptance</code>, and <code>nonGoals</code>, while the remaining fields specify how the work is run, checked, and approved. Any edit that changes accepted behavior or authorization must invalidate or revalidate in-flight work. Keep pure queue ordering like priority out of the hash so reprioritizing a queue never invalidates healthy attempts, and recheck prerequisites and live trusted policy before landing.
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
              Treat every sentence in a contract as a requirement that both the builder and the reviewer will enforce. Leave operating hints like file-size targets or provider workarounds out of the body unless they are real acceptance criteria, and make sure each rule only applies to the case you mean. For example, putting a byte-size hint in a goal body kept a working candidate from landing for eight rounds, and an unscoped provider workaround ended up enforced against the wrong provider.
            </p>
            <p>
              Keep transient runtime noise (retry counts, worker PIDs, timestamps, and active lease holders) out of the contract store. Storing mutable runtime churn inside shared intent files creates merge conflicts and hides real requirement changes.
            </p>
          </div>
        </details>
      </Section>

      <Section id="contract-example">
        <h2>One Goal, One Attempt, One Landing</h2>
        <p>
          To make this concrete, here is how one goal, its contract hash, an attempt, and a landing record fit together. The sample goal is <code>{'{ id: "greet", priority: 1, dependsOn: [], contract: [...] }'}</code>, where the ID is the stable key paired with the hash rather than part of the hashed payload. This adapter’s ordered contract fields are:
        </p>
        <pre><code>[version, ambitionId, title, body, scope, acceptance, nonGoals, contentKind, approval, executor, command, metric]</code></pre>
        <p>
          Here <code>version</code> is <code>engine-contract-v1</code>, and <code>ambitionId</code>, <code>title</code>, and <code>body</code> are strings. <code>scope</code> is an array of allowed repo-relative paths, and <code>acceptance</code> and <code>nonGoals</code> are arrays of strings. <code>contentKind</code> is <code>code|prose</code>, <code>approval</code> is <code>none|human</code> at landing (separate from goal admission), and <code>executor</code> is <code>agent|command</code>. <code>command</code> is a nonempty string for the command executor and <code>null</code> otherwise, and <code>metric</code> is either <code>null</code> or <code>[command, better]</code> with a nonempty command and <code>higher|lower</code> direction. Reject unknown values instead of guessing.
        </p>
        <pre><code>{'["engine-contract-v1","bootstrap","Return hello","Make greet return hello.",["greet"],["./check passes"],["No CLI changes"],"code","none","agent",null,["./metric","higher"]]'}</code></pre>
        <p>
          Hash canonical JSON (RFC 8785) as UTF-8 bytes with SHA-256, with no BOM or trailing newline. This line hashes to <code>41f2af5384943d176007d44cc3c4700d8b8ddb317d72484d23bfd44f9947eda9</code>. Below, <code>H</code> is <code>engine-contract-v1:</code> followed by that digest, and <code>B</code> is the recorded base commit. Flipping the metric direction changes the digest, while changing only <code>priority</code> does not. Independent engines can pick another encoding, though peers sharing persisted state must use compatible encodings or migrate explicitly without losing the link to prior proofs and landings.
        </p>
        <pre><code>{`Attempt: { id: "a1", target: "fixture:engine-demo", goalId: "greet", contractHash: H, baseSha: B, generation: "g1", fence: 1, phase: "review", evidenceRef: "runs/a1/" }
Landing: { goalId: "greet", contractHash: H, attemptId: "a1", ambitionId: "bootstrap" }`}</code></pre>
        <p>
          Write that landing record into durable history (for example as Git commit trailers) and identify completed work by both the goal ID and contract hash in target history, never by goal ID alone.
        </p>
      </Section>

      <Section id="worktrees-and-trailers">
        <h2>Workspace Isolation &amp; Durable Landing Provenance</h2>
        <p>
          Never let an autonomous builder edit a human’s primary checkout. Behind your <strong>Workspace Isolation interface</strong>, start each attempt in a fresh workspace at the current target commit with safely staged project dependencies (such as read-only mounts or copy-on-write copies) and preserved symlinks in Git tree snapshots so real offline builds and tests work, then discard the workspace when the attempt ends. Keep in mind that a disposable Git worktree only gives you a clean starting tree, not a security boundary; use an OS sandbox or isolated worker as described in <a href="/engine/verification-and-landing#builder-tools">the builder tools section</a>.
        </p>
        <p>
          Behind your <strong>Landing Provenance interface</strong>, attach an atomic provenance record to every landed change naming the goal ID, exact contract hash, attempt ID, and originating ambition or discovery hypothesis. The suggested default adapter is plain <code>Key: value</code> Git commit trailers on the target branch; teams using external release systems can implement the same interface with a durable deployment ledger keyed to commit SHAs.
        </p>

        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">Why atomic provenance beats status files</h3>
            <p>
              A separate mutable status file drifts from reality after a revert, cherry-pick, or crash. Stamping engine landings and engine rollbacks directly onto commits means history itself shows which contract landed and whether the engine later removed it.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Rebuilding from scratch after a wipe</h3>
            <p>
              If you delete the entire local ledger and restart, replay only trusted landing and rollback records reachable in target history. Because plain Git author and trailer text cannot authenticate themselves, either explicitly trust repository-authorized writers not to forge reserved controller records or use an adapter that authenticates them independently. Only an explicit trusted <code>{'Rollback-Of: <landing-sha>'}</code> reconstructs a rollback charge and removes that exact landing (not every landing for the contract), requeuing still-current eligible work that has no live landing. History cannot recover live leases, approvals, other retry history, or provider spend, so invalidate unsupported approvals and either recover usage from durable records or wait out the budget window before admitting new model calls.
            </p>
            <p>
              <strong>A human revert is steering, not engine rollback.</strong> After a wipe, a human <code>git revert</code> without a trusted <code>Rollback-Of</code> trailer leaves the original landing live for replay purposes, so the contract stays done with no requeue or rollback charge. Never infer rollback from the diff. To pursue the change again, create a new goal or make a behavioral edit that produces a new contract hash; a priority-only edit does not reopen the work.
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
          Because prompts, diffs, and command output often carry sensitive context, treat raw evidence as private by default. Store it in controller-owned, repository-scoped storage with authorized readers and a retention limit, never collect credential values or dump environment variables, and expose sanitized summaries instead of raw prompts, diffs, or logs in broader status views and exports. Redaction is imperfect and never replaces real access control.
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
          Give every lease acquisition a strictly increasing per-goal integer fence (token 41 for Attempt 1, token 42 for Attempt 2) scoped to a ledger generation. At every attempt mutation and promotion, compare the attempt’s <code>(ledger generation, per-goal fence)</code> against the authoritative current tuple inside the same transaction or promotion critical section, and reject any mismatch atomically even when the numeric fences match. After a ledger wipe, initialize a fresh, never-reused generation before accepting attempt operations so a waking worker from before the wipe can never collide with a new attempt carrying the same number.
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
