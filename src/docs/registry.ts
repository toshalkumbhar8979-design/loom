export const DOC_NAV = [
  {
    heading: "Getting started",
    items: [
      { slug: "install", title: "Install" },
      { slug: "first-run", title: "First run" },
    ],
  },
  {
    heading: "Core concepts",
    items: [
      { slug: "agentic-loop", title: "The agentic loop" },
      { slug: "modes", title: "Modes" },
      { slug: "tools", title: "Tools" },
      { slug: "memory", title: "Memory (LOOM.md)" },
      { slug: "streaming", title: "Streaming" },
      { slug: "opentui", title: "OpenTUI" },
      { slug: "web", title: "Web" },
      { slug: "agents", title: "Agents" },
      { slug: "agent-skills", title: "Agent Skills" },
      { slug: "mcp-servers", title: "MCP integration" },
      { slug: "lsp", title: "LSP diagnostics" },
      { slug: "acp", title: "ACP" },
      { slug: "plugin-layer", title: "Plugin layer" },
      { slug: "how-acp-is-used", title: "How ACP is used" },
      { slug: "upcoming", title: "Upcoming features" },
    ],
  },
] as const;

export const DOC_SLUGS = DOC_NAV.flatMap((group) => group.items.map((item) => item.slug));
