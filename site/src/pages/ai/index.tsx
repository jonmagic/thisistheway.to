import { AILayout } from "@/layouts/AILayout";
import { Callout } from "@/components/content/Callout";
import { Section } from "@/components/content/Section";
import { RelatedLinks } from "@/components/content/RelatedLinks";
import { LoopNavigator } from "@/components/nav/LoopNavigator";

export function AIIndex() {
  return (
    <AILayout
      title="Build with AI Agents"
      subtitle="Turning misses into systemic improvements"
      isIndex
    >
      <Section id="improvement-loop">
        <h2>The Improvement Loop</h2>
        <p>
          Every agent miss is a learning opportunity. The goal isn't to prevent
          all failures—it's to build systems that learn from them.
        </p>
        <p>
          Agents don't fail because they're lazy. They fail because they can't
          see. Sometimes the information isn't present. Sometimes there's no
          feedback loop. Sometimes we gave them too much freedom.
        </p>
        <p>
          So the job isn't to write the perfect prompt. The job is to{" "}
          <strong>
            design an environment where the easiest path is the correct one
          </strong>
          .
        </p>

        <Callout variant="field-note">
          <p>
            The best teams treat agent failures like production incidents—worthy
            of postmortems and systemic fixes, not just quick patches.
          </p>
        </Callout>
      </Section>

      <Section id="the-loop">
        <h2>The Loop</h2>
        <p>When something goes wrong, the response pattern is:</p>

        <LoopNavigator />

        <ol>
          <li>
            <strong>Capture the miss</strong> — What did the agent do? What did
            reality say?
          </li>
          <li>
            <strong>Diagnose</strong> — What didn't it see? Missing data,
            constraint, feedback, or boundaries?
          </li>
          <li>
            <strong>Choose a primitive</strong> — Observability, instructions,
            tooling, guardrails, or verification?
          </li>
          <li>
            <strong>Encode as artifact</strong> — Version-controlled, repeatable,
            not just memory.
          </li>
          <li>
            <strong>Promote to gate</strong> — When it's worth enforcing, make it
            a gate.
          </li>
        </ol>

        <h3>Worked example: Catch a false success</h3>
        <p>
          An agent reports that a service is ready because <code>grep -q ready</code>{" "}
          returned 0. The check also finds <code>ready</code> inside{" "}
          <code>not-ready</code>. Use <code>grep -Fxq ready</code> to match the
          whole line literally.
        </p>
        <pre><code>{`rc=0
printf '%s\\n' not-ready | grep -q ready || rc=$?
printf '%s\\n' "$rc"

rc=0
printf '%s\\n' not-ready | grep -Fxq ready || rc=$?
printf '%s\\n' "$rc"

rc=0
printf '%s\\n' ready | grep -Fxq ready || rc=$?
printf '%s\\n' "$rc"`}</code></pre>
        <p>
          After each pipeline, the next line prints the saved grep exit status.
          Expect 0, 1, and 0 on separate lines: the false success, the corrected
          rejection, and the valid match. Add one regression test for this check
          that expects exit 1 for <code>not-ready</code> and exit 0 for{" "}
          <code>ready</code>.
        </p>

        <Callout variant="gate-candidate">
          <p>
            If you've fixed the same class of miss twice this week, it's time to
            consider making it a gate.
          </p>
        </Callout>
      </Section>

      <Section id="explore">
        <h2>Explore the Framework</h2>
        <ul>
          <li>
            <a href="/ai/primitives">The Five Levers</a> — What you can change
          </li>
          <li>
            <a href="/ai/miss-taxonomy">How Agents Fail</a> — Common failure
            patterns
          </li>
          <li>
            <a href="/ai/graduation">Tightening the Loop</a> — When guidance
            becomes enforcement
          </li>
        </ul>
      </Section>

      <RelatedLinks
        links={[
          {
            href: "https://jonmagic.com/posts/turning-agent-misses-into-systemic-improvements/",
            title: "Turning Agent Misses into Systemic Improvements",
            source: "jonmagic.com",
          },
          {
            href: "https://agentconfig.org",
            title: "Agent Config Reference",
            source: "agentconfig.org",
          },
        ]}
      />
    </AILayout>
  );
}
