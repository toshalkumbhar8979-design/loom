import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FlaskConical,
  ShieldCheck,
  Hammer,
  CircleDashed,
  Check,
  Copy,
  MessageSquare,
} from "lucide-react";

const BETA_INSTALL = "npm install -g loomco";
const BETA_FEEDBACK_URL = "https://github.com/toshalkumbhar8979-design/loomcode-beta";

const STATUS = {
  done: "Working",
  now: "In progress",
  next: "Planned",
} as const;

type Status = keyof typeof STATUS;

const STATUS_STYLES: Record<Status, string> = {
  done: "bg-brand-green/10 text-brand-green border-brand-green/30",
  now: "bg-brand-dark/5 text-brand-dark border-brand-dark/25",
  next: "bg-brand-dark/[0.03] text-brand-dark/45 border-brand-dark/10",
};

const STATUS_ICON: Record<Status, typeof CircleDashed> = {
  done: ShieldCheck,
  now: Hammer,
  next: CircleDashed,
};

function StatusBadge({ status }: { status: Status }) {
  const Icon = STATUS_ICON[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.15em] ${STATUS_STYLES[status]}`}
    >
      <Icon className="w-3 h-3" />
      {STATUS[status]}
    </span>
  );
}

const COMPUTER_FEATURES: { label: string; status: Status; note: string }[] = [
  {
    label: "Control primitives",
    status: "done",
    note: "Screenshots, cursor, keyboard input, window focus — built on PowerShell, zero dependencies.",
  },
  {
    label: "Agent loop",
    status: "now",
    note: "The screenshot → decide → click/type loop that drives the computer from a plain-English task.",
  },
  {
    label: "Permission keys",
    status: "now",
    note: "computer:screenshot / computer:input / computer:window, wired into the existing allow / once / always / deny popups.",
  },
  {
    label: "Stuck watchdog",
    status: "now",
    note: "Detects frozen loops and capped action / spend limits — plays a sound and asks you to take over.",
  },
  {
    label: "Floating bar",
    status: "now",
    note: "Always-on-top bar where you type a task and watch every action live (WebView2 frameless window) — currently building.",
  },
  {
    label: "Take over / Resume",
    status: "now",
    note: "When stuck on a login or captcha: [Take over] [Retry] [Abort] with instant input freeze — currently building.",
  },
  {
    label: "Global panic hotkey",
    status: "next",
    note: "Ctrl+Alt+Q aborts any run instantly, no matter what.",
  },
  {
    label: "Audit trail",
    status: "next",
    note: "Every run saved to ~/.loom/computer-runs/ with a full action log and screenshots.",
  },
];

const PHASES = [
  {
    tag: "P1",
    title: "Core",
    status: "done",
    body: "Control primitives, permission keys, the `loom computer` command and the terminal loop. This is what's running today.",
  },
  {
    tag: "P2",
    title: "The bar",
    status: "now",
    body: "The floating always-on-top bar, the /api/computer/* streaming transport, sound + intervention + resume flow. Currently being built.",
  },
  {
    tag: "P3",
    title: "Polish",
    status: "next",
    body: "Vision-model validation, macOS / Linux primitives, and an optional separate loom-computer package.",
  },
] as const;

const SAFETY = [
  "Opt-in twice — the core flag is off everywhere, and headless -p mode can never inject input.",
  "Every action asks first — screenshot, input and window permissions reuse the existing popup machinery.",
  "Ctrl+Alt+Q aborts instantly — a global panic hotkey, always available.",
  "Take-over freezes injection at the primitives level — the agent physically can't type while you're driving.",
  "Danger patterns apply to typed strings — password manager and vault processes are never touched.",
  "The current action is always visible, and the full log is saved after every run.",
];

export function BetaPage() {
  const [copied, setCopied] = useState(false);

  const copyBetaCommand = async () => {
    await navigator.clipboard.writeText(BETA_INSTALL);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="bg-brand-cream min-h-screen pt-24 md:pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        {/* Hero */}
        <div className="animate-fade-down">
          <p className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-brand-dark/45">
            <FlaskConical className="w-3.5 h-3.5" />
            Beta
          </p>
          <h1 className="mt-6 text-4xl md:text-6xl text-brand-dark tracking-tight">
            What&apos;s in beta right now
          </h1>
          <p className="mt-6 max-w-2xl text-brand-dark/70 leading-relaxed">
            These features are early, experimental, and being built in the open. The biggest one is{" "}
            <span className="text-brand-dark font-medium">Computer Use</span> —{" "}
            <span className="font-medium">it&apos;s built halfway</span>. The core already works in
            the terminal; the floating bar and the intervention flow are being worked on right now.
          </p>
        </div>


        {/* Computer Use */}
        <section className="mt-16">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h2 className="text-2xl md:text-3xl text-brand-dark tracking-tight">
              🖥️ Computer Use
            </h2>
            <code className="text-sm text-brand-dark/55">/loom computer</code>
            <span className="ml-auto inline-flex items-center rounded-full bg-brand-dark/5 border border-brand-dark/15 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-brand-dark/60">
              Built halfway
            </span>
          </div>
          <p className="mt-4 max-w-2xl text-brand-dark/70 leading-relaxed">
            The vision: you type a task like <em>&ldquo;organize my downloads by type&rdquo;</em>,
            and the agent drives your computer — screenshot, decide, click, type, repeat. When it
            gets stuck on a login or captcha, it plays a sound and asks:{" "}
            <em>&ldquo;Need you: …&rdquo;</em> with <span className="font-medium">[Take over]</span>{" "}
            <span className="font-medium">[Retry]</span>{" "}
            <span className="font-medium">[Abort]</span>. You handle it, click resume, and the loop
            continues. When it finishes: a soft ding and a summary card —{" "}
            <em>&ldquo;14 actions, 2 min&rdquo;</em>.
          </p>

          {/* Feature status board */}
          <div className="mt-8 rounded-2xl border border-brand-dark/10 bg-brand-light/60 p-6 md:p-8">
            <p className="text-xs tracking-[0.25em] uppercase text-brand-dark/45">
              Feature status
            </p>
            <ul className="mt-5 space-y-4">
              {COMPUTER_FEATURES.map((feature) => (
                <li
                  key={feature.label}
                  className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-4"
                >
                  <div className="sm:w-44 shrink-0">
                    <StatusBadge status={feature.status} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-brand-dark">{feature.label}</p>
                    <p className="mt-0.5 text-sm text-brand-dark/60 leading-relaxed">
                      {feature.note}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Phases */}
        <section className="mt-16">
          <h2 className="text-2xl md:text-3xl text-brand-dark tracking-tight">Roadmap</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {PHASES.map((phase) => (
              <div
                key={phase.tag}
                className={`rounded-2xl border p-6 ${
                  phase.status === "done"
                    ? "border-brand-green/30 bg-brand-green/5"
                    : phase.status === "now"
                      ? "border-brand-dark/25 bg-brand-light"
                      : "border-brand-dark/10 bg-transparent"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs tracking-[0.25em] uppercase text-brand-dark/45">
                    {phase.tag}
                  </p>
                  <StatusBadge status={phase.status} />
                </div>
                <h3 className="mt-3 text-lg text-brand-dark tracking-tight">{phase.title}</h3>
                <p className="mt-2 text-sm text-brand-dark/60 leading-relaxed">{phase.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Safety */}
        <section className="mt-16">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-brand-green" />
            <h2 className="text-2xl md:text-3xl text-brand-dark tracking-tight">Safety model</h2>
          </div>
          <p className="mt-3 text-sm text-brand-dark/55">
            Non-negotiable, from day one. An agent that touches your computer earns trust by being
            interruptible and auditable at every step.
          </p>
          <ul className="mt-6 space-y-3">
            {SAFETY.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-[7px] w-1.5 h-1.5 rounded-full bg-brand-green shrink-0" />
                <p className="text-sm text-brand-dark/70 leading-relaxed">{item}</p>
              </li>
            ))}
          </ul>
        </section>



        {/* Also in beta */}
        <section className="mt-16">
          <h2 className="text-2xl md:text-3xl text-brand-dark tracking-tight">Also in beta</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-brand-dark/10 bg-brand-light/60 p-6">
              <StatusBadge status="now" />
              <h3 className="mt-3 text-lg text-brand-dark tracking-tight">VS Code extension</h3>
              <p className="mt-2 text-sm text-brand-dark/60 leading-relaxed">
                Scaffolded v0.0.1 — chat terminal, selection Q&amp;A, docked Loom web panel with
                health polling and a status-bar item. Being validated in the Extension Development
                Host before publishing.
              </p>
            </div>
            <div className="rounded-2xl border border-brand-dark/10 bg-brand-light/60 p-6">
              <StatusBadge status="next" />
              <h3 className="mt-3 text-lg text-brand-dark tracking-tight">Desktop bar</h3>
              <p className="mt-2 text-sm text-brand-dark/60 leading-relaxed">
                A cross-platform packaged version of the floating bar (Tauri / Electron) is on the
                radar if the WebView2 path ships well. Plus session cleanup tooling and
                dependency-watch audits.
              </p>
            </div>
          </div>
        </section>

        {/* Try the beta */}
        <section className="mt-16 rounded-2xl border border-brand-dark/15 bg-brand-dark p-8 md:p-10">
          <p className="text-xs tracking-[0.25em] uppercase text-brand-cream/50">
            Want to try the beta?
          </p>
          <h2 className="mt-3 text-2xl md:text-3xl text-brand-cream tracking-tight">
            Install the beta build
          </h2>
          <p className="mt-3 max-w-xl text-sm text-brand-cream/60 leading-relaxed">
            Things are moving fast and rough edges are expected — you&apos;ll be running the exact
            build we&apos;re working on. Install it globally with npm:
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <code className="inline-flex items-center rounded-full bg-brand-cream/10 border border-brand-cream/15 px-5 py-3 font-mono text-sm text-brand-cream">
              <span className="text-brand-cream/40 select-none">$&nbsp;</span>
              {BETA_INSTALL}
            </code>
            <button
              type="button"
              onClick={copyBetaCommand}
              className="inline-flex items-center gap-2 rounded-full border border-brand-cream/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-cream hover:bg-brand-cream/10 transition-colors"
              aria-label="Copy beta install command"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="mt-4 text-xs text-brand-cream/40">
            Requires Node.js 18+. Windows-first right now — macOS and Linux support is on the
            roadmap.
          </p>
        </section>

        {/* Feedback */}
        <section className="mt-8 rounded-2xl border border-brand-dark/10 bg-brand-light/60 p-8 md:p-10">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-brand-green" />
            <h2 className="text-2xl md:text-3xl text-brand-dark tracking-tight">
              Feedback on the beta
            </h2>
          </div>
          <p className="mt-3 max-w-xl text-sm text-brand-dark/60 leading-relaxed">
            Beta exists because of feedback. If something breaks, feels weird, or you have an idea
            for Computer Use — open an issue on GitHub and it goes straight into the build queue.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={BETA_FEEDBACK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-6 py-3 bg-brand-dark text-white text-sm tracking-wide uppercase rounded-full hover:bg-brand-green transition-colors"
            >
              Share feedback
            </a>
            <span className="text-sm text-brand-dark/45">
              Bug reports · feature ideas · UX complaints — all welcome
            </span>
          </div>
        </section>

        {/* CTA */}
        <div className="mt-16 flex flex-wrap items-center gap-4">
          <Link
            to="/docs"
            className="inline-flex items-center px-6 py-3 bg-brand-dark text-white text-sm tracking-wide uppercase rounded-full hover:bg-brand-green transition-colors"
          >
            Read the docs
          </Link>
          <Link
            to="/"
            className="text-sm tracking-wide uppercase text-brand-dark/60 hover:text-brand-dark transition-colors"
          >
            ← Back home
          </Link>
        </div>
      </div>
    </div>
  );
}
