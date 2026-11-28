import { EngineLayout } from "@/layouts/EngineLayout";
import { Section } from "@/components/content/Section";
import { FleetProofDiagram } from "@/components/diagrams/ContinuousDiagrams";

export function FleetAndProofPage() {
  return (
    <EngineLayout title="6. Fleet Operations, Observability & Proof">
      <header class="ce-intro">
        <p class="ce-eyebrow">Chapter 06 • Production Fleet &amp; Adversarial Proof</p>
        <h1>Fleet Operations, Observability &amp; Proof</h1>
        <p>
          Day-one demos rarely reveal what breaks when one engine runtime operates several repositories around the clock. Keep observability strictly non-blocking behind an explicit event stream interface, make fleet self-upgrades fail closed behind an external supervisor, and judge your engine by an adversarial proof suite rather than happy-path unit tests.
        </p>
      </header>

      <Section id="observability-interface">
        <h2>Non-Blocking Event Stream &amp; Observability Interface</h2>
        <p>
          Running multiple autonomous repositories requires a single place to watch live progress, inspect raw attempt traces, triage capped Needs You decisions, and notice drift (for example, documentation commits crowding out product code). Put live monitoring and telemetry behind an <strong>Event Stream &amp; Observability interface</strong>:
        </p>
        <ul>
          <li>
            <strong>Monotonic, cursor-resumable event projection.</strong> Emit structured domain events (attempt started, gate failed, review verdict, landed, rolled back, escalated, budget shed, upgrade readiness) with strictly increasing sequence cursors so any consumer can disconnect and resume without losing or reordering events.
          </li>
          <li>
            <strong>Suggested default adapter vs. alternatives.</strong> A local HTTP dashboard streaming over <strong>Server-Sent Events (SSE)</strong> paired with JSONL logs and read-only CLI/MCP telemetry tools is a zero-infrastructure adapter. WebSockets, Kafka or NATS topics, OpenTelemetry exporters, webhooks, or a terminal UI can implement the exact same interface without changing a line of orchestrator logic.
          </li>
          <li>
            <strong>Separate opt-in steering controls.</strong> Keep monitoring read-only by default. If your dashboard offers steering actions (retry, dismiss eligible untracked escalations, approve or reject a parked candidate, or save config), put them behind explicit opt-in flags, require authentication, and revalidate every mutation against authoritative state before acting.
          </li>
        </ul>

        <FleetProofDiagram />

        <div class="ce-failure-box">
          <p class="ce-box-label">Failure Mode Prevented: Observability Causing the Outage It Reports</p>
          <p>
            Putting synchronous remote network or VCS queries (such as <code>git ls-remote</code>) inside a frequently polled status or dashboard endpoint causes latency spikes, starves liveness probes, and displays false “0 live” states while workers are healthy. Strictly isolate local read-only ledger status from asynchronous, cached remote probes, enforce per-project fault isolation, and never let telemetry contend with worker dispatch.
          </p>
        </div>

        <h3>Read-Only Telemetry &amp; Development Story</h3>
        <p>
          Expose read-only telemetry tools (CLI or stdio MCP) that serve bounded attempt evidence, friction summaries, and a <strong>development story</strong> breaking down effort, landings, first-try rates, retries, and failures by work category (feature, fix, refactor, docs, harness). Both humans and read-only planners benefit from seeing where time actually goes without granting mutation access.
        </p>
      </Section>

      <Section id="fleet-upgrade-interface">
        <h2>Fleet Supervision &amp; Fail-Closed Upgrade Interlocks</h2>
        <p>
          When your engine improves itself while managing multiple repositories under one shared binary or checkout, upgrading that runtime live is one of the easiest ways to corrupt active work. Separate concerns behind a <strong>Fleet Supervision &amp; Upgrade interface</strong> (suggested default adapter: an OS service manager like <code>launchd</code> or <code>systemd</code> plus an upgrade CLI; alternatives: Kubernetes, Nomad, or container fleet controllers):
        </p>
        <aside class="ce-info-box">
          <p class="ce-box-label">Rule Zero: The Engine Never Restarts Itself</p>
          <p>
            The external supervisor owns process restarts and service definitions. The engine exposes explicit fail-closed signals (<code>drain</code>, <code>selfcheck</code>, live version, verified tip, and landing progress) so rollouts follow a deterministic sequence without risking in-flight work.
          </p>
        </aside>
        <ol>
          <li><strong>Declare and drain every project sharing the runtime.</strong> Guard all declared checkouts before switching code, wait for active attempts to drain cleanly, and keep upgrades blocked if any engine’s shutdown cannot be confirmed.</li>
          <li><strong>Install and verify with <code>selfcheck</code>.</strong> Run the candidate runtime’s self-contained smoke proof (landing a real change end-to-end in a throwaway repository) before switching live traffic. If it fails, roll back immediately and verify the restored runtime.</li>
          <li><strong>Reload supervisor definitions deliberately.</strong> Stale loaded service files cause quiet drift where a daemon keeps running old flags or paths after restart.</li>
          <li><strong>Enforce fail-closed post-restart readiness.</strong> Require every restarted checkout to report the exact target version, a verified branch tip, and post-baseline landing progress before marking the rollout complete.</li>
        </ol>
      </Section>

      <Section id="engineering-discipline">
        <h2>Engineering Discipline for Building Your Own Engine</h2>
        <p>
          Comparing multiple independent implementations built from the same conceptual brief makes one pattern unmistakable: passing initial happy-path tests does not separate a trustworthy engine from a brittle one. Four build habits consistently distinguish engines that survive unattended multi-day runs:
        </p>

        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">Minimal Dependencies &amp; Small Modules</h3>
            <p>
              Lean on your runtime’s built-in standard library (for example, an embedded database, test runner, and subprocess APIs) and keep modules small and single-purpose. Add a third-party dependency only when local code would be large or security-fragile.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Real Repository Tools for Builders</h3>
            <p>
              Give builder sessions normal read/write/command tools inside their isolated sandbox so they can run the project’s real linter, typechecker, and tests. Artificial tool-less single-shot JSON patch loops break down on real codebases.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Executable Rules Over Giant Prompts</h3>
            <p>
              Keep agent instruction files short. Whenever a rule can be verified mechanically (module size, doc links, prohibited local paths, skipped tests, lockfile integrity), encode it in a fast linter and delete the prose rule.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">One-Command End-to-End <code>selfcheck</code></h3>
            <p>
              Build a fast <code>selfcheck</code> command that creates a throwaway repository, executes the full loop (contract → sandbox → gate → review → rebase → health check → provenance-stamped land → ledger wipe &amp; rebuild), and wire it into the engine’s own health checks.
            </p>
          </div>
        </div>
      </Section>

      <Section id="adversarial-proof-matrix">
        <h2>The Adversarial Proof Matrix</h2>
        <p>
          Before trusting any continuous software engine unattended overnight, prove every failure boundary directly with automated fault-injection tests using real processes, real storage, and real VCS operations:
        </p>

        <table>
          <thead>
            <tr>
              <th>Failure Boundary</th>
              <th>Adversarial Test Scenario</th>
              <th>Required Proof</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Abrupt Process &amp; Group Exit</strong></td>
              <td><code>SIGKILL</code> the orchestrator (and separately its process group) while a check and its spawned subprocesses are stuck; also test dangling SDK handles on shutdown</td>
              <td>Zero leftover child or nested subprocesses; clean-exit backstop terminates orchestrator cleanly</td>
            </tr>
            <tr>
              <td><strong>Crash Failpoints</strong></td>
              <td>Crash before commit, after commit before ledger update, after promotion, and immediately after a health rollback; wipe local ledger and restart</td>
              <td>Zero duplicate commits; exact state reconstructed from durable provenance; rolled-back culprit remains queued for retry</td>
            </tr>
            <tr>
              <td><strong>Contracts &amp; Fencing</strong></td>
              <td>Edit or delete a goal mid-flight; submit writes and landings with an expired fencing token</td>
              <td>Deleted goal aborts immediately; edited goal supersedes old attempt and clears stale feedback; older token rejected atomically</td>
            </tr>
            <tr>
              <td><strong>Fail-Closed Verification</strong></td>
              <td>Builder weakens tests or writes hardcoded local paths; reviewer crashes or emits malformed JSON</td>
              <td>Deterministic gates reject before review; reviewer failures reject fail-closed; reviewer changes pass sealed backtest corpus</td>
            </tr>
            <tr>
              <td><strong>Landing &amp; Rollback</strong></td>
              <td>Tip advances concurrently; land a broken engine commit then an innocent engine commit after a human commit</td>
              <td>Rebase conflict retries cleanly; culprit-only rollback reverts and charges only the culprit, spares the innocent commit, and leaves human commits untouched</td>
            </tr>
            <tr>
              <td><strong>Stuckness &amp; Flakes</strong></td>
              <td>Inject livelock (output, zero diff), <code>A → B → A</code> oscillation, network drop, and one shared check failure across two unrelated goals</td>
              <td>Livelock/oscillation abort early; network outage spends zero retries; shared flake triggers one repair and auto-requeues blocked goals</td>
            </tr>
            <tr>
              <td><strong>Scheduler Liveness</strong></td>
              <td>Enumerate every reachable combination of scheduler flags (readiness, leases, approvals, dependencies, health, budgets, connectivity, drain)</td>
              <td>Zero silent deadlocks across thousands of finite states; every wait names a concrete wake trigger</td>
            </tr>
            <tr>
              <td><strong>Distributed Leases</strong></td>
              <td>Race two peers on one goal; inject a transient renewal timeout inside TTL; wake an expired peer after a peer landed</td>
              <td>Exactly one CAS winner; transient renewal retries cleanly; late expired peer deduplicates via provenance at landing</td>
            </tr>
            <tr>
              <td><strong>Observability &amp; Upgrades</strong></td>
              <td>Stall local VCS and remote probes while dashboard polls; run fleet upgrade with an unconfirmed engine stop or failing <code>selfcheck</code></td>
              <td>Degraded local status responds quickly without blocking workers; upgrade stays blocked or rolls back and verifies restored runtime</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <div class="ce-checkpoint">
        <p class="ce-box-label">How to Know Your Engine Is Ready for Unattended Runs</p>
        <ul>
          <li>Every row in the Adversarial Proof Matrix passes deterministically in your automated suite under realistic host load.</li>
          <li>The engine self-hosts on its own repository, landing real changes through its own gates, independent reviewer, and <code>selfcheck</code> health check.</li>
          <li>A multi-hour hands-off soak across multiple repositories runs with native self-stewardship handling flakes, cascades, triage, and post-land rebuilds without manual babysitting.</li>
        </ul>
      </div>
    </EngineLayout>
  );
}
