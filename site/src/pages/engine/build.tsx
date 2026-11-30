import { EngineLayout } from "@/layouts/EngineLayout";
import { Section } from "@/components/content/Section";

export function EngineBuildPage() {
  return (
    <EngineLayout title="Build and Test Your Engine">
      <header class="ce-intro">
        <h1>Build and Test Your Engine</h1>
        <p>Start by landing one change in a throwaway Git repo. Make sure a bad review or a crash cannot advance the branch incorrectly before adding a planner, a second repo, or fleet supervision.</p>
      </header>

      <Section id="build-order">
        <h2>Build in This Order</h2>
        <p>
          Build in the language the operator chose. If they named a target repo, keep it as the target. Otherwise, start with the local fixture and later use the engine’s own repo to test whether it can improve itself. Use other targets only with explicit authorization. Configure the engine source repo, target branch, authorized providers and limits, and check commands separately. Stay in disposable local repos until you have permission to use a real target, credentials, or remote.
        </p>
        <ol>
          <li>
            <strong>Land one change locally.</strong> Use fixture builder and reviewer adapters with real Git and real checks. Verify that an accepted change lands once, a bad verdict leaves the branch unchanged, and recovery after a crash or ledger wipe does not land it again. Expose <code>run</code>, <code>status</code>, and a credential-free <code>selfcheck</code>.
          </li>
          <li>
            <strong>Give the builder real tools.</strong> Show that it can <a href="/engine/verification-and-landing#builder-tools">read, edit, and run tests</a> in its workspace, but cannot write outside it, alter verification policy, or leave child processes running. Use the engine’s normal entry point and independent review to land a real change to the engine itself.
          </li>
          <li>
            <strong>Keep one repo moving.</strong> Add persistent scheduling, a bounded planner, approval waits, recovery, and budgets. Check that the planner pursues the approved objective after the seed queue drains, and that unrelated work keeps moving while a goal waits. Inject a regression and make sure only the change that caused it is charged. With a broken tip and no safe rollback, admit only repair work. Restart mid-run and show what wakes next. Pass the single-repo cases in <a href="/engine/fleet-and-proof#adversarial-proof-matrix">proof rows 1–7</a> before handoff.
          </li>
          <li>
            <strong>Add a second repo and a peer.</strong> Run the same executable, loop, planner, and repair cycle against a second repo with its own config, checks, and state, rather than putting external targets on a weaker one-shot queue that pushes operators into writing wrapper scripts. Race two peers and check that only one lands, sync preserves human work, and downstream artifacts stay current (proof row 8). A language port is not a second-repo test.
          </li>
          <li>
            <strong>Test fleet operation.</strong> Add resumable events, bounded operator views, discovery, and fleet supervision. Show that status responds while probes stall, unsafe upgrades are blocked or rolled back, and the engine meets the <a href="/engine/fleet-and-proof#readiness">final readiness bar</a>.
          </li>
        </ol>
        <h3>When to Hand Off</h3>
        <p>
          One change to the engine itself is not enough. Wait until step 3 passes, including the human-approved reviewer quality baseline. Give the operator the verified commit, the <code>run</code>, <code>status</code>, <code>drain</code>, and <code>selfcheck</code> commands, the evidence location, and any known limits. If a check is missing, delay handoff but keep unrelated authorized work moving. The engine can continue with steps 4–5 under the same approved objective if authorized.
        </p>
        <p>
          Record the approved objective, current milestone, how you verified it, and what remains in version control. Seed one small goal for the next missing check; let the planner propose the next step when the queue drains. Never let a worker replace or restart its own engine. Stop when the readiness checks pass and the objective is met. Get human approval before changing the language, target, providers, or direction. A blocker does not authorize a change in scope.
        </p>
        <p>
          Never build an outer bootstrap driver or wrapper script around the engine to feed goals or drive repairs while the engine is still incomplete. While the engine is below the self-sustaining threshold, work directly with your coding agent (such as Copilot, Claude, or Codex) to build and fix the engine itself until watch mode, diagnostic repair retries, planning, and native dashboard state reading live inside the engine and it can take over on its own repository and external targets without a wrapper.
        </p>
      </Section>

      <Section id="first-run">
        <h2>First Run: A Local Fixture</h2>
        <p>Use a disposable local repo without credentials or network access. Create and commit these four executable files on <code>engine-demo</code>; the guide does not ship them:</p>
        <ul>
          <li><code>greet</code> prints <code>bye</code> with no arguments and <code>version</code> with any argument.</li>
          <li><code>check</code> fails unless <code>./greet</code> prints <code>hello</code>.</li>
          <li><code>health</code> checks that <code>./greet --version</code> prints <code>version</code>. It already passes on the seed commit.</li>
          <li><code>metric</code> prints <code>1</code> if <code>./check</code> passes and <code>0</code> otherwise. It exits zero either way.</li>
        </ul>
        <p>The fixture builder changes only the no-argument output. Here’s one way to express the settings in <code>engine.json</code>. Read settings from a trusted source, never the candidate’s working tree.</p>
        <pre><code>{`{
  "branch": "engine-demo",
  "checks": ["./check"],
  "healthChecks": ["./health"],
  "protectedPaths": ["engine.json", "goals/**", "check", "health", "metric"],
  "limits": { "attemptSeconds": 60, "maxAttempts": 3 },
  "models": { "code": "fixture-builder", "review": "fixture-reviewer" }
}`}</code></pre>
        <p>
          Run <code>engine selfcheck</code> with credentials unset and the network off. It creates throwaway repos with <a href="/engine/state-and-contracts#contract-example">the greet contract</a>, checks that <code>check</code> initially fails, and runs fixture providers through the real loop. Exit zero only if all three cases pass:
        </p>
        <ul>
          <li>A valid accept advances the ref once.</li>
          <li>An incomplete verdict (<code>{'{"accept":true}'}</code>) leaves the ref unchanged.</li>
          <li>After a crash between ref advance and ledger update, and separately after a ledger wipe, replay does not rebuild or land the change again.</li>
        </ul>
        <p>
          Example status lines: <code>greet landed; evidence runs/a1/</code> and <code>greet rejected: malformed verdict; evidence runs/a2/</code>. Authorized readers can inspect those runs directly. This checks the basic loop, not live tool use or final readiness.
        </p>
      </Section>
    </EngineLayout>
  );
}
