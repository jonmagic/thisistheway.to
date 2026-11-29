import { EngineLayout } from "@/layouts/EngineLayout";
import { Section } from "@/components/content/Section";
import {
  AmbitionSteeringDiagram,
  AmbitionDiscoveryDiagram,
} from "@/components/diagrams/ContinuousDiagrams";

export function AmbitionAndSteeringPage() {
  return (
    <EngineLayout title="4. Ambition, Discovery & Human Steering">
      <header class="ce-intro">
        <p class="ce-eyebrow">Chapter 04 • Direction, Discovery &amp; Compounding</p>
        <h1>Ambition, Discovery &amp; Human Steering</h1>
        <p>
          A reliable loop that only drains a static checklist runs dry quickly, while one that asks a human to approve every tiny subtask turns you back into a babysitter. Separate zoomed-out direction from zoomed-in execution, discover new hypotheses safely when work plateaus, and keep human attention strictly bounded.
        </p>
      </header>

      <Section id="unified-steering">
        <h2>One Unified Steering Pipeline</h2>
        <p>
          Humans excel at setting outcomes, defining guardrails, choosing between explored alternatives, and judging high-risk boundaries. Route roadmaps, complicated specs, escalations, and maintenance through one pipeline: <strong>Approved Ambition → Just-in-Time Decomposition → Tiered Admission → Verified Execution</strong>.
        </p>

        <AmbitionSteeringDiagram />
      </Section>

      <Section id="jit-decomposition">
        <h2>Just-in-Time Decomposition</h2>
        <p>
          Large, complicated requirements fail coding agents when handed over as one giant goal, and fail teams when broken upfront into twenty speculative tickets that go stale after the first day of real implementation.
        </p>
        <p>
          <strong>Just-in-time decomposition</strong> solves both by approving the broad objective once and expanding it only 1–2 small verifiable steps ahead. When runnable work drains and the tip is healthy, the orchestrator invokes a <strong>read-only planner</strong> (a session that cannot edit source code) to inspect the approved ambition, live repository, recent landings, and failure evidence, then propose one or two bounded goals with acceptance checks, non-goals, dependencies, and a reason the work advances the current milestone or fixes a recorded blocker. An empty proposal with a reason is valid. Validate every reply before writing any goal and save both the proposal and the decision as evidence.
        </p>
        <p>
          For example, “land a ready goal while a different goal waits for approval” directly advances the approval-parking milestone, and you can prove it with a two-goal fixture instead of building a dashboard. Any proposal that cannot be tied clearly to the approved milestone or a recorded blocker requires human approval.
        </p>

        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">Step 1 Informs Step 2</h3>
            <p>
              Ship one end-to-end usable step first, land it, and let the decomposer read what Step 1 actually discovered (real interfaces, edge cases, and test results) before proposing Step 2.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Simplification, Doc &amp; Split Passes</h3>
            <p>
              Between feature steps, the same read-only decomposer proposes targeted refactors, deletions, and doc updates, and splits stalled or overly broad goals using their raw failure evidence instead of retrying the same oversized contract.
            </p>
          </div>
        </div>

        <div class="ce-failure-box">
          <p class="ce-box-label">Failure Mode Prevented: Stale Big Plans &amp; Speculative Busywork</p>
          <p>
            Expanding twenty tickets upfront encodes stale assumptions by day two; leaving a planner unconstrained overnight invites speculative abstractions nobody asked for. Cap queued planner goals to one or two at a time, enforce explicit stop rules and empty-pass budgets, hold a planner-pass lease, and discard stale planner replies if the ambition or branch tip changed mid-pass.
          </p>
        </div>
      </Section>

      <Section id="ambition-goals-experiments">
        <h2>Ambition vs. Goals vs. Disposable Experiments</h2>
        <p>
          Just-in-time decomposition works cleanly when you keep three distinct kinds of intent separate:
        </p>
        <ul>
          <li>
            <strong>Ambition (zoomed out).</strong> Captures the user or business problem, beneficiaries, end-state success criteria, non-goals, and explicit stop rules. Routine planning reads the ambition and never edits it directly.
          </li>
          <li>
            <strong>Goals (zoomed in).</strong> Concrete, small, verifiable steps generated just-in-time with clear acceptance checks, dependencies, and explicit non-goals.
          </li>
          <li>
            <strong>Disposable experiments (hypothesis-driven).</strong> Fast, bounded probes used to test performance claims, compare architectures or stacks, or validate integration fit. Experiments are allowed to fail cheaply and be discarded, while every explored direction and negative measurement is archived durably so future sessions never repeat dead ends.
          </li>
        </ul>

        <aside class="ce-info-box">
          <p class="ce-box-label">Representative Workloads Beat Synthetic Proxies</p>
          <p>
            An isolated microbenchmark can look impressive while hiding memory bloat, recovery bugs, or poor consumer fit. Gate metric-driven promotions on representative end-to-end workloads, correctness, and resource-retention checks rather than chasing isolated proxy numbers.
          </p>
        </aside>
      </Section>

      <Section id="continuous-discovery">
        <h2>Continuous Ambition Discovery</h2>
        <p>
          Ordinary planning drains an already-approved ambition. Once an ambition is satisfied or progress plateaus, a separate <strong>Continuous Ambition Discovery</strong> loop asks what direction is worth pursuing next without letting an agent rewrite your product strategy unchecked.
        </p>

        <AmbitionDiscoveryDiagram />

        <ol>
          <li>
            <strong>Deterministic stagnation trigger.</strong> Qualify a repository for discovery only when deterministic signals show a real plateau or completed roadmap, guarded by a fleet lock and per-repository daily exploration quotas.
          </li>
          <li>
            <strong>Isolated candidate store interface.</strong> Keep candidate hypotheses and append-only discovery decisions completely off the main working branch. A dedicated non-branch Git ref is the suggested zero-infrastructure adapter; a database table or document store implements the exact same interface.
          </li>
          <li>
            <strong>Disposable spikes in isolated sandboxes.</strong> Run small time- and evidence-bounded spikes in disposable workspaces to gather concrete proof for a candidate. Any change to sensitive configuration or the active ambition invalidates in-flight spike results immediately.
          </li>
          <li>
            <strong>Blind, tool-less cross-provider judge.</strong> Score anonymized spike evidence using a separate model provider with zero write or shell tools. An inconclusive verdict never supports promotion; rejected hypotheses stay recorded with their evidence.
          </li>
          <li>
            <strong>Human-gated promotion &amp; honest outcome reconciliation.</strong> Winning candidates open a human review proposal (such as a Promotion PR) and never edit active ambition directly. After promotion, landing provenance records link downstream landings, failures, and rollbacks back to the originating hypothesis without faking automatic business-impact metrics.
          </li>
        </ol>
      </Section>

      <Section id="tiered-admission">
        <h2>Tiered Admission, Non-Blocking Parking &amp; Bounded Human Attention</h2>
        <p>
          Deciding whether proposed work may run is a policy decision, divorced from the intake transport (Chapter 5). Separate <strong><code>auto</code> admission</strong> (bounded steps under an approved ambition, simplifications, doc passes, and recurring-failure repairs validated deterministically) from <strong>human-gated admission</strong> (new ambiguous requests, ambition promotions, or high-risk boundaries).
        </p>
        <p>
          Admission decides whether a proposed goal enters the queue, while contract approval (<code>none|human</code>) decides later whether an implemented change needs human sign-off before touching the target branch, subject to repository policy. When a verified change needs sign-off, park it in <code>waiting</code> with reason <code>awaiting-approval</code> and <strong>immediately free the worker slot</strong>. Before landing, revalidate sign-off against the reviewed candidate and current contract; on rejection, preserve plain-English notes in an ordered trail across rounds so the next attempt fixes the new concern without undoing earlier guidance.
        </p>

        <h3>Treat Human Attention as a Bounded Resource</h3>
        <p>
          An engine that surfaces fifty raw escalations teaches humans to ignore it. Put a deterministic cap and ranking on your <strong>Needs You</strong> triage queue (separating overflow and stale planner items cleanly) and expose a <strong>fixed-size multi-repository digest</strong> so an operator can review every live decision across an entire fleet in minutes.
        </p>
      </Section>

      <Section id="self-improvement-and-mining">
        <h2>Compounding Self-Improvement: Tool Building &amp; Cross-Project Mining</h2>
        <p>
          Raw run traces feed three compounding feedback loops that all pass through the same verification gates as ordinary product changes:
        </p>
        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">1. Recurring Failure Repairs</h3>
            <p>
              Normalize gate and review rejections into compact failure signatures. When a pattern recurs across different goals, auto-admit one deduplicated repair goal to fix the flaky helper, tighten a lint rule, or clarify instructions.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">2. Tool-Building Self-Improvement</h3>
            <p>
              Mine friction telemetry for repeated diagnostic work alongside failing tests, and propose small reusable CLI scripts, preflight checks, or inspection tools so future agents diagnose issues in seconds instead of burning turns.
            </p>
          </div>
        </div>
        <p>
          When your engine manages several repositories, run a read-only <strong>cross-project trace miner</strong> across the fleet. Repeated friction appearing in multiple repositories points to a missing engine primitive or guardrail rather than another repo-specific workaround.
        </p>
      </Section>

      <div class="ce-checkpoint">
        <p class="ce-box-label">Invariants &amp; Adversarial Proof Checklist</p>
        <ul>
          <li>Approving one zoomed-out ambition lets the read-only planner ship Step 1, observe what changed, and propose Step 2 under <code>auto</code> admission without modifying the ambition document or proposing cyclic/duplicate goal IDs.</li>
          <li>A stale planner pass whose ambition or landing tip moved before completion is discarded without writing goals or retiring tasks.</li>
          <li>Continuous Ambition Discovery runs spikes only under stagnation and quota limits, invalidates spikes on sensitive config edits, uses a tool-less cross-provider blind judge where inconclusive rejects, and never mutates active ambition without human promotion.</li>
          <li>Metric-gated and exploratory experiments discard candidates that fail to beat representative consumer workloads or retention checks while keeping negative results recorded.</li>
          <li>Parking a high-risk landing frees its worker slot immediately, accumulates ordered human rejection feedback, and keeps the Needs You triage queue deterministically capped.</li>
        </ul>
      </div>
    </EngineLayout>
  );
}
