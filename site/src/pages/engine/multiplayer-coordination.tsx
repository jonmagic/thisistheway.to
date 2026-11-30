import { EngineLayout } from "@/layouts/EngineLayout";
import { Section } from "@/components/content/Section";
import { MultiplayerSyncDiagram } from "@/components/diagrams/ContinuousDiagrams";

export function MultiplayerCoordinationPage() {
  return (
    <EngineLayout title="5. Multiplayer, Multi-Repo & Distributed Coordination">
      <header class="ce-intro">
        <p class="ce-eyebrow">Chapter 05 • Teams, Peer Machines &amp; Sibling Repos</p>
        <h1>Multiplayer, Multi-Repo &amp; Distributed Coordination</h1>
        <p>
          Sooner or later you run the engine across multiple machines, let teammates push alongside it, and coordinate repositories that depend on one another. Put intake transports, remote sync, and distributed leases behind explicit interfaces so a solo developer can start with plain Git adapters while a larger team can swap in databases, lock services, or hosted trackers without rewriting the orchestrator.
        </p>
      </header>

      <Section id="multiplayer-coordination-overview">
        <h2>Sharing Work Across Humans and Peer Machines</h2>
        <p>
          Because Chapter 1 separates durable intent and landing provenance from local operational state, teammates and multiple machines already read the same authoritative truth. Humans can push ordinary commits at any time, and peer engines rebase cleanly onto teammate work before landing. Scaling from one laptop to a team requires three clean interfaces: pluggable intake transports, non-destructive remote sync, and atomic distributed claim leases.
        </p>

        <MultiplayerSyncDiagram />
      </Section>

      <Section id="pluggable-intake">
        <h2>Pluggable Intake &amp; Approval Transport Interface</h2>
        <p>
          Keep the core orchestrator agnostic about where teammates propose work or click approve. Every team surface acts as a thin adapter behind the <strong>Intake &amp; Approval Transport interface</strong> that writes standard goal or objective contracts into the store governed by Chapter 4’s admission policy:
        </p>

        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">Suggested Default Adapter: CLI, Proposal PRs &amp; Local Dashboard</h3>
            <p>
              Commit objectives directly via CLI, turn rough tickets into researched proposal PRs that activate only on merge, and approve or dismiss parked items from an authenticated, opt-in local triage UI that revalidates every action against current authoritative state.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Alternative Adapters: Trackers, Chat Ops &amp; Web Apps</h3>
            <p>
              Implement the exact same interface with Jira, Linear, Slack commands, RFC directories, or internal engineering portals. Whatever surface you choose, key outbound status callbacks by run or event marker so retries and peer machines never post duplicate comments.
            </p>
          </div>
        </div>
      </Section>

      <Section id="distributed-leases-and-sync">
        <h2>Distributed Lease &amp; Bidirectional Sync Interface</h2>
        <p>
          Running workers on two machines introduces two races: both machines may build the same ready goal simultaneously, and remote commits may arrive while a local checkout is busy. Handle both behind a <strong>Distributed Lease &amp; Sync interface</strong>.
        </p>
        <p>
          For sync, never dirty a human’s active working tree or force-push shared history. The suggested Git default combines an <strong>in-memory 3-way merge pull</strong> (or dedicated sync worktree) with <strong>verified fast-forward-only pushes</strong> that rebase and re-run health checks before pushing; teams on hosted merge queues can plug into that API instead.
        </p>
        <p>
          For distributed claim arbitration, require an <strong>atomic compare-and-swap (CAS) lease</strong> with a TTL, periodic heartbeat, and clock-skew margin. Dedicated non-branch Git refs (such as <code>refs/leases/&lt;goal-id&gt;</code>) give you CAS semantics with zero extra infrastructure; Redis, etcd, DynamoDB, or Postgres conditional locks fit the exact same interface:
        </p>
        <ol>
          <li><strong>Acquire with CAS.</strong> Create or reclaim a lease only when the expected prior state matches (empty or past <code>expiry + clock_skew_margin</code>). If two machines race, exactly one succeeds and the other immediately picks a different goal.</li>
          <li><strong>Distinguish lease loss from transient network glitches.</strong> Real multi-day runs expose brief timeouts and ambiguous push results where a write succeeds remotely after timing out locally. Tolerate transient failures while safely inside the lease TTL, reconcile observed remote state rather than relying blindly on a stale local SHA, retry a transient final renewal before discarding verified work, and bound the entire lease operation end-to-end.</li>
          <li><strong>Always deduplicate at landing via durable provenance.</strong> Leases save tokens; they are never the sole guard against double landing. If Machine A goes offline, its lease expires, Machine B lands the goal, and Machine A wakes up later, Machine A checks landing provenance inside its landing critical section, sees the contract hash already landed, and discards its duplicate cleanly.</li>
        </ol>

        <div class="ce-failure-box">
          <p class="ce-box-label">Failure Mode Prevented: Discarding Verified Work on a Brief Network Glitch</p>
          <p>
            Aborting an attempt on the first transient claim-renewal hiccup, or letting a timed-out remote push leave local claim state stale until lease expiry, wastes completed, verified work. Separate confirmed lease loss (another machine owns the lease) from temporary unavailability (retry cleanly inside the remaining TTL).
          </p>
        </div>
      </Section>

      <Section id="multi-repo-coordination">
        <h2>Coordinating Multiple Repositories &amp; Sibling Dependencies</h2>
        <p>
          Once an engine builds libraries and applications across several repositories, the useful unit of work becomes a cross-repository handoff rather than a standalone unit test. Start by making the target repository and branch explicit in both <code>run</code> and <code>status</code>, and run external target repositories through the exact same loop, planner, and repair path you use for self-hosting instead of a weaker one-shot queue that pushes operators into writing wrapper scripts. Verify isolation by running the same executable on two fixture projects with different checks and overlapping goal IDs so each target keeps its own ambition, checks, state, and evidence and neither run writes to a human checkout. Once isolation holds, four patterns keep multi-repo fleets sane and prove one repository can consume another’s verified output:
        </p>

        <div class="ce-grid-2">
          <div class="ce-card">
            <h3 class="ce-card-title">Read-Only Portable References</h3>
            <p>
              Let Repo A inspect sibling Repo B strictly read-only through relative paths or configured environment variables, never through shared mutable worktrees or hardcoded machine-local paths.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Consumer-Driven Integration Gates</h3>
            <p>
              A library’s definition of done belongs to its consumers. Pair unit tests with reciprocal integration, recovery, and workload-compatibility checks that run against the packaged output downstream apps actually import.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Declared Artifact Freshness</h3>
            <p>
              Treat untracked build outputs (<code>dist/</code>, wheels, generated types) as an explicit integration contract using Chapter 2’s <code>postLand</code> and post-pull/rollback rebuild hooks so sibling integration gates never test stale builds.
            </p>
          </div>
          <div class="ce-card">
            <h3 class="ce-card-title">Branch Policy as a Safety Boundary</h3>
            <p>
              Separate exploratory or prototype repositories pinned to an isolated working branch (hard rule: never push to <code>main</code>) from mature library repositories publishing verified packages and handoffs.
            </p>
          </div>
        </div>
      </Section>

      <div class="ce-checkpoint">
        <p class="ce-box-label">Invariants &amp; Adversarial Proof Checklist</p>
        <ul>
          <li>Any intake adapter (CLI, proposal PR, issue tracker, or dashboard action) writes into the same contract store without touching orchestrator scheduling code, and repeated status callbacks deduplicate cleanly.</li>
          <li>Starting two machines against the same ready goal causes exactly one to win the CAS lease while the peer moves immediately to another goal.</li>
          <li>Injecting a single transient lease-renewal timeout inside the valid TTL retries cleanly without discarding verified work, while an ambiguous remote timeout reconciles against observed remote state.</li>
          <li>Waking a previously disconnected machine after a peer already landed the goal triggers landing-time provenance deduplication so zero duplicate commits land.</li>
          <li>Cross-repository checks verify portable references (rejecting hardcoded local paths) and current sibling build artifacts rather than stale local outputs.</li>
        </ul>
      </div>
    </EngineLayout>
  );
}
