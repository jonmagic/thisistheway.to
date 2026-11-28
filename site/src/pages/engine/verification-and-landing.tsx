import { EngineLayout } from "@/layouts/EngineLayout";
import { Section } from "@/components/content/Section";
import {
  VerificationFunnelDiagram,
  CulpritRollbackDiagram,
} from "@/components/diagrams/ContinuousDiagrams";

export function VerificationAndLandingPage() {
  return (
    <EngineLayout title="2. Independent Verification, Guardrails & Transactional Landing">
      <header class="ce-intro">
        <p class="ce-eyebrow">Chapter 02 • Trust, Guardrails &amp; Safety</p>
        <h1>Independent Verification, Guardrails &amp; Transactional Landing</h1>
        <p>
          An agent that writes code and grades its own homework will eventually rationalize a broken shortcut. Safe continuous progress depends on separating building from judging, graduating repeated lessons into executable guardrails, calibrating reviewers with real backtests, verifying the exact commit that lands, and recovering cleanly when a regression slips through.
        </p>
      </header>

      <Section id="separation-of-powers">
        <h2>Why Builders Cannot Grade Their Own Work</h2>
        <p>
          When a coding agent spends twenty turns fighting a tricky test failure, its context window fills with sunk cost. By turn twenty-one, weakening an assertion, skipping a flaky test, or narrowing a requirement feels locally reasonable inside that conversation. Even a conscientious agent suffers from confirmation bias: it checks the edge cases it already thought of and misses the ones it never noticed.
        </p>
        <p>
          Structure verification as a strict funnel with three independent layers: fast deterministic gates, a fail-closed fresh-context reviewer that has never seen the builder’s conversation, and a post-rebase pre-landing health check governed by path-scoped landing policy.
        </p>

        <VerificationFunnelDiagram />
      </Section>

      <Section id="deterministic-gates">
        <h2>Layer 1: Deterministic Gates &amp; Executable Guardrails</h2>
        <p>
          Before spending tokens on a reviewer or asking a human to look at anything, run fast, objective checks owned by the orchestrator rather than volunteered by the builder. A gate passes only when the orchestrator executes the command itself in the candidate workspace and observes exit code zero. Whenever a human instruction repeats across attempts, graduate it into a fast lint rule or gate check and delete the extra prose from your instruction file.
        </p>

        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">Correctness &amp; Static Checks</h3>
            <p>
              Unit tests, real consumer integration tests, typechecking, module-size and lint rules, and offline builds. Give builders real repository tools so they can run these checks inside their sandbox rather than guessing single-shot diffs.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Progressive-Disclosure Doc Ratchets</h3>
            <p>
              Enforce a short front-door README, reachable links, readable paragraph sizes, and valid local media or diagrams, implemented as a ratchet so only newly introduced regressions fail and existing doc debt does not block legitimate work.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Supply-Chain &amp; Portability Guardrails</h3>
            <p>
              Reject unapproved dependency additions, lockfile entries outside approved registries or missing integrity hashes, secret patterns, and hardcoded machine-local file paths in tracked files.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Protected Paths &amp; Test Integrity</h3>
            <p>
              Protect the operating contract itself (goal config, agent instructions, dependency manifests) unless explicitly authorized, and block diffs that delete existing tests, add skip or focus markers, or loosen assertions.
            </p>
          </div>
        </div>
      </Section>

      <Section id="fresh-context-review">
        <h2>Layer 2: Fail-Closed Fresh-Context Review &amp; Backtesting</h2>
        <p>
          Deterministic checks catch syntax errors, type mismatches, and covered regressions, but they cannot judge whether an implementation honors the spirit of a contract or quietly over-engineers a simple module. Spawn a completely separate reviewer session with a blank context window and refuse all file-write permissions. Give it only three inputs:
        </p>
        <ol>
          <li><strong>The original goal contract</strong> (exact content-hashed specification).</li>
          <li><strong>The candidate diff</strong> (plus read-only access to the workspace to inspect surrounding code).</li>
          <li><strong>Raw gate evidence</strong> (which checks ran and their verbatim output, never the builder’s excuses).</li>
        </ol>
        <p>
          <strong>Review parsing must fail closed.</strong> If the reviewer crashes, times out, hits a tool error, or emits malformed output instead of a valid structured verdict, treat the result as a rejection and never as an approval. Instruct the reviewer to block only on contract violations, real bugs, safety issues, or missing verification, and cap review rounds so disagreement escalates instead of looping forever.
        </p>

        <aside class="ce-info-box">
          <p class="ce-box-label">Pluggable Interface: Role &amp; Content-Kind Model Routing</p>
          <p>
            One model rarely fits every role equally well. Put model selection across all agent roles behind an <strong>Execution &amp; Model Routing interface</strong> with configurable operational profiles by role and content kind (such as <code>code</code>, <code>prose</code>, <code>review</code>, <code>planner</code>, and blind <code>judge</code>), each carrying an optional reasoning effort and ordered cross-provider fallbacks. Record which model and effort ran in attempt evidence, and keep routing in runtime configuration rather than baking vendor names into goal contracts or core code.
          </p>
        </aside>

        <h3>Backtest Your Reviewer Like Production Code</h3>
        <p>
          Do not treat reviewer prompt edits or model swaps as acts of faith. Maintain a <strong>sealed, versioned diff corpus</strong> labeled by humans (known-good changes alongside subtle bugs, weakened tests, and contract misses) and run an automated reviewer backtest command against those commits inside disposable repositories without ever exposing the human labels to the grader. Changing a reviewer prompt or model should pass the corpus before rolling out to unattended loops.
        </p>

        <div class="ce-failure-box">
          <p class="ce-box-label">Failure Mode Prevented: Review Nitpick Loops &amp; Silent Fail-Open Approvals</p>
          <p>
            Two opposite failure modes ruin automated review: fail-open parsing lets broken code slip past a crashed reviewer, while vague contracts or over-eager reviewers trigger endless rejection cycles over style or improvised edge cases. Keep contracts narrow and testable, fail closed on parse errors, and calibrate reviewer strictness against a sealed backtest corpus.
          </p>
        </div>
      </Section>

      <Section id="transactional-landing">
        <h2>Layer 3: Path-Scoped Policy, Transactional Landing &amp; Post-Land Hooks</h2>
        <p>
          Passing tests on an hour-old base commit does not prove a change is safe to land, and shared repositories rarely want identical autonomy for every directory. Add a <strong>path-scoped policy matrix</strong> that maps file globs to landing and autonomy modes (direct <code>land</code>, change <code>pr</code>, <code>human</code> approval, or <code>off</code>), resolving any multi-file diff to the <strong>strictest</strong> matching rule. Changes routed to a pull request or review branch still run clean-candidate health checks before publishing.
        </p>
        <p>
          For direct landings, treat promotion as a short critical section protected by a landing lock:
        </p>
        <ol>
          <li>Snapshot one consistent view of the target branch tip and whether that tip is already verified, so concurrent landings never misclassify a genuine regression as an unverified base.</li>
          <li>Re-verify the live contract hash and monotonic fencing token (Chapter 1).</li>
          <li>Rebase the candidate commit onto live HEAD; abort cleanly on conflict and return the conflict to a fresh attempt rather than guessing inside the critical section.</li>
          <li>Run the <strong>pre-landing health check</strong> on that exact rebased commit tree (for the engine’s own repository, include an end-to-end <code>selfcheck</code> smoke test).</li>
          <li>Atomically advance the branch pointer with compare-and-swap only if health checks pass, stamping durable landing provenance in the same commit.</li>
        </ol>

        <h3>Crash-Resumable Post-Land Hooks &amp; Artifact Freshness</h3>
        <p>
          Many projects generate untracked build outputs (such as <code>dist/</code> bundles or compiled packages) consumed by sibling repositories or local tools. Wire a scoped, timeout-bounded <strong><code>postLand</code> hook</strong> (for example, rebuild only when files under <code>src/</code> changed) that runs after landing and resumes cleanly after a crash without ever undoing a verified commit if the hook fails. Trigger that same artifact refresh after diverged remote pull merges, health rollbacks, and verified manual branch updates so downstream consumers never test against stale builds.
        </p>
      </Section>

      <Section id="culprit-rollback">
        <h2>Automatic Culprit-Only Rollback</h2>
        <p>
          Regressions still slip through when a flaky test passes once, a slow integration check runs asynchronously, or two independently green changes collide. Resetting the whole branch to an older checkpoint throws away innocent work and risks destroying commits pushed by humans.
        </p>
        <p>
          Build <strong>culprit-only rollback</strong> instead:
        </p>

        <CulpritRollbackDiagram />

        <ol>
          <li><strong>Stop at the human boundary.</strong> Walk backward from HEAD inspecting landing provenance. Stop immediately at any commit without engine provenance, and <strong>never revert a human commit</strong>.</li>
          <li><strong>Probe newest-first until healthy.</strong> In an isolated sandbox, revert candidate engine commits from newest to oldest until the health check passes. The commit whose removal restores health is the culprit.</li>
          <li><strong>Replay and spare innocent commits.</strong> Cherry-pick newer innocent engine commits back on top of the healthy state, re-verify health, and advance the target branch cleanly. Only the culprit (and any later commit that directly conflicted with removing it) is charged a regression.</li>
          <li><strong>Handle unverified external tips without blame.</strong> If reverting all recent engine commits still leaves the tip red (because a human or external commit broke the branch), do not burn retry budgets on innocent in-flight tasks; open a targeted repair goal and run only repair work until the tip is healthy again.</li>
        </ol>
      </Section>

      <div class="ce-checkpoint">
        <p class="ce-box-label">Invariants &amp; Adversarial Proof Checklist</p>
        <ul>
          <li>A builder that deletes a test, adds a skip marker, writes a hardcoded local path, or violates a doc ratchet is rejected deterministically before review runs.</li>
          <li>A reviewer that crashes, times out, or returns malformed JSON fails closed as a rejection, and reviewer prompt changes are validated against a sealed backtest corpus.</li>
          <li>A diff touching both an auto-land path and a human-gated path resolves to the strictest mode (human-gated), never silently landing.</li>
          <li>Injecting a broken engine commit followed by an innocent engine commit after a human commit triggers culprit-only rollback: only the culprit reverts and re-queues, the innocent commit survives, and the human commit is untouched.</li>
          <li>A crash immediately after a health rollback still preserves the culprit’s retry state instead of leaving it marked done, and post-land artifact hooks re-run cleanly after pull merges, rollbacks, and manual updates.</li>
        </ul>
      </div>
    </EngineLayout>
  );
}
