import type { ReactNode } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { docContent } from "../docs/content";
import { DOC_NAV } from "../docs/registry";

export function DocsIndexPage() {
  return (
    <DocsShell>
      <h1>Loom documentation</h1>
      <p>
        Loom is an AI coding agent that lives in your terminal. This guide covers everything you
        need — from the first install to how the agentic loop works under the hood.
      </p>
      {DOC_NAV.map((group) => (
        <div key={group.heading} className="mt-10">
          <h3>{group.heading}</h3>
          <ul>
            {group.items.map((item) => (
              <li key={item.slug}>
                <Link to={`/docs/${item.slug}`}>{item.title}</Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </DocsShell>
  );
}

export function DocsArticlePage() {
  const { slug } = useParams();
  if (!slug || !(slug in docContent)) {
    return <Navigate to="/docs" replace />;
  }
  return <DocsShell>{docContent[slug]}</DocsShell>;
}

function DocsShell({ children }: { children: ReactNode }) {
  const { slug } = useParams();
  return (
    <div className="bg-brand-cream min-h-screen pt-24 md:pt-28">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24 grid lg:grid-cols-[240px_1fr] gap-12 lg:gap-16">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          {DOC_NAV.map((group) => (
            <div key={group.heading} className="mb-8">
              <p className="text-xs tracking-[0.25em] uppercase text-brand-dark/45 mb-3">
                {group.heading}
              </p>
              <ul className="space-y-2">
                {group.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      to={`/docs/${item.slug}`}
                      className={`text-sm tracking-wide ${
                        slug === item.slug
                          ? "text-brand-dark"
                          : "text-brand-dark/55 hover:text-brand-dark"
                      }`}
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>
        <article className="docs-prose max-w-3xl">{children}</article>
      </div>
    </div>
  );
}

