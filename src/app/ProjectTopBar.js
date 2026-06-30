import React from "react";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";

// Sticky terminal-style top bar for project (case-study) pages.
// Self-contained dark styling so it reads cleanly over any page background.
export default function ProjectTopBar({ name }) {
  return (
    <div className="proj-topbar">
      <span className="terminal-dot dot-rose" />
      <span className="terminal-dot dot-blossom" />
      <span className="terminal-dot dot-petal" />
      <span className="proj-topbar-path truncate">pratima@portfolio: ~/{name}</span>
      <ThemeToggle />
      <Link href="/" className="proj-topbar-back">
        ← cd ~
      </Link>
    </div>
  );
}
