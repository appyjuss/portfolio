import React from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

// Sticky terminal-style top bar for project pages. The path itself is the
// navigation — clickable breadcrumb segments (~ / projects / slug).
export default function ProjectTopBar({ name }) {
  return (
    <div className="proj-topbar">
      <span className="terminal-dot dot-rose" />
      <span className="terminal-dot dot-blossom" />
      <span className="terminal-dot dot-petal" />

      <nav className="proj-crumbs" aria-label="Breadcrumb">
        <span className="crumb-host">pratima@portfolio:</span>
        <Link href="/" className="crumb">
          ~
        </Link>
        <span className="crumb-sep">/</span>
        <Link href="/#explorer" className="crumb">
          projects
        </Link>
        <span className="crumb-sep">/</span>
        <span className="crumb-current truncate">{name}</span>
      </nav>

      <ThemeToggle />
    </div>
  );
}
