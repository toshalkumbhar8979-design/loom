import { useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  FlaskConical,
  ShieldCheck,
  Hammer,
  CircleDashed,
  Check,
  Copy,
  MessageSquare,
  Sparkles,
  FileText,
  ChevronDown,
  ExternalLink,
  Download,
} from "lucide-react";
import changelogRaw from "../../CHANGELOG.md?raw";
import changelogUrl from "../../CHANGELOG.md?url";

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
    status: "done",
    note: "LOOK → ACT → VERIFY in a single step — live screen OCR drives the loop, and every click/type/key/scroll ends with an auto-verify OCR snapshot.",
  },
  {
    label: "Permission keys",
    status: "now",
    note: "computer:screenshot / computer:input / computer:window, wired into the existing allow / once / always / deny popups.",
  },
  {
    label: "Stuck watchdog",
    status: "done",
    note: "Detects frozen loops and capped action / spend limits — now also covers the live-OCR read step; plays a sound and asks you to take over.",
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
    body: "Control primitives, permission keys, the `loom computer` command and the terminal loop — now with live screen OCR, auto-verify and background operation. This is what's running today.",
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

type ChangelogEntry = {
  title: string;
  code?: string;
  body: ReactNode;
};

const CHANGELOG: ChangelogEntry[] = [
  {
    title: "LIVE screen OCR",
    code: "src/computer/screen-ocr.js",
    body: (
      <>
        One fast local pass captures the desktop and reads it with the native Windows OCR engine (
        <Code>Windows.Media.Ocr</Code> via a single PowerShell pass, ~0.5s) — returning every text
        line with its pixel bounding box as a SCREEN MAP (<Code>[x, y] text</Code>). No image is
        ever encoded, saved for, or sent to any model — the model receives text only. Fallback for
        Linux / missing OCR languages: <Code>tesseract.js</Code> word boxes (WASM, Apache-2.0,
        free/offline). The map refreshes the click coordinate space, so <Code>[x,y]</Code> points
        feed directly into <Code>computer_click</Code> / <Code>computer_scroll</Code>.
      </>
    ),
  },
  {
    title: "computer_screen_text tool",
    body: (
      <>
        Instant live OCR for the agent&apos;s LOOK step — text + click points, no image. The
        identical-frame watchdog now covers it, and the computer-mode system prompt prefers it over{" "}
        <Code>computer_screenshot</Code> for reading tasks. Accepts{" "}
        <Code>window:&quot;&lt;title or process&gt;&quot;</Code> to read ONE app window.
      </>
    ),
  },
  {
    title: "Green OCR indicator dot",
    body: (
      <>
        Every live OCR pass pulses a small click-through green dot at the TOP-RIGHT corner of the
        region being read — the whole screen, or the specific window — so you always know when and
        where your screen is being read (same long-lived WPF overlay pattern as the click ripple;
        torn down with the run&apos;s cleanup). Also fixed a WPF bug where the overlay
        window&apos;s <Code>Opacity = 0</Code> made the dot (and the click ripple) invisible.
      </>
    ),
  },
  {
    title: "Fast OCR after every step",
    body: (
      <>
        A persistent warm OCR worker (one long-lived PowerShell process instead of a fresh 2–4s
        spawn per read) drops each read to{" "}
        <span className="font-medium text-brand-dark">~0.4s</span> (~10x faster). Every{" "}
        <Code>computer_click</Code> / <Code>computer_type</Code> / <Code>computer_key</Code> /{" "}
        <Code>computer_scroll</Code> result now ends with an{" "}
        <span className="font-medium text-brand-dark">AUTO-VERIFY OCR snapshot</span> — what text
        sits under the cursor now + the top screen lines — so the agent gets LOOK + ACT + VERIFY in
        a single step, with precise <Code>[x, y]</Code> coordinates refreshed after every action.
        The worker is pre-warmed at <Code>loom computer</Code> startup and torn down on exit.
      </>
    ),
  },
  {
    title: "Rate-limit-proof computer mode",
    body: (
      <>
        Requests cut from ~14,800 to{" "}
        <span className="font-medium text-brand-dark">~6,600 tokens</span> (lean computer-mode
        system prompt without LOOM.md/skills, 40-line pre-read cap, 1,500-token completion cap,
        screen-block history pruning — old OCR maps and auto-verify digests are dropped from every
        request, so the prompt no longer grows with each step). 429/413 rate-limit errors now back
        off 15–60s and retry automatically instead of failing the task — fits Groq free tier (8,000
        tokens/minute).
      </>
    ),
  },
  {
    title: "True background operation (focus-and-restore)",
    body: (
      <>
        New <Code>computer_background {"{on:true}"}</Code> tool: the agent enables it when the user
        is watching/using the machine. Input actions then borrow focus for a split second and the
        user&apos;s own foreground window (their video, their work) is{" "}
        <span className="font-medium text-brand-dark">automatically restored</span> the moment each
        action lands — the screen is never hijacked. Focus is captured on every{" "}
        <Code>computer_window_focus</Code> and restored after click/type/key/scroll, at task end,
        and on exit. Auto-verify and pre-reads of the task app are read via background window OCR,
        so the user&apos;s foreground screen (Netflix, etc.) is never scanned or clicked. The
        system prompt now mandates: tasks naming an app are executed inside that app via
        window-scoped reads, and every task ends with a one-line summary.
      </>
    ),
  },
  {
    title: "Local models are auto-detected",
    body: (
      <>
        The LOCAL provider no longer uses a hardcoded model list — it queries the local server
        (Ollama <Code>/api/tags</Code>) and <Code>/models</Code> only offers models that are
        actually installed (15s cache, offline fallback list kept for when the server is down).
        Fixes the &quot;model does not exist on this provider&quot; 404s for locally-pulled models.
      </>
    ),
  },
  {
    title: 'Task pre-read ("complete from here")',
    body: (
      <>
        Every <Code>loom computer</Code> task (and every &quot;Need you&quot; answer) now starts
        with a live OCR pre-read of the current screen. Continuations after a stop (watchdog,
        take-over, panic→resume) tell the agent exactly where things stand so it CONTINUES from
        where it left off instead of bashing at a stale mental model or restarting blind.
      </>
    ),
  },
  {
    title: "No-image screenshot mode",
    body: (
      <>
        For non-vision models — or when <Code>config.ocr = &apos;always&apos;</Code> —{" "}
        <Code>computer_screenshot</Code> swaps the image for the live OCR map and omits the image
        field entirely: pixels never leave the machine, for any model.
      </>
    ),
  },
  {
    title: "Free, local OCR for tool-result images",
    code: "src/core/ocr.js",
    body: (
      <>
        Tool images that still travel (vision models, <Code>ocr: &apos;auto&apos;</Code>) can be
        decoded on the user&apos;s machine with Tesseract (<Code>tesseract.js</Code>, WASM —
        Apache-2.0, no native builds, no cloud service, no API key, zero cost). The trained English
        model is downloaded once from the free tessdata CDN and cached under{" "}
        <Code>~/.loom/ocr/</Code>; later runs are fully offline. New <Code>ocr</Code> config key (
        <Code>~/.loom/config.json</Code>): <Code>&apos;auto&apos;</Code> (default — OCR text for
        non-vision models, real image for vision models), <Code>&apos;always&apos;</Code> (OCR +
        never ship the image to any model — privacy and token savings),{" "}
        <Code>&apos;off&apos;</Code> (legacy behavior). OCR failures degrade silently to the
        existing text summary.
      </>
    ),
  },
];

function Code({ children }: { children: ReactNode }) {
  return (
    <code className="rounded bg-brand-dark/[0.06] px-1.5 py-0.5 font-mono text-[0.8em] text-brand-dark">
      {children}
    </code>
  );
}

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
            the terminal and just got a major upgrade — live screen OCR, auto-verify after every
            action, and true background operation (see the changelog below). The floating bar and
            the intervention flow are being worked on right now.
          </p>
        </div>

        {/* Latest update — changelog */}
        <section className="mt-16">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-green" />
            <h2 className="text-2xl md:text-3xl text-brand-dark tracking-tight">
              Latest update
            </h2>
          </div>
          <p className="mt-3 text-sm text-brand-dark/55">
            Fresh in this beta build — the Computer Use loop just got eyes: live screen OCR,
            auto-verify after every action, and true background operation.
          </p>
          <div className="mt-6 rounded-2xl border border-brand-dark/10 bg-brand-light/60 p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs tracking-[0.25em] uppercase text-brand-dark/45">
                Changelog
              </p>
              <span className="inline-flex items-center rounded-full bg-brand-green/10 border border-brand-green/30 px-3 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.15em] text-brand-green">
                Added
              </span>
            </div>
            <ul className="mt-6 divide-y divide-brand-dark/10">
              {CHANGELOG.map((entry) => (
                <li key={entry.title} className="py-5 first:pt-0 last:pb-0">
                  <h3 className="text-base text-brand-dark tracking-tight">
                    {entry.title}
                    {entry.code ? (
                      <code className="ml-2 rounded bg-brand-dark/5 px-1.5 py-0.5 font-mono text-xs text-brand-dark/70">
                        {entry.code}
                      </code>
                    ) : null}
                  </h3>
                  <p className="mt-1.5 text-sm text-brand-dark/65 leading-relaxed">
                    {entry.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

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

        {/* Full changelog — attached file */}
        <section className="mt-16 rounded-2xl border border-brand-dark/10 bg-brand-light/60 p-8 md:p-10">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-brand-green" />
            <h2 className="text-2xl md:text-3xl text-brand-dark tracking-tight">
              Full changelog
            </h2>
          </div>
          <p className="mt-3 max-w-xl text-sm text-brand-dark/60 leading-relaxed">
            Every notable change to Loom Code, version by version — straight from{" "}
            <code className="rounded bg-brand-dark/[0.06] px-1.5 py-0.5 font-mono text-[0.8em] text-brand-dark">
              CHANGELOG.md
            </code>{" "}
            in the repo. Formatted per Keep a Changelog, versioned per SemVer.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={changelogUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-brand-dark px-6 py-3 text-sm uppercase tracking-wide text-white transition-colors hover:bg-brand-green"
            >
              <ExternalLink className="w-4 h-4" />
              View CHANGELOG.md
            </a>
            <a
              href={changelogUrl}
              download="CHANGELOG.md"
              className="inline-flex items-center gap-2 rounded-full border border-brand-dark/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-brand-dark transition-colors hover:bg-brand-dark/5"
            >
              <Download className="w-4 h-4" />
              Download
            </a>
          </div>

          <details className="group mt-6">
            <summary className="inline-flex cursor-pointer list-none select-none items-center gap-2 text-sm font-semibold text-brand-dark transition-colors hover:text-brand-green [&::-webkit-details-marker]:hidden">
              <ChevronDown className="h-4 w-4 transition-transform group-open:rotate-180" />
              Read the full changelog inline
            </summary>
            <pre className="mt-4 max-h-[28rem] overflow-auto whitespace-pre-wrap break-words rounded-xl bg-brand-dark p-5 font-mono text-xs leading-relaxed text-brand-cream/85">
              {changelogRaw}
            </pre>
          </details>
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
