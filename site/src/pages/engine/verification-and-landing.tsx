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

      <Section id="builder-tools">
        <h2>Give Builders Tools, Not Control of the Engine</h2>
        <p>
          Give each builder a fresh coding session inside its attempt workspace along with the contract, scope, repo instructions, check commands, and relevant failure evidence. Let it search, read, edit, and run tests directly, and ask it to leave real changes in the workspace instead of pasting a patch in chat.
        </p>
        <p>
          A Git worktree gives you a clean starting tree, not a security boundary for shell commands. Run both the builder and candidate checks inside an OS sandbox or isolated worker where only the attempt tree is writable, approved inputs are read-only, and the environment is restricted (candidate tests need that same boundary because a test can execute changed code). Keep shared refs, Git metadata, engine state, verifier configuration, and the evidence store owned by the controller. Keep credentials out of worker and child commands, keep inference credentials on the adapter side, disable unneeded tools, and restrict network access. When running network-off checks against an external repository, such as a web app with <code>node_modules</code>, stage preinstalled dependency trees into the sandbox safely as read-only mounts or copy-on-write copies and preserve symlinks in Git tree snapshots so real builds can pass offline without touching the primary checkout.
        </p>
        <p>
          The controller streams activity, stops the process tree when the attempt finishes or cancels, inspects actual tracked and untracked changes, runs checks, and saves the captured output. Prove the boundary holds in throwaway repos by having a builder and a check try to overwrite a sibling file, target ref, ledger, verifier settings, and sealed gate evidence, and submitting equivalent requests through the reviewer’s tools; assert every attempt is denied and digests and refs stay unchanged before promotion. Also plant a harmless marker in raw gate output and verify an authorized reader can see it, an unrelated repo cannot, and exported status omits it.
        </p>
      </Section>

      <Section id="deterministic-gates">
        <h2>Layer 1: Deterministic Gates &amp; Executable Guardrails</h2>
        <p>
          Before spending tokens on a reviewer or asking a human to look at anything, run fast, objective checks owned by the orchestrator rather than volunteered by the builder. A gate passes only when the orchestrator executes the command itself in the candidate workspace and observes exit code zero. Whenever a human instruction repeats across attempts, enforce it in a fast lint rule or gate check rather than relying on prose alone in your instruction file.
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
          Deterministic checks catch syntax errors, type mismatches, and covered regressions, but they cannot judge whether an implementation honors the spirit of a contract or quietly over-engineers a simple module. Spawn a fresh reviewer session with zero builder chat history, and enforce read-only inspection outside the prompt (no unrestricted shell) or hand it a tool-free evidence packet. Give it only three inputs:
        </p>
        <ol>
          <li><strong>The original goal contract</strong> (exact content-hashed specification).</li>
          <li><strong>The candidate diff</strong> (plus read-only access to the workspace to inspect surrounding code).</li>
          <li><strong>Raw gate evidence</strong> (which checks ran and their verbatim output, never the builder’s excuses).</li>
        </ol>
        <p>
          <strong>Review parsing must fail closed.</strong> Accept only a single JSON object, either <code>{'{"accept":true,"reason":"Checks and scope agree"}'}</code> or <code>{'{"accept":false,"reason":"The check misses empty input"}'}</code>, requiring exactly those two keys with a boolean and a nonblank string. Reject duplicate keys, extra text, conflicting replies, or wrong types, and bind request and candidate identity in the controller’s envelope rather than in the verdict. Without a valid accept, nothing promotes. A confirmed provider outage parks uncharged until a bounded retry, while a negative or malformed verdict is never treated as an outage. Instruct the reviewer to block only on contract violations, real bugs, safety issues, or missing verification. A rejection should list every blocking defect the reviewer found, within a reasonable length cap, so the next repair round can fix all of them at once instead of uncovering one problem per round. Cap review rounds so disagreement escalates instead of looping forever.
        </p>

        <aside class="ce-info-box">
          <p class="ce-box-label">Pluggable Interface: Role &amp; Content-Kind Model Routing</p>
          <p>
            One model rarely fits every role equally well. Put model selection across all agent roles behind an <strong>Execution &amp; Model Routing interface</strong> with configurable operational profiles by role and content kind (such as <code>code</code>, <code>prose</code>, <code>review</code>, <code>planner</code>, and blind <code>judge</code>), each carrying an optional reasoning effort and ordered cross-provider fallbacks. Record which model and effort ran in attempt evidence, and keep routing in runtime configuration rather than baking vendor names into goal contracts or core code.
          </p>
        </aside>

        <h3>Backtest Your Reviewer Like Production Code</h3>
        <p>
          Do not treat reviewer prompt edits or model swaps as acts of faith. Maintain a versioned corpus of human-labeled examples covering valid changes, real defects, contract misses, and weakened verification, and keep those labels out of the prompt. Run the initial reviewer against the corpus in disposable repos, have a human inspect the errors, and approve both the baseline and separate limits for missed defects and false rejections before turning on unattended runs. Re-run the backtest against that baseline whenever you change the prompt, model, or effort. The local fixture tests verdict parsing, not reviewer quality.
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
          <li>Snapshot one consistent view of the target branch tip and whether that tip is already verified, and run slow commands outside the final promotion lock so you do not hold the lock during builds or tests.</li>
          <li>If the tip moved, rebase onto it and abort cleanly on conflict so a fresh attempt can handle it instead of guessing inside landing. Rerun deterministic gates and path policy on the rebased tree, and require a fresh review verdict plus any required human approval if the reviewed change itself changed.</li>
          <li>Stamp durable landing provenance and build the final candidate commit <em>before</em> running health checks, recording the exact SHA checked in a clean checkout. Under the promotion lock, recheck the live contract and fence and compare the live tip and trusted policy against what you verified. If anything changed, do not promote; reverify under current policy (including any required review or approval) or supersede stale work. Otherwise advance the ref with compare-and-swap from the checked base to the exact checked SHA. Never amend a commit after health checks pass, and bound integration retries.</li>
          <li>Record the verified tip in the local ledger. Because Git and a separate ledger do not share a transaction, reconcile from the ref and commit trailers on restart, and recheck health whenever verified status is uncertain.</li>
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
          <li><strong>Stop at the human boundary.</strong> Inspect landings after the last verified ancestor and consider only recognized engine-owned work. Never revert a human commit or a human-owned PR delivery, and if ownership is uncertain, open a repair goal instead of expanding the rollback.</li>
          <li><strong>Probe newest-first until healthy.</strong> In an isolated sandbox, undo eligible engine changes from newest to oldest until the health check passes, then re-test to narrow down what actually had to be removed.</li>
          <li><strong>Spare innocent changes and land the rollback cleanly.</strong> Restore newer innocent changes one at a time, verifying each. On the final forward rollback commit, stamp <code>{'Rollback-Of: <landing-sha>'}</code> once per removed landing before running final health checks. Revalidate the live tip and trusted rollback policy, then compare-and-swap to the exact checked rollback SHA; never force-rewrite a shared branch.</li>
          <li><strong>Charge only removed landings.</strong> Charge a regression once per removed landing SHA (including on replay), attach the failing evidence, requeue still-current work within its retry budget, and escalate exhausted work. If two changes interacted and could not be separated, record that instead of guessing.</li>
          <li><strong>Handle an external broken tip without blame.</strong> If undoing eligible engine changes still cannot restore health, do not burn retry budgets on innocent in-flight attempts. Open a targeted repair goal and run only repair work until the tip is healthy again.</li>
        </ol>
      </Section>

      <div class="ce-checkpoint">
        <p class="ce-box-label">Invariants &amp; Adversarial Proof Checklist</p>
        <ul>
          <li>A builder that deletes a test, adds a skip marker, writes a hardcoded local path, or violates a doc ratchet is rejected deterministically before review runs.</li>
          <li>An incomplete or conflicting verdict, negative verdict, or confirmed outage never permits promotion. Among reviewer failures only a confirmed outage parks uncharged, and the backtest corpus must meet the human-approved missed-defect and false-rejection limits.</li>
          <li>A diff touching both an auto-land path and a human-gated path resolves to the strictest mode (human-gated), never silently landing.</li>
          <li>Injecting a broken engine commit followed by an innocent engine commit after a human commit triggers culprit-only rollback: only the culprit reverts and re-queues, the innocent commit survives, and the human commit is untouched.</li>
          <li>Landing a commit, rolling it back, wiping the ledger, and restarting requeues the still-current eligible removed contract instead of marking it done from the old landing trailer, and post-land hooks also rerun after pull merges, rollbacks, and verified manual updates.</li>
        </ul>
      </div>
    </EngineLayout>
  );
}
