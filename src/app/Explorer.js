"use client";
import React, { useState } from "react";
import Link from "next/link";
import { collections } from "./collections";
import { SHOW_PROJECT_IMAGES } from "./projectsData";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

function ProjectRow({ p }) {
  return (
    <Link href={`/projects/${p.slug}`} className="proj-row group">
      <div className="min-w-0 flex-1">
        <h3 className="font-medium text-primaryText text-base truncate">
          <span className="text-sakura">~/</span>
          {p.slug}
          <span className="proj-arrow">{" →"}</span>
        </h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {p.stack.map((tech, i) => (
            <span key={i} className="stack-pill">
              {tech}
            </span>
          ))}
        </div>
        <p className="text-secondaryText text-sm mt-2 leading-snug proj-desc">
          <span className="comment"># </span>
          {p.summary}
        </p>
      </div>
      {SHOW_PROJECT_IMAGES &&
        (p.thumb ? (
          <img
            src={basePath + p.thumb}
            alt={p.alt}
            className="proj-thumb"
            width={132}
            height={84}
          />
        ) : (
          <div className="proj-thumb proj-thumb-ph" aria-hidden="true">
            {"</>"}
          </div>
        ))}
    </Link>
  );
}

function ExperienceRow({ e }) {
  return (
    <div className="exp-item">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3">
        <h3 className="font-medium text-primaryText">
          {e.role}
          <span className="text-dimText"> @ </span>
          <span className="text-petal">{e.org}</span>
        </h3>
        <span className="text-dimText text-xs whitespace-nowrap">{e.period}</span>
      </div>
      {e.stack?.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {e.stack.map((tech, i) => (
            <span key={i} className="stack-pill">
              {tech}
            </span>
          ))}
        </div>
      )}
      <ul className="cs-ul mt-2">
        {e.points.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ul>
      {e.projects?.length > 0 && (
        <p className="exp-related">
          <span className="text-dimText">related: </span>
          {e.projects.map((slug, i) => (
            <span key={slug}>
              {i > 0 && <span className="text-dimText"> · </span>}
              <Link href={`/projects/${slug}`} className="exp-related-link">
                ~/{slug}
              </Link>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}

function BookRow({ b }) {
  return (
    <div className="book-row">
      <h3 className="font-medium text-primaryText text-base">
        <span className="text-sakura">~/</span>
        {b.title}
      </h3>
      <p className="text-dimText text-sm mt-1">
        — {b.author}
        {b.note ? ` · ${b.note}` : ""}
      </p>
    </div>
  );
}

export default function Explorer() {
  const [active, setActive] = useState(collections[0].key);
  const current = collections.find((c) => c.key === active);

  return (
    <section id="explorer" className="mt-2">
      <p className="prompt text-sm sm:text-base">
        <span className="prompt-path">:~$ </span>
        <span className="prompt-cmd">ls ~/{active}</span>
      </p>

      {/* TUI filter tabs */}
      <div className="filter-bar" role="tablist" aria-label="Sections">
        {collections.map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={c.key === active}
            onClick={() => setActive(c.key)}
            className={`filter-tab ${c.key === active ? "is-active" : ""}`}
          >
            <span className="filter-marker">{c.key === active ? "▸" : " "}</span>
            {c.label}
            <span className="filter-count">({c.items.length})</span>
          </button>
        ))}
      </div>

      <p className="text-dimText text-xs mt-3 mb-1">
        # {current.items.length} {current.items.length === 1 ? "entry" : "entries"}
      </p>

      <div className="proj-list">
        {current.items.length === 0 ? (
          <p className="text-dimText text-sm py-8 text-center">
            # nothing here yet — coming soon
          </p>
        ) : current.type === "projects" ? (
          current.items.map((p) => <ProjectRow key={p.slug} p={p} />)
        ) : current.type === "experience" ? (
          current.items.map((e, i) => <ExperienceRow key={i} e={e} />)
        ) : (
          current.items.map((b, i) => <BookRow key={i} b={b} />)
        )}
      </div>
    </section>
  );
}
