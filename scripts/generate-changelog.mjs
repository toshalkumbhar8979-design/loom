import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const OUT_PATH = join("public", "data", "changelog.json");
const REMOTE_CHANGELOG_RAW =
  "https://raw.githubusercontent.com/toshalkumbhar8979-design/loomcode/main/CHANGELOG.md";
const REMOTE_CHANGELOG_VIEW =
  "https://github.com/toshalkumbhar8979-design/loomcode/blob/main/CHANGELOG.md";

function getRepoUrl() {
  try {
    const raw = execSync("git remote get-url origin", { encoding: "utf8" }).trim();
    if (!raw) return "https://github.com/toshalkumbhar8979-design/loom";
    return raw
      .replace(/^git@github\.com:/, "https://github.com/")
      .replace(/\.git$/, "");
  } catch {
    return "https://github.com/toshalkumbhar8979-design/loom";
  }
}

function classifyCommit(subject) {
  const s = subject.toLowerCase();
  if (s.startsWith("merge")) return "merge";
  if (/^initial commit|^first commit/.test(s)) return "init";
  if (/^delete|^stop tracking|^remove/.test(s)) return "chore";
  if (/^fix|^polish/.test(s)) return "fix";
  if (/^add|^restore/.test(s)) return "feat";
  if (/changelog|copyright/.test(s)) return "docs";
  if (/fix|routing|redirect/.test(s)) return "fix";
  if (/animation|logo|design|redesign|ui|feature/.test(s)) return "feat";
  return "chore";
}

function parseGitCommits(repoUrl) {
  const sep = "\x1e";
  const fieldSep = "\x1f";
  const format = `%H${fieldSep}%h${fieldSep}%ad${fieldSep}%aI${fieldSep}%an${fieldSep}%s${fieldSep}%b${sep}`;

  let raw = "";
  try {
    raw = execSync(`git log --no-color --date=short --shortstat --pretty=format:"${format}"`, {
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });
  } catch (err) {
    console.warn("generate-changelog: git log unavailable:", err?.message ?? err);
    return null;
  }

  const commits = [];
  const chunks = raw.split(sep);

  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];
    if (!chunk.includes(fieldSep)) continue;

    let headerPart = chunk;
    const prevCommit = commits[commits.length - 1];
    if (prevCommit) {
      const statMatch = chunk.match(/^\s*(\d+\s+files?\s+changed[^\n]*)\r?\n/);
      if (statMatch) {
        applyShortstat(prevCommit, statMatch[1]);
        headerPart = chunk.slice(statMatch[0].length);
      } else {
        headerPart = chunk.replace(/^\s+/, "");
      }
    }

    const parts = headerPart.split(fieldSep);
    if (parts.length < 6) continue;

    const hash = parts[0].trim();
    const shortHash = parts[1].trim();
    const date = parts[2].trim();
    const isoDate = parts[3].trim();
    const author = parts[4].trim();
    const subject = parts[5].trim();
    const body = (parts.slice(6).join(fieldSep) || "").trim();

    if (!hash || !shortHash) continue;

    commits.push({
      hash,
      shortHash,
      date,
      isoDate,
      author,
      subject,
      body,
      type: classifyCommit(subject),
      url: `${repoUrl}/commit/${hash}`,
      filesChanged: 0,
      insertions: 0,
      deletions: 0,
    });
  }

  const tail = chunks[chunks.length - 1];
  if (tail && !tail.includes(fieldSep) && commits.length > 0) {
    const statMatch = tail.match(/(\d+\s+files?\s+changed[^\n]*)/);
    if (statMatch) applyShortstat(commits[commits.length - 1], statMatch[1]);
  }

  return commits;
}

function applyShortstat(commit, statLine) {
  const files = statLine.match(/(\d+)\s+files?\s+changed/);
  const ins = statLine.match(/(\d+)\s+insertions?\(\+\)/);
  const del = statLine.match(/(\d+)\s+deletions?\(-\)/);
  commit.filesChanged = files ? Number(files[1]) : 0;
  commit.insertions = ins ? Number(ins[1]) : 0;
  commit.deletions = del ? Number(del[1]) : 0;
}

function parseMarkdownChangelog(mdRaw) {
  if (!mdRaw) return [];
  const md = mdRaw.replace(/\r\n/g, "\n");
  const lines = md.split("\n");
  const releases = [];
  let currentRelease = null;
  let currentSection = null;
  let currentItem = null;

  const flushItem = () => {
    if (currentItem && currentSection) {
      currentItem.text = currentItem.text.replace(/\s+/g, " ").trim();
      if (currentItem.text || currentItem.title) {
        currentSection.items.push(currentItem);
      }
    }
    currentItem = null;
  };

  const flushSection = () => {
    flushItem();
    if (currentSection && currentRelease && currentSection.items.length > 0) {
      currentRelease.sections.push(currentSection);
    }
    currentSection = null;
  };

  const flushRelease = () => {
    flushSection();
    if (currentRelease) releases.push(currentRelease);
    currentRelease = null;
  };

  for (const line of lines) {
    if (/^\[[^\]]+\]:\s*https?:\/\//.test(line.trim())) continue;

    const releaseMatch = line.match(/^##\s+\[([^\]]+)\](?:\s*[—–-]\s*(.+))?$/);
    if (releaseMatch) {
      flushRelease();
      const version = releaseMatch[1].trim();
      const rest = (releaseMatch[2] || "").trim();
      const isDate = /^\d{4}-\d{2}-\d{2}$/.test(rest);
      currentRelease = {
        version,
        date: isDate ? rest : "",
        title: isDate ? "" : rest,
        sections: [],
      };
      currentSection = null;
      continue;
    }

    if (!currentRelease) continue;

    const sectionMatch = line.match(/^###\s+(.+)$/);
    if (sectionMatch) {
      flushSection();
      currentSection = { heading: sectionMatch[1].trim(), items: [] };
      continue;
    }

    const bulletMatch = line.match(/^-\s+(.+)$/);
    if (bulletMatch) {
      flushItem();
      if (!currentSection) {
        currentSection = { heading: "Highlights", items: [] };
      }
      const raw = bulletMatch[1].trim();
      const boldLead = raw.match(/^\*\*(.+?)\*\*(?:\s*[—–-]\s*|\.\s+|\s+)?(.*)$/);
      if (boldLead) {
        currentItem = {
          title: boldLead[1].replace(/\.$/, "").trim(),
          text: (boldLead[2] || "").trim(),
        };
      } else {
        currentItem = { title: "", text: raw };
      }
      continue;
    }

    const subBulletMatch = line.match(/^\s{2,}-\s+(.+)$/);
    if (subBulletMatch && currentItem) {
      currentItem.text += ` ${subBulletMatch[1].trim()}`;
      continue;
    }

    if (currentItem && /^\s{2,}\S/.test(line)) {
      currentItem.text += ` ${line.trim()}`;
      continue;
    }
  }

  flushRelease();
  return releases;
}

async function loadChangelogMarkdown() {
  try {
    const res = await fetch(REMOTE_CHANGELOG_RAW, {
      signal: AbortSignal.timeout(10000),
      headers: { "User-Agent": "loom-website-build" },
    });
    if (res.ok) {
      const text = await res.text();
      if (text && text.includes("## [")) {
        console.log(`generate-changelog: fetched remote loomcode CHANGELOG.md (${text.length} bytes)`);
        return { text, source: "remote" };
      }
    }
  } catch (err) {
    console.warn("generate-changelog: remote fetch failed, falling back to local:", err?.message ?? err);
  }

  if (existsSync("CHANGELOG.md")) {
    return { text: readFileSync("CHANGELOG.md", "utf8"), source: "local" };
  }
  return { text: "", source: "none" };
}

async function fetchGitHubCommitsFallback(repoUrl) {
  const m = repoUrl.match(/github\.com\/([^/]+\/[^/]+?)(?:\.git)?\/?$/);
  if (!m) return null;
  try {
    const res = await fetch(`https://api.github.com/repos/${m[1]}/commits?per_page=100`, {
      signal: AbortSignal.timeout(10000),
      headers: {
        "User-Agent": "loom-website-build",
        Accept: "application/vnd.github+json",
      },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return null;
    console.log(`generate-changelog: fetched ${data.length} commits from GitHub API`);
    return data.map((entry) => {
      const msg = (entry.commit?.message || "").replace(/\r\n/g, "\n").trim();
      const [subject, ...rest] = msg.split("\n");
      const isoDate = entry.commit?.author?.date || "";
      return {
        hash: entry.sha,
        shortHash: entry.sha.slice(0, 7),
        date: isoDate ? isoDate.slice(0, 10) : "",
        isoDate,
        author: entry.commit?.author?.name || entry.author?.login || "Unknown",
        subject: (subject || "").trim(),
        body: rest.join("\n").trim(),
        type: classifyCommit(subject || ""),
        url: entry.html_url || `${repoUrl}/commit/${entry.sha}`,
        filesChanged: 0,
        insertions: 0,
        deletions: 0,
      };
    });
  } catch (err) {
    console.warn("generate-changelog: GitHub commits fallback failed:", err?.message ?? err);
    return null;
  }
}

async function main() {
  const repoUrl = getRepoUrl();
  const commits = parseGitCommits(repoUrl);
  const { text: mdText, source } = await loadChangelogMarkdown();
  const releases = parseMarkdownChangelog(mdText);

  let existingCommits = [];
  if (existsSync(OUT_PATH)) {
    try {
      const existing = JSON.parse(readFileSync(OUT_PATH, "utf8"));
      existingCommits = Array.isArray(existing.commits) ? existing.commits : [];
    } catch {
      existingCommits = [];
    }
  }

  let finalCommits = commits;
  if (!finalCommits || (finalCommits.length <= 1 && existingCommits.length > 1)) {
    const apiCommits = await fetchGitHubCommitsFallback(repoUrl);
    if (apiCommits && apiCommits.length >= (finalCommits?.length || 0)) {
      // Preserve diff stats from existing local snapshot when hashes match
      const existingByHash = new Map(existingCommits.map((c) => [c.hash, c]));
      finalCommits = apiCommits.map((c) => {
        const prev = existingByHash.get(c.hash);
        return prev
          ? {
              ...c,
              filesChanged: prev.filesChanged || 0,
              insertions: prev.insertions || 0,
              deletions: prev.deletions || 0,
            }
          : c;
      });
    } else if (existingCommits.length > (finalCommits?.length || 0)) {
      finalCommits = existingCommits;
    } else {
      finalCommits = finalCommits || [];
    }
  }

  let branch = "main";
  try {
    branch = execSync("git rev-parse --abbrev-ref HEAD", { encoding: "utf8" }).trim() || "main";
  } catch {
    /* default main */
  }

  const latestRelease = releases.find((r) => /^\d/.test(r.version));
  const totalFiles = finalCommits.reduce((n, c) => n + c.filesChanged, 0);
  const totalInsertions = finalCommits.reduce((n, c) => n + c.insertions, 0);
  const totalDeletions = finalCommits.reduce((n, c) => n + c.deletions, 0);

  const payload = {
    generatedAt: new Date().toISOString(),
    repoUrl,
    branch,
    changelogSourceUrl: REMOTE_CHANGELOG_VIEW,
    changelogRawUrl: REMOTE_CHANGELOG_RAW,
    changelogFetchedFrom: source,
    stats: {
      totalCommits: finalCommits.length,
      totalReleases: releases.length,
      latestVersion: latestRelease?.version || "1.8.7",
      latestReleaseDate: latestRelease?.date || "",
      latestCommitDate: finalCommits[0]?.date || "",
      totalFiles,
      totalInsertions,
      totalDeletions,
    },
    commits: finalCommits,
    releases,
  };

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, JSON.stringify(payload, null, 2), "utf8");
  console.log(
    `generate-changelog: wrote ${OUT_PATH} (${finalCommits.length} commits, ${releases.length} releases from ${source})`
  );
}

main();
