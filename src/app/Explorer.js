"use client";
import React, { useState } from "react";
import Link from "next/link";
import { collections } from "./collections";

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
      <img
        src={basePath + p.thumb}
        alt={p.alt}
        className="proj-thumb"
        width={132}
        height={84}
      />
    </Link>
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
        ) : (
          current.items.map((b, i) => <BookRow key={i} b={b} />)
        )}
      </div>
    </section>
  );
}
