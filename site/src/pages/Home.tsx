import { Footer } from "@/components/Footer";

interface Post {
  title: string;
  href: string;
}

const posts: readonly Post[] = [
  { title: "The Engine Runs. Now What?", href: "https://jonmagic.com/posts/the-engine-runs-now-what/" },
  { title: "Building a Continuous Software Engine the Hard Way", href: "https://jonmagic.com/posts/building-a-continuous-software-engine-the-hard-way/" },
  { title: "Surviving the AI Squeeze", href: "https://jonmagic.com/posts/surviving-the-ai-squeeze/" },
  { title: "Trusted Does Not Mean Unlimited", href: "https://jonmagic.com/posts/trusted-does-not-mean-unlimited/" },
  { title: "The Work Can Look Done Before the Thinking Is Done", href: "https://jonmagic.com/posts/the-work-can-look-done-before-the-thinking-is-done/" },
  { title: "The Feedback Loop I Was Missing", href: "https://jonmagic.com/posts/the-feedback-loop-i-was-missing/" },
  { title: "Turning Agent Misses into Systemic Improvements", href: "https://jonmagic.com/posts/turning-agent-misses-into-systemic-improvements/" },
  { title: "Designing Collaborations, Not Just Automations", href: "https://jonmagic.com/posts/designing-collaborations-not-just-automations/" },
  { title: "Context Rules Everything Around Me", href: "https://jonmagic.com/posts/context-rules-everything-around-me/" },
  { title: "A Practical Guide to Writing with AI", href: "https://jonmagic.com/posts/a-practical-guide-to-writing-with-ai/" },
];

const aiTopics: readonly Post[] = [
  { title: "AI primitives", href: "/ai/primitives" },
  { title: "Miss taxonomy", href: "/ai/miss-taxonomy" },
  { title: "Graduating fixes into systemic improvements", href: "/ai/graduation" },
];

const engineTopics: readonly string[] = [
  "State and contracts",
  "Verification and landing",
  "Liveness and recovery",
  "Ambition and steering",
  "Multiplayer coordination",
  "Fleet operations",
];

const focusClass =
  "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blueprint-500 dark:focus-visible:outline-blueprint-400";
const linkClass =
  `rounded-sm text-blueprint-500 underline underline-offset-4 hover:text-slate-900 dark:text-blueprint-400 dark:hover:text-white ${focusClass}`;
const cardClass =
  "rounded-lg border border-slate-200 bg-slate-50 p-6 text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300";
const cardTitleClass =
  "text-xl font-semibold text-blueprint-500 dark:text-blueprint-400";

export function Home() {
  return (
    <main class="min-h-screen bg-white dark:bg-slate-900 transition-colors [&_footer_a:focus-visible]:outline-2 [&_footer_a:focus-visible]:outline-offset-4 [&_footer_a:focus-visible]:outline-blueprint-500 dark:[&_footer_a:focus-visible]:outline-blueprint-400">
      <div class="mx-auto max-w-5xl px-6 py-16">
        <h1 class="text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
          ThisIsTheWay<span class="text-slate-400 dark:text-slate-500">.to</span>
        </h1>
        <p class="mt-4 max-w-prose text-slate-700 dark:text-slate-300">
          This site has practical guides for building software with AI agents, written by Jonathan Hoyt from his own engineering work.
        </p>

        <nav
          aria-label="Guides"
          class="mt-8 grid grid-cols-1 items-start gap-6 md:grid-cols-2"
        >
          <div class={cardClass}>
            <h2 class={cardTitleClass}>
              <a href="/ai" class={linkClass}>Build with AI Agents</a>
            </h2>
            <p class="mt-1 font-medium">Turning misses into systemic improvements</p>
            <p class="mt-3">
              Diagnose agent failures and turn recurring fixes into instructions, tools, or verification gates.
            </p>
            <ul class="mt-3 list-disc space-y-1 pl-5">
              {aiTopics.map(({ title, href }) => (
                <li key={href}><a href={href} class={linkClass}>{title}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <a href="/engine" class={`${cardClass} block hover:border-blueprint-500 dark:hover:border-blueprint-400 ${focusClass}`}>
              <h2 class={cardTitleClass}>Build a Continuous Software Engine</h2>
              <p class="mt-3">
                Build a deterministic engine that helps coding agents make continuous, verified progress in your repositories.
              </p>
              <ul class="mt-3 list-disc space-y-1 pl-5">
                {engineTopics.map((title) => <li key={title}>{title}</li>)}
              </ul>
            </a>
            <p class="mt-4">
              <a
                href="/engine/build"
                class={`inline-block rounded-lg bg-blueprint-500 px-5 py-3 text-lg font-semibold text-white hover:bg-slate-900 dark:bg-blueprint-400 dark:text-slate-900 dark:hover:bg-white ${focusClass}`}
              >
                Ready to build your engine? Start here.
              </a>
            </p>
          </div>
        </nav>

        <section aria-labelledby="writing-title" class="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800">
          <h2 id="writing-title" class="text-2xl font-bold text-slate-900 dark:text-white">Writing</h2>
          <ul class="mt-4 space-y-3">
            {posts.map(({ title, href }) => (
              <li key={href}><a href={href} class={linkClass}>{title}</a></li>
            ))}
          </ul>
          <p class="mt-5">
            <a href="https://jonmagic.com" class={linkClass}>More writing on jonmagic.com</a>
          </p>
        </section>

        <Footer />
      </div>
    </main>
  );
}
