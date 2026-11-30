import { EngineLayout } from "@/layouts/EngineLayout";
import { Section } from "@/components/content/Section";
import {
  WatchdogRecoveryDiagram,
  SchedulerLivenessDiagram,
} from "@/components/diagrams/ContinuousDiagrams";

export function LivenessAndRecoveryPage() {
  return (
    <EngineLayout title="3. Never Getting Stuck: Watchdogs, Self-Stewardship & Liveness">
      <header class="ce-intro">
        <p class="ce-eyebrow">Chapter 03 • Resilience, Self-Stewardship &amp; Liveness</p>
        <h1>Never Getting Stuck: Watchdogs, Self-Stewardship &amp; Liveness</h1>
        <p>
          Naive agent loops rarely fail with a clean crash; they silently freeze at 2 a.m., leave stray test runners behind under host load, or pile up dozens of stale escalations that pull you back into babysitting. Treat process cleanup, native self-stewardship, rolling budgets, and scheduler liveness as core engine primitives.
        </p>
      </header>

      <Section id="process-watchdogs">
        <h2>Process Supervision Interface, Subprocess Cleanup &amp; Clean Exit</h2>
        <p>
          A coding agent spawns test runners, compilers, headless browsers, and local servers. If an attempt times out or the orchestrator receives <code>SIGKILL</code>, terminating only the direct child PID leaves stray background subprocesses holding file locks, ports, and CPU. In real multi-repo runs, leaked test helpers can multiply into over a hundred stray processes and drive host load sky-high.
        </p>
        <p>
          Put process lifecycle behind a <strong>Process Watchdog interface</strong>. The suggested local adapter runs every command inside a detached POSIX process group (<code>setsid</code>) wrapped by a tiny watchdog holding a parent-exit pipe from the orchestrator; OS cgroups, Windows job objects, or ephemeral container termination implement the same interface. Enforce three rules:
        </p>
        <ul>
          <li><strong>Stop the entire process group on exit, timeout, or abrupt orchestrator exit.</strong> When the command finishes, its backstop deadline fires, or the pipe closes because the orchestrator exited unexpectedly (even via <code>SIGKILL</code>), send graceful-then-forced termination signals to the entire process group.</li>
          <li><strong>Add an explicit clean-exit backstop.</strong> Dangling SDK sockets or open handles can keep the orchestrator process alive after logging “stopped,” blocking an external service manager from restarting it. After graceful teardown, enforce a short bounded exit deadline.</li>
          <li><strong>Design tests for host load.</strong> Avoid brittle sub-second timing assumptions in chaos and integration tests, warm freshly generated wrapper scripts, and attach cleanup hooks to every spawned helper.</li>
        </ul>

        <WatchdogRecoveryDiagram />
      </Section>

      <Section id="classifying-stuckness">
        <h2>Classifying Stuckness &amp; Climbing the Retry Ladder</h2>
        <p>
          A wall-clock timeout is a blunt instrument. Before spending a goal’s retry budget, classify why an attempt stopped advancing and move the task through an explicit set of states. A new or reevaluated task starts as <code>ready</code> if it is eligible to run, or <code>waiting</code> with a clear reason and wake event if something blocks it. Recheck eligibility before claiming, and let only an acquired lease move a task to <code>running</code>. When an attempt finishes, free its slot and record its outcome separately. <code>landed</code>, <code>retired</code>, and <code>needs-human</code> end automatic execution for that contract version, though a verified rollback reopens a still-current landed task, an operator can retry an escalation, and a new authorized contract gets its own state. Deleting a goal cancels in-flight work and moves it to <code>retired</code>, and a failure updates only its own task without freezing independent work.
        </p>
        <table>
          <thead><tr><th>Attempt outcome or scheduler event</th><th>Next task state and wake</th><th>Charge a code retry?</th></tr></thead>
          <tbody>
            <tr><td>Promotion succeeds</td><td><code>landed</code></td><td>No</td></tr>
            <tr><td>Unsuccessful worker or candidate outcome unless an exception below applies: no change, worker crash, unexplained lease expiry, unknown provider error, negative/invalid review, unauthorized protected-path diff, check/docs/metric failure on a verified base, or rebase conflict</td><td><code>waiting</code> with bounded backoff, then reevaluate at the deadline; <code>needs-human</code> when retries end</td><td>Yes</td></tr>
            <tr><td>Confirmed outage (including review) or unverified base</td><td><code>waiting</code> with bounded backoff until retry or health recheck; only repair work may run on a known broken tip</td><td>No</td></tr>
            <tr><td>Superseded, fenced, or confirmed controller/host interruption</td><td>Abort stale work and reevaluate the new contract. A fenced worker stops without changing ownership. After confirmed interruption, reconcile on restart, then reevaluate</td><td>No</td></tr>
            <tr><td>Unauthorized reversal or confirmed loss of containment</td><td>No promotion; immediate <code>needs-human</code>. On containment loss, stop affected execution, quarantine the runner and alert the operator</td><td>No automatic retry</td></tr>
            <tr><td>Verified rollback removes a live engine landing</td><td>Requeue still-current eligible work within its retry budget; exhausted work goes to <code>needs-human</code></td><td>Once per removed landing SHA</td></tr>
            <tr><td>Human approval or optional PR delivery required</td><td><code>waiting</code> for a matching decision or confirmed merge. Approval makes the parked candidate eligible for revalidation, not another build; confirmed delivery reconciles to <code>landed</code>; rejection goes to <code>needs-human</code></td><td>No</td></tr>
            <tr><td>Allowance, prerequisites, pause/drain or worker capacity blocks dispatch</td><td><code>waiting</code> for refill or authorized fallback, dependency change, resume, or slot release; reevaluate eligibility on each event</td><td>No</td></tr>
          </tbody>
        </table>
        <p>
          Treat an outage or interruption as confirmed only when controller, adapter, or supervisor evidence ties it to the request or lease window, such as a classified infrastructure failure or a recorded host shutdown. Model or worker claims and elapsed time alone never qualify. Record the reason and supporting evidence in attempt diagnostics. For containment, unexpected successful access or mutation outside the workspace boundary (or credential exposure) can establish containment loss, whereas a denied operation is evidence that the boundary held rather than a breach. Quarantine stops execution and admission on that runner until the boundary is repaired and re-proved.
        </p>

        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">Livelock vs. Silent Stall</h3>
            <p>
              Distinguish a stalled attempt (zero output and zero file changes) from a livelocked attempt (steady token output or polling with zero file edits over a sustained window). Abort both early instead of paying for circular narration.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Classify Before Parking</h3>
            <p>
              Confirmed infrastructure outages like connection resets, DNS drops, and host shutdowns are not code bugs, so park affected goals with backoff without burning retry budget. On lease expiry, reconcile any completed ref advance before charging an unexplained failure. The controller applies this once, and a revoked worker never charges or requeues itself. An impossible dependency moves to <code>needs-human</code> with its blocker recorded.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Evidence-Carrying Strategy Rotation</h3>
            <p>
              Retrying the identical prompt repeats the identical failure. Climb an explicit retry ladder starting with <code>direct</code>, moving to <code>diagnose</code> with raw failure evidence after the first counted failure, and trying a smaller <code>alternative</code> within the retry limit if that stalls or repeats a normalized failure. When escalating, record the goal and contract IDs, the reason, and each attempt’s outcome and evidence, and give the operator clear choices: retry with guidance, revise the contract, or retire the goal.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Oscillation &amp; File-Reversal Guards</h3>
            <p>
              Hash candidate diffs and normalized failure signatures across attempts to stop repeated no-progress retries or <code>A → B → A</code> cycles immediately. Also compare candidate diffs against inverse patches of live engine landings on touched paths, rejecting any detected reversal unless the contract explicitly names that landing and a human authorizes it. Health repair records rollback separately.
            </p>
          </div>
        </div>
      </Section>

      <Section id="native-self-stewardship">
        <h2>Native Self-Stewardship: Eliminating the Babysitter</h2>
        <p>
          After running unattended loops for days, a clear pattern emerges: most manual operator interventions are repetitive chores like retrying tasks after a flaky test gets fixed, nudging an almost-done escalation, retrying downstream dependents once an upstream blocker lands, or pruning obsolete escalations after a direction change. Every recurring babysitter action should become native engine behavior.
        </p>

        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">Cross-Task Flake Attribution</h3>
            <p>
              Normalize failing check signatures across <em>different</em> tasks. When the same failure hits multiple unrelated goals, prioritize one systemic repair goal and automatically requeue every affected task once that repair lands.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Bounded Pre-Escalation Triage</h3>
            <p>
              On an eligible final failure, run one short, read-only, tool-less diagnostic pass over the contract and raw failure evidence. It may grant at most one contract-scoped retry with focused guidance, while never editing files, changing contracts, or approving work.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Retry Hygiene &amp; Dependency Cascades</h3>
            <p>
              When an upstream blocker is retried or lands, cascade readiness to blocked dependents automatically. When a goal’s contract changes, wipe stale feedback from the prior revision; when a goal file disappears, abort its in-flight attempt immediately.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Safe Supersession &amp; Retirement</h3>
            <p>
              Without cleanup, human pivots leave dozens of obsolete escalations cluttering your triage queue. Allow the planner to retire strictly eligible superseded escalations (untracked, unlinked goals and their blocked descendants) rather than letting obsolete tasks pile up forever.
            </p>
          </div>
        </div>

        <p>
          Never build an outer bootstrap driver or wrapper script around the engine to keep goals moving or drive repairs. While the engine is still missing pieces like watch mode, diagnostic repair retries, planning, or native dashboard state reading, just use your coding agent directly to build and fix those capabilities in the engine itself until it can run on its own without a supervisor watching a supervisor.
        </p>

        <div class="ce-failure-box">
          <p class="ce-box-label">Failure Mode Prevented: The 50-Item Stale Triage Pileup</p>
          <p>
            Early multi-day runs often accumulate dozens of escalated items that are all superseded by later work or stalled behind one fixed flake. Building flake attribution, dependency cascades, pre-escalation triage, and safe supersession directly into the engine turns an overwhelming operator queue into multi-hour zero-intervention runs.
          </p>
        </div>
      </Section>

      <Section id="unified-scheduler-liveness">
        <h2>One Pure Scheduler, Rolling Budgets &amp; Exhaustive Liveness</h2>
        <p>
          The nastiest stalls hide inside the orchestrator’s own scheduling logic when readiness checks are scattered across dispatchers, approval queues, backoff timers, budgets, and planners. Everyone waits for someone else, and the engine sits silently idle with zero error messages.
        </p>
        <p>
          Keep scheduling boring, pure, and exhaustively testable:
        </p>
        <ol>
          <li>
            <strong>Unify every decision in one deterministic tick.</strong> First reconcile completed work, live contracts, ref history, and expired leases, consume cached probe results, and start due bounded probes or sync work without awaiting remote or status I/O on the dispatch path. Snapshot health, dependencies, slots, approvals, cooldowns, budgets, and pause/drain flags, then pass that snapshot to one pure <code>nextAction(snapshot)</code> function. Schedule due health or repair work first (verify unverified tips before normal dispatch or planning, and admit only repairs on a known broken tip), then dispatch eligible work in a stable order, plan if allowed, or wait for a named wake event. Apply the returned action outside the pure function while rechecking ownership.
          </li>
          <li>
            <strong>Reserve budget allowance before each call.</strong> Record the provider, model, role, and attempt alongside reported tokens or cost, turns, and host API calls as available. Workers drawing from the same allowance must share an admission counter or hold separate allocations. When usage data is unavailable, keep a conservative reservation or enforce an explicit call cap (and never call a call cap a token limit), using a per-session output or spending bound where available.
          </li>
          <li>
            <strong>Shed optional work before hitting hard limits.</strong> Pause automatic planning and discovery before touching repairs or human goals. At the hard limit, switch to an authorized fallback that still has allowance left or park until the window refills while keeping local verification and status running. Prove that concurrent calls cannot each grab the last unit of allowance, unknown usage is never free, and restarts preserve the next wake time.
          </li>
          <li>
            <strong>Guard planning passes against races.</strong> Hold a planner-pass lease so two passes never overlap in one checkout, and snapshot both the ambition hash and landing tip before invoking the planner, discarding the reply cleanly if either moved while the planner was thinking.
          </li>
          <li>
            <strong>Exhaustively check a declared finite scheduler model.</strong> Because <code>nextAction</code> is pure over a compact finite set of flags, declare the task states, wake events, a dependency abstraction (such as ready, waiting upstream, or impossible), and flags for health, slots, approvals, backoff, budgets, connectivity, planning, pause, and drain. Constrain reachability (for example, <code>running</code> owns a slot, deleted tasks cannot dispatch, and only repair runs on a broken tip), then enumerate every reachable state and successor in your test suite. Assert that every non-terminal state either acts or names a wake event that changes eligibility, and that parked tasks never hide independent ready work. Record the model’s scope, test real missing and cyclic dependencies separately, and remember the model cannot guarantee that an external event actually arrives.
          </li>
        </ol>
        <p>
          Run the engine under an external supervisor for continuous operation, or make <code>run --once</code> stop admitting by a configured deadline, finish or cancel and clean up its children, persist state, and exit cleanly. Always reconcile state before resuming after a restart.
        </p>

        <SchedulerLivenessDiagram />
      </Section>

      <div class="ce-checkpoint">
        <p class="ce-box-label">Invariants &amp; Adversarial Proof Checklist</p>
        <ul>
          <li><code>SIGKILL</code> the orchestrator (and separately its entire process group) while a check command and its spawned subprocesses are stuck, and verify zero processes survive.</li>
          <li>Simulate a dangling handle during shutdown and prove the clean-exit backstop terminates the orchestrator cleanly so an external supervisor can restart it.</li>
          <li>Disconnect the network mid-run and prove goals park and resume with zero retries burned; feed an <code>A → B → A</code> diff cycle and prove the oscillation guard stops it cleanly.</li>
          <li>Trigger the same check failure across two unrelated tasks and verify one systemic repair is prioritized and both blocked tasks auto-requeue once the repair lands.</li>
          <li>Exhaustively check every reachable state and successor in the declared finite model; test real missing and cyclic dependencies separately.</li>
        </ul>
      </div>
    </EngineLayout>
  );
}
