import type { ReactNode } from "react";

const edit = (file: string) => (
  <div className="docs-callout mt-12">
    <p>Found something wrong or want to improve this page?</p>
    <p>
      <a
        href={`https://github.com/toshalkumbhar8979-design/loom/blob/main/docs/${file}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Edit this page on GitHub
      </a>
    </p>
  </div>
);

export const docContent: Record<string, ReactNode> = {
  install: (
    <>
      <h1>Install</h1>
      <p>
        Install Loom with a single command. You will need{" "}
        <a href="https://nodejs.org" target="_blank" rel="noopener noreferrer">
          Node.js
        </a>{" "}
        on your machine.
      </p>
      <pre>
        <code>npm install -g loom-agent</code>
      </pre>
      <p>Then launch it from anywhere in your terminal:</p>
      <pre>
        <code>loom</code>
      </pre>
      <div className="docs-callout">
        Loom reads your working directory, OS, and shell automatically — no configuration needed to
        get started.
      </div>
      {edit("install.html")}
    </>
  ),
  "first-run": (
    <>
      <h1>First run</h1>
      <p>When you start Loom, it assembles a system prompt about your environment:</p>
      <figure className="docs-figure">
        <div className="docs-figure-stage">
          <div className="docs-figure-frame">
          <div className="docs-figure-chrome" aria-hidden="true">
            <span />
            <span />
            <span />
            <span className="docs-figure-title">loom — terminal</span>
          </div>
          <img
            src="/first-run.png"
            alt="The Loom Code welcome screen with model connection status and the input prompt"
            loading="lazy"
            width={2335}
            height={1351}
          />
          </div>
        </div>
        <figcaption>
          The Loom Code welcome screen — connected and ready for your first message.
        </figcaption>
      </figure>
      <ul>
        <li>
          <strong>Working directory</strong> — where your project lives
        </li>
        <li>
          <strong>Operating system</strong> — so commands match your platform
        </li>
        <li>
          <strong>Shell</strong> — the right syntax for your terminal
        </li>
        <li>
          <strong>Today’s date</strong> — for time-aware responses
        </li>
        <li>
          <strong>Memory</strong> — context from <code>LOOM.md</code>, if present
        </li>
        <li>
          <strong>Mode</strong> — Build, Plan, or Chat, which gates tools
        </li>
      </ul>
      <p>
        Then type what you want done. “Fix the login bug” is a perfectly good first message.
      </p>
      {edit("first-run.html")}
    </>
  ),
  "agentic-loop": (
    <>
      <h1>The agentic loop</h1>
      <p>
        Loom isn’t a chat that hands you code to paste. It’s an agent that works until the job is
        done.
      </p>
      <h3>1. You send a message</h3>
      <p>
        Your message is combined with the system prompt and sent to the model. The system prompt
        carries environment, memory, and mode.
      </p>
      <h3>2. Tools are declared</h3>
      <p>
        Every tool Loom can use — <code>read</code>, <code>write</code>, <code>edit</code>,{" "}
        <code>bash</code>, <code>grep</code>, <code>glob</code>, <code>webfetch</code>, and any MCP
        tools — is sent as JSON schema. The model knows what it can call because the schemas are
        part of the request.
      </p>
      <h3>3. The model responds with tool calls</h3>
      <p>
        Instead of only replying with text, the model issues real tool calls — grep to find a login
        bug, then read the file it found.
      </p>
      <h3>4. Loom executes the tools</h3>
      <p>Each tool runs in your environment. Results are added back to the conversation.</p>
      <h3>5. The loop repeats</h3>
      <p>
        The model sees the results, decides the next step, and calls more tools. It can grep, read,
        run tests, edit, and test again in a single turn.
      </p>
      <h3>6. Done</h3>
      <p>
        When the model returns text with no tool calls, the loop ends. Each turn is capped at{" "}
        <strong>50 tool iterations</strong>.
      </p>
      <div className="docs-callout">
        Loom doesn’t “know” your project. It reads files, explores with grep and glob, runs
        commands, and builds a model of the code through tools — the way an engineer would.
      </div>
      {edit("agentic-loop.html")}
    </>
  ),
  modes: (
    <>
      <h1>Modes</h1>
      <p>Every tool call is gated by the mode you’re in. Modes are checked before any tool runs.</p>
      <table>
        <thead>
          <tr>
            <th>Mode</th>
            <th>What it does</th>
            <th>Available tools</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Build</td>
            <td>Full agent. Read, write, edit, run commands, and more.</td>
            <td>All tools</td>
          </tr>
          <tr>
            <td>Plan</td>
            <td>Research only. Explore and read; mutations are blocked.</td>
            <td>read, glob, grep, webfetch, todowrite</td>
          </tr>
          <tr>
            <td>Chat</td>
            <td>Talk only. Zero tools, zero side effects.</td>
            <td>None</td>
          </tr>
        </tbody>
      </table>
      <p>
        In Plan mode, mutations return “Blocked in plan mode”. That makes it safe to let Loom
        research before you commit to a direction.
      </p>
      {edit("modes.html")}
    </>
  ),
  tools: (
    <>
      <h1>Tools</h1>
      <p>These are the hands Loom works with. Each one runs in your environment.</p>
      <table>
        <thead>
          <tr>
            <th>Tool</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>read</td>
            <td>Read a file or directory.</td>
          </tr>
          <tr>
            <td>write</td>
            <td>Create or overwrite a file.</td>
          </tr>
          <tr>
            <td>edit</td>
            <td>Patch a specific part of a file.</td>
          </tr>
          <tr>
            <td>bash</td>
            <td>Run shell commands — build, test, install, anything.</td>
          </tr>
          <tr>
            <td>grep</td>
            <td>Search files for patterns, symbols, and text.</td>
          </tr>
          <tr>
            <td>glob</td>
            <td>Match files and directories by name.</td>
          </tr>
          <tr>
            <td>webfetch</td>
            <td>Pull live information from the web.</td>
          </tr>
          <tr>
            <td>MCP</td>
            <td>Connect external tools and services.</td>
          </tr>
        </tbody>
      </table>
      <h3>How tools work together</h3>
      <pre>
        <code>{`You: "build the project"
→ bash: npm run build
→ stderr: error TS2304: Cannot find name 'foo'
→ grep: pattern "foo", path "src/"
→ read: src/App.tsx
→ edit: add missing import
→ bash: npm run build
→ success → "fixed missing import"`}</code>
      </pre>
      {edit("tools.html")}
    </>
  ),
  memory: (
    <>
      <h1>Memory (LOOM.md)</h1>
      <p>
        Context lives in your repo. Keep a <code>LOOM.md</code> file at the project root and Loom
        reads it into every session — choices, conventions, reasons.
      </p>
      <pre>
        <code>{`# Project

## Stack
Node.js · TypeScript · Express

## Conventions
Use tabs · require() over import

## Status
Login bug fixed in session.js`}</code>
      </pre>
      <p>Because this file is read at the start of every session, Loom doesn’t start from zero.</p>
      {edit("memory.html")}
    </>
  ),
  streaming: (
    <>
      <h1>Streaming</h1>
      <p>Loom supports two delivery modes for every API call:</p>
      <table>
        <thead>
          <tr>
            <th>Mode</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>stream()</td>
            <td>Default for the terminal UI. Characters arrive live, with a thinking indicator.</td>
          </tr>
          <tr>
            <td>chat()</td>
            <td>Non-streaming. The full response arrives in one shot.</td>
          </tr>
        </tbody>
      </table>
      <p>Both paths use the same agentic loop. Streaming also captures usage for billing.</p>
      <h3>Architecture</h3>
      <pre>
        <code>{`Your input
  → session.sendUserMessage()
  → loop {
      getResponse() → provider.chat() or .stream()
      if toolCalls: execute tools, add results, loop
      else: return
    }`}</code>
      </pre>
      {edit("streaming.html")}
    </>
  ),
  opentui: (
    <>
      <h1>OpenTUI</h1>
      <p>
        Loom’s terminal interface is built with <strong>OpenTUI</strong> — a framework for fast
        native terminal UIs. It stays responsive while the agentic loop is running tools.
      </p>
      <h3>Three ways to build</h3>
      <table>
        <thead>
          <tr>
            <th>Framework</th>
            <th>Best for</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Core</td>
            <td>Imperative API. Smallest bundle, maximum control.</td>
          </tr>
          <tr>
            <td>React</td>
            <td>Declarative components with the React reconciler.</td>
          </tr>
          <tr>
            <td>Solid</td>
            <td>Fine-grained reactivity for optimal re-renders.</td>
          </tr>
        </tbody>
      </table>
      {edit("opentui.html")}
    </>
  ),
  web: (
    <>
      <h1>Web — running Loom in your browser</h1>
      <p>
        Loom can run as a web app. A small Node <code>http</code> server serves a single-page UI and
        drives the same Session loop as the TUI and ACP.
      </p>
      <pre>
        <code>loom web</code>
      </pre>
      <p>
        This starts a local server on <code>127.0.0.1</code>, picks a port, prints the URL, and opens
        your browser.
      </p>
      <div className="docs-callout">
        <strong>Security.</strong> If <code>LOOM_SERVER_PASSWORD</code> is not set, the server is
        unsecured. Fine for local single-user use; required before binding to a network interface.
      </div>
      <h3>Useful flags</h3>
      <pre>
        <code>{`loom web --port 4096
loom web --hostname 0.0.0.0
loom web --mdns
LOOM_SERVER_PASSWORD=secret loom web`}</code>
      </pre>
      <p>
        Attach a terminal client with <code>loom attach http://localhost:4096</code>.
      </p>
      {edit("web.html")}
    </>
  ),
  agents: (
    <>
      <h1>Agents</h1>
      <p>
        You talk to a <strong>primary agent</strong> (picked by mode). That primary can delegate to{" "}
        <strong>subagents</strong> automatically via the <code>task</code> tool, or manually with{" "}
        <code>@agent</code>.
      </p>
      <h3>Primaries</h3>
      <table>
        <thead>
          <tr>
            <th>Agent</th>
            <th>Mode</th>
            <th>Tools</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>build</code>
            </td>
            <td>Build</td>
            <td>all</td>
            <td>Full development work.</td>
          </tr>
          <tr>
            <td>
              <code>plan</code>
            </td>
            <td>Plan</td>
            <td>read-only + task</td>
            <td>Analyze and plan. Never edits or runs shell.</td>
          </tr>
          <tr>
            <td>
              <code>chat</code>
            </td>
            <td>Chat</td>
            <td>none</td>
            <td>Conversation only.</td>
          </tr>
        </tbody>
      </table>
      <h3>Subagents</h3>
      <table>
        <thead>
          <tr>
            <th>Agent</th>
            <th>Tools</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>explore</code>
            </td>
            <td>read-only, no task</td>
            <td>Fast codebase exploration. Never modifies.</td>
          </tr>
          <tr>
            <td>
              <code>scout</code>
            </td>
            <td>read, glob, grep, webfetch</td>
            <td>External research. Read-only.</td>
          </tr>
          <tr>
            <td>
              <code>general</code>
            </td>
            <td>all tools except task</td>
            <td>Self-contained implementation work.</td>
          </tr>
        </tbody>
      </table>
      <p>Subagents cannot delegate further, so delegation always terminates.</p>
      <pre>
        <code>{`@explore find the bug
@scout what's the latest Stripe API for refunds?`}</code>
      </pre>
      {edit("agents.html")}
    </>
  ),
  "agent-skills": (
    <>
      <h1>Agent Skills</h1>
      <p>
        Skills are reusable instructions Loom discovers from your repo or home directory. Agents see
        available skills and load full content on demand.
      </p>
      <h3>Where files live</h3>
      <ul>
        <li>
          Project: <code>.loomcode/skills/&lt;name&gt;/SKILL.md</code>
        </li>
        <li>
          Global: <code>~/.config/loomcode/skills/&lt;name&gt;/SKILL.md</code>
        </li>
        <li>
          Claude-compatible: <code>.claude/skills/</code> and <code>~/.claude/skills/</code>
        </li>
        <li>
          Agent-compatible: <code>.agents/skills/</code> and <code>~/.agents/skills/</code>
        </li>
      </ul>
      <p>
        For project paths, Loom walks up from the working directory to the git worktree. Control
        access with pattern permissions in <code>loomcode.json</code>.
      </p>
      {edit("agent-skills.html")}
    </>
  ),
  "mcp-servers": (
    <>
      <h1>MCP integration guide</h1>
      <p>
        MCP (Model Context Protocol) connects Loom to external tools — GitHub, search, databases,
        filesystems. Connected server tools become available to the agent automatically.
      </p>
      <h3>Default servers</h3>
      <p>
        On first launch, Loom seeds <code>~/.loom/mcp.json</code> with fetch, memory, time, and
        sequential-thinking enabled. GitHub, filesystem, and brave-search are installed but off.
      </p>
      <pre>
        <code>{`/mcp add fetch npx -y @modelcontextprotocol/server-fetch
/mcp toggle github
/mcp remove github`}</code>
      </pre>
      <p>
        Servers that need keys belong in <code>~/.loom/mcp.json</code> with an <code>env</code>{" "}
        block. On Windows, wrap npx as <code>cmd /c npx -y &lt;package&gt;</code>.
      </p>
      {edit("mcp-servers.html")}
    </>
  ),
  lsp: (
    <>
      <h1>LSP diagnostics</h1>
      <p>
        Loom can run language servers as subprocesses and surface compiler/linter diagnostics — no
        editor required. Built-ins include TypeScript, ESLint, Pyright, bash, gopls, rust-analyzer,
        Dart, YAML, Terraform, clangd, zls, and Lua.
      </p>
      <pre>
        <code>{`/lsp
/lsp on|off
/lsp <id> on|off
/lsp check <file>`}</code>
      </pre>
      <p>
        Output looks like <code>E/W/I line:col [source] message</code> with error and warning
        counts. The agent can call the <code>lsp</code> tool itself.
      </p>
      {edit("lsp.html")}
    </>
  ),
  acp: (
    <>
      <h1>ACP — drive Loom from your editor</h1>
      <p>
        Loom can run as a background coding agent for any editor that speaks the{" "}
        <a href="https://agentclientprotocol.com" target="_blank" rel="noopener noreferrer">
          Agent Client Protocol
        </a>
        . The editor spawns <code>loom acp</code> and exchanges JSON-RPC over stdio.
      </p>
      <div className="docs-callout">
        New in v1.3.0 — implemented in <code>src/acp/acp-server.js</code>.
      </div>
      <ul>
        <li>
          <strong>Transport:</strong> newline-delimited JSON-RPC 2.0 over stdio.
        </li>
        <li>
          <strong>Launch:</strong> <code>loom acp</code> starts the server.
        </li>
      </ul>
      {edit("acp.html")}
    </>
  ),
  "plugin-layer": (
    <>
      <h1>Plugin layer</h1>
      <p>A slash-command core for formatters and developer workflows.</p>
      <ul>
        <li>
          <strong>Formatters (<code>/format</code>):</strong> built-ins such as prettier, biome,
          gofmt, rustfmt, ruff, clang-format, and more auto-run after the agent writes a file.
        </li>
        <li>
          <strong>Commands:</strong> <code>/agents</code>, <code>/skills</code>, <code>/mcp</code>,{" "}
          <code>/format</code>, <code>/lsp</code>, <code>/diff</code>, <code>/debug</code>,{" "}
          <code>/editor</code>.
        </li>
      </ul>
      {edit("plugin-layer.html")}
    </>
  ),
  "how-acp-is-used": (
    <>
      <h1>How ACP is used</h1>
      <p>
        ACP is not a chat you open. The editor spawns <code>loom acp</code> as its agent process.
        Chatting in the editor routes through Loom, Loom runs tools in the repo, and results stream
        back.
      </p>
      <ul>
        <li>
          <strong>Neovim — Avante / CodeCompanion:</strong> point the adapter at{" "}
          <code>loom acp</code>.
        </li>
        <li>
          <strong>Zed / JetBrains:</strong> add a custom provider whose command is{" "}
          <code>loom acp</code>.
        </li>
      </ul>
      {edit("how-acp-is-used.html")}
    </>
  ),
  upcoming: (
    <>
      <h1>Upcoming features</h1>
      <p>What’s on the roadmap: deeper LSP, Loom servers, and hosted models.</p>
      <h3>LSPs</h3>
      <p>
        Richer language-server integration so the agent can go to definition, find references, hover
        types, apply code actions, and search workspace symbols — the way your editor already does.
      </p>
      {edit("upcoming.html")}
    </>
  ),
};
