import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { Link } from "react-router-dom";

const VIDEO_SRC =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260820_010308_b1636845-4c15-4ab6-b0c9-9a29bfb0c6e3.mp4";

const GITHUB = "https://github.com/toshalkumbhar8979-design/loomcode";

export function HomePage() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const copyInstallCommand = async () => {
    await navigator.clipboard.writeText("npm install -g loom-agent");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <main>
      <section className="relative w-full h-screen min-h-[700px] overflow-hidden bg-brand-cream">
        <div className="absolute inset-0">
          <video
            src={VIDEO_SRC}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover object-bottom"
          />
        </div>

        <div className="relative z-10 flex flex-col items-start max-w-7xl mx-auto pt-28 md:pt-36 px-6 lg:px-8">
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-brand-dark/15 bg-white/60 backdrop-blur-sm hover:bg-white/80 transition-colors mb-5 md:mb-6 animate-fade-up stagger-3"
          >
            <span className="text-sm text-brand-dark">
              Open source today. An agent that works until the job is done.
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-brand-dark" />
          </a>

          <h1 className="text-left text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-brand-dark leading-[1.05] tracking-tight max-w-4xl font-helvetica-neue animate-fade-up stagger-4">
            One unified loop to read,
            <br className="hidden sm:block" /> run, ship, and observe code
          </h1>

          <div className="w-full mt-8 md:mt-10 animate-fade-up stagger-5">
            <p className="text-left text-xs tracking-[0.25em] uppercase text-brand-dark/50 mb-6 md:mb-8 font-helvetica-neue">
              Built for
            </p>
            <div className="flex flex-wrap items-center justify-start gap-6 md:gap-12 lg:gap-16 animate-fade-up stagger-6">
              <span className="text-lg md:text-xl lg:text-2xl text-brand-dark/80 whitespace-nowrap font-playfair">
                Terminal
              </span>
              <span className="text-lg md:text-xl lg:text-2xl text-brand-dark/80 whitespace-nowrap font-oswald uppercase">
                OpenTUI
              </span>
              <span className="text-lg md:text-xl lg:text-2xl text-brand-dark/80 whitespace-nowrap font-montserrat">
                Agents
              </span>
              <span className="text-lg md:text-xl lg:text-2xl text-brand-dark/80 whitespace-nowrap font-roboto-slab uppercase">
                MCP
              </span>
              <span className="text-lg md:text-xl lg:text-2xl text-brand-dark/80 whitespace-nowrap font-raleway">
                Editors
              </span>
            </div>
          </div>
        </div>
      </section>

      <section id="loop" className="bg-brand-cream py-24 md:py-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-brand-dark/50 mb-4">
            The loop
          </p>
          <h2 className="text-3xl md:text-5xl text-brand-dark tracking-tight max-w-3xl leading-[1.1]">
            Not a chat that hands you snippets. An agent that keeps going.
          </h2>
          <div className="grid md:grid-cols-3 gap-10 md:gap-16 mt-14">
            {[
              ["01", "You send a message", "Your prompt is combined with environment, memory, and mode — then sent to the model."],
              ["02", "It uses real tools", "read, write, edit, bash, grep, glob, webfetch, MCP. Schemas go in. Tool calls come out."],
              ["03", "The loop repeats", "Results go back into context. It greps, reads, edits, tests — until there are no more tool calls."],
            ].map(([n, title, body]) => (
              <article key={n}>
                <p className="text-xs tracking-[0.25em] uppercase text-brand-dark/40 mb-4">{n}</p>
                <h3 className="text-2xl text-brand-dark mb-3 tracking-tight">{title}</h3>
                <p className="text-brand-dark/70 leading-relaxed">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="modes" className="bg-brand-light py-24 md:py-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-brand-dark/50 mb-4">Modes</p>
          <h2 className="text-3xl md:text-5xl text-brand-dark tracking-tight max-w-3xl leading-[1.1] mb-14">
            Power is gated before any tool runs.
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              ["Build", "Full agent. Read, write, edit, shell, MCP — everything."],
              ["Plan", "Research only. Explore and read; mutations are blocked."],
              ["Chat", "Talk only. Zero tools, zero side effects."],
            ].map(([title, body]) => (
              <article
                key={title}
                className="rounded-2xl border border-brand-dark/10 bg-white/50 p-8"
              >
                <h3 className="text-2xl text-brand-dark mb-3">{title}</h3>
                <p className="text-brand-dark/70 leading-relaxed">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="tools" className="bg-brand-cream py-24 md:py-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs tracking-[0.25em] uppercase text-brand-dark/50 mb-4">Tools</p>
          <h2 className="text-3xl md:text-5xl text-brand-dark tracking-tight max-w-3xl leading-[1.1] mb-14">
            The hands Loom works with.
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {[
              ["read", "Read a file or directory."],
              ["write", "Create or overwrite a file."],
              ["edit", "Patch a specific part of a file."],
              ["bash", "Run shell commands for real."],
              ["grep", "Search symbols, patterns, text."],
              ["glob", "Match files by name."],
              ["webfetch", "Pull live information from the web."],
              ["MCP", "Connect outside tools and services."],
            ].map(([name, body]) => (
              <article key={name}>
                <h3 className="font-mono text-brand-dark mb-2">{name}</h3>
                <p className="text-brand-dark/65 leading-relaxed">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="install" className="bg-brand-dark text-brand-cream py-24 md:py-32 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end gap-10">
          <div className="flex-1">
            <p className="text-xs tracking-[0.25em] uppercase text-white/50 mb-4">Install</p>
            <h2 className="text-3xl md:text-5xl tracking-tight leading-[1.1] max-w-xl">
              One command. Then type what you want done.
            </h2>
          </div>
          <div className="flex-1">
            <div className="relative rounded-2xl bg-black/25 px-6 py-5 pr-16">
              <pre className="font-mono text-sm md:text-base overflow-x-auto">
                npm install -g loom-agent
              </pre>
              <button
                type="button"
                onClick={copyInstallCommand}
                aria-label={copied ? "Install command copied" : "Copy install command"}
                title={copied ? "Copied" : "Copy command"}
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-2 text-brand-cream/70 transition-colors hover:bg-white/10 hover:text-brand-cream focus:outline-none focus:ring-2 focus:ring-brand-cream/60"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link
                to="/docs/install"
                className="inline-flex items-center px-6 py-3 bg-brand-cream text-brand-dark text-sm tracking-wide uppercase rounded-full hover:bg-white transition-colors"
              >
                Read the docs
              </Link>
              <a
                href={GITHUB}
                className="inline-flex items-center px-6 py-3 border border-white/20 text-sm tracking-wide uppercase rounded-full hover:bg-white/10 transition-colors"
              >
                View source
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
