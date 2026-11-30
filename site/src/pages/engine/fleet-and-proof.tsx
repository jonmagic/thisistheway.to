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
          Comparing multiple independent implementations built from the same brief makes one pattern unmistakable: passing initial happy-path tests does not separate a trustworthy engine from a brittle one. Build the smallest version of each milestone that can pass its proof, and lean on four habits that keep that proof runnable as the engine grows:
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
              Artificial tool-less single-shot patch loops break down on real codebases. A tool-less executor can help with a fixture or a tiny edit, while the <a href="/engine/verification-and-landing#builder-tools">tool-using builder proof</a> requires reading, editing, and running the project’s real linter, typechecker, and tests inside the attempt boundary.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Executable Rules Over Giant Prompts</h3>
            <p>
              Keep agent instruction files focused. Whenever a rule can be verified mechanically (module size, doc links, prohibited local paths, skipped tests, lockfile integrity), enforce it in a fast linter rather than relying on prose alone, while keeping brief explanation where it helps humans understand why the rule exists.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">One-Command End-to-End <code>selfcheck</code></h3>
            <p>
              Build a fast <code>selfcheck</code> command that runs the real engine path on a throwaway repository with fixture agents and real Git, proving an accepted change lands once, a rejection leaves the ref unchanged, and replay works after a ledger wipe. Wire <code>selfcheck</code> into the engine’s own health checks, using fixture health commands inside <code>selfcheck</code> so it never recurses.
            </p>
          </div>
        </div>
      </Section>

      <Section id="adversarial-proof-matrix">
        <h2>The Adversarial Proof Matrix</h2>
        <p>
          Before trusting any continuous software engine unattended overnight, prove every failure boundary directly with automated fault-injection tests. These rows are requirements to prove rather than results from an engine already built from this guide. Use real processes, storage, and Git for integration faults and the declared finite model for scheduler enumeration; the first-run fixture is not a substitute.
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
              <td>Crash before commit or after ref advance but before ledger update. Separately land then engine-roll back with <code>Rollback-Of</code> stamped before health, and land then human-revert without it. Wipe the ledger and restart in both cases</td>
              <td>No duplicate landings or rollback charges; still-current engine-rolled-back work requeues within its budget; human-reverted work stays done with no requeue or rollback charge; live work is skipped and revoked attempts cannot resume</td>
            </tr>
            <tr>
              <td><strong>Contracts &amp; Fencing</strong></td>
              <td>Edit behavior or priority, or delete an active goal; submit writes and promotions with a stale fence and, after a wipe, with the old generation but the current numeric fence</td>
              <td>Deletion frees the slot; behavioral edits supersede old work and feedback; priority edits preserve healthy work; both stale tuples are rejected atomically without changing ledger or ref</td>
            </tr>
            <tr>
              <td><strong>Fail-Closed Verification</strong></td>
              <td>Weaken tests; crash or time out the reviewer; return <code>{'{"accept":true}'}</code> without a reason, conflicting verdicts, a valid rejection, or a confirmed review outage</td>
              <td>Gates catch weakened tests; no promotion without a valid accept; only the confirmed outage parks uncharged among reviewer failures; reviewer meets the approved error limits</td>
            </tr>
            <tr>
              <td><strong>Landing &amp; Rollback</strong></td>
              <td>Advance tip or change trusted policy during verification; touch mixed-policy paths; cause a rebase conflict and attempt an unauthorized reversal; land a broken engine change then an innocent one after a human commit</td>
              <td>Current strictest policy wins; rebase conflict charges a retry with bounded backoff; unauthorized reversal blocks promotion and immediately goes to <code>needs-human</code>; promoted SHA equals the checked SHA; rollback charges only removed engine work</td>
            </tr>
            <tr>
              <td><strong>Stuckness &amp; Flakes</strong></td>
              <td>Inject livelock, <code>A → B → A</code> oscillation, a worker crash, unexplained lease expiry, unknown provider error, confirmed host interruption/outage, and a shared check failure</td>
              <td>Stuck work stops; unexplained failures charge and escalate within budget; confirmed interruption/outage is uncharged; one repair requeues affected tasks; triage stays bounded and read-only</td>
            </tr>
            <tr>
              <td><strong>Scheduler Liveness</strong></td>
              <td>Enumerate every reachable state and successor in the declared finite model; test real missing and cyclic dependencies separately</td>
              <td>Non-terminal states act or name a wake that changes eligibility; parked tasks cannot hide independent work; stale plans are discarded</td>
            </tr>
            <tr>
              <td><strong>Distributed Leases</strong></td>
              <td>Race two peers; inject transient renewal and ambiguous push timeouts; wake an expired peer after a landing; test stale sibling artifacts</td>
              <td>One landing; transient renewal retries within TTL; late peer deduplicates; post-land, pull and rollback refresh artifacts</td>
            </tr>
            <tr>
              <td><strong>Observability &amp; Upgrades</strong></td>
              <td>Stall local VCS and remote probes while dashboard polls; run fleet upgrade with an unconfirmed engine stop or failing <code>selfcheck</code></td>
              <td>Local status does not block workers; upgrade stays blocked or verifies the restored runtime; readiness requires target version, healthy tip and new landing</td>
            </tr>
          </tbody>
        </table>
      </Section>

      <div class="ce-checkpoint" id="readiness">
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
