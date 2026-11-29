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
          Track ready, running, landed, awaiting approval, cooling down, and needs human. Record the failure kind, evidence, and next retry time; the controller decides the transition. A stale contract or lost lease discards the attempt, not the current goal. Charge the goal only for failures attributable to its work, such as a timeout, a bad diff or a failing check on a verified base.
        </p>

        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">Livelock vs. Silent Stall</h3>
            <p>
              Distinguish a stalled attempt (zero output and zero file changes) from a livelocked attempt (steady token output or polling with zero file edits over a sustained window). Abort both early instead of paying for circular narration.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Network-Drop Parking</h3>
            <p>
              Park confirmed infrastructure outages and exhausted budgets without spending the goal's retries. Supersession, lease loss, shutdown and an unverified base also spend no retries. Name the event or deadline that will wake the goal; do not park unknown provider errors indefinitely.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Evidence-Carrying Strategy Rotation</h3>
            <p>
              Retrying the identical prompt repeats the identical failure. Climb an explicit retry ladder (<code>direct</code> → <code>diagnose</code> → <code>alternative</code>), carrying concise raw failure evidence forward, narrowing scope, or rotating model profile.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Oscillation &amp; File-Reversal Guards</h3>
            <p>
              Hash candidate diffs and normalized failure signatures across attempts. If Attempt 3 repeats Attempt 1 or flips the same lines back and forth (<code>A → B → A</code>), stop thrashing immediately and escalate.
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
            <strong>Unify every decision in one pure function.</strong> Snapshot world state (ready goals, active leases, dependency health, parked approvals, network cooldowns, planner eligibility, drain/pause flags, and budget headroom) and pass it to a single pure <code>nextAction(worldState)</code> function.
          </li>
          <li>
            <strong>Reserve allowance before each call.</strong> Record provider, model, role and attempt with reported tokens or cost, turns, and host API calls as available. Workers on the same allowance share an admission counter or have separate allocations. Keep a conservative reservation or use an explicit call cap when usage is unavailable; a call cap is not a token limit. Use a per-session output or spending bound where available.
          </li>
          <li><strong>Shed optional work first.</strong> Pause planning and discovery before repairs or human goals. At the hard limit, use an authorized fallback with allowance left or park until the window refills. Keep local verification and status running. Prove concurrent calls cannot each take the last allowance, unknown usage does not go uncharged, and restart preserves the next wake time.</li>
          <li>
            <strong>Guard planning passes against races.</strong> Hold a planner-pass lease so two passes never overlap in one checkout, and snapshot both the ambition hash and landing tip before invoking the planner, discarding the reply cleanly if either moved while the planner was thinking.
          </li>
          <li>
            <strong>Require every wait state to name its wake trigger, then model-check every state.</strong> Because <code>nextAction</code> is pure over a compact finite set of state flags, enumerate every reachable combination of flags (thousands of states across readiness, leases, approvals, dependencies, health, budgets, connectivity, and drain) in your test suite and assert that zero non-terminal states can fall into a silent dead end.
          </li>
        </ol>

        <SchedulerLivenessDiagram />
      </Section>

      <div class="ce-checkpoint">
        <p class="ce-box-label">Invariants &amp; Adversarial Proof Checklist</p>
        <ul>
          <li><code>SIGKILL</code> the orchestrator (and separately its entire process group) while a check command and its spawned subprocesses are stuck, and verify zero processes survive.</li>
          <li>Simulate a dangling handle during shutdown and prove the clean-exit backstop terminates the orchestrator cleanly so an external supervisor can restart it.</li>
          <li>Disconnect the network mid-run and prove goals park and resume with zero retries burned; feed an <code>A → B → A</code> diff cycle and prove the oscillation guard stops it cleanly.</li>
          <li>Trigger the same check failure across two unrelated tasks and verify one systemic repair is prioritized and both blocked tasks auto-requeue once the repair lands.</li>
          <li>Exhaustively model-check every reachable combination of scheduler flags (rolling soft/hard budgets, parked approvals, dependencies, health, connectivity, and drain) and prove zero silent deadlocks exist.</li>
        </ul>
      </div>
    </EngineLayout>
  );
}
