"use client";
import React from "react";
import { Linkedin, Github, Mail } from "lucide-react";
import Projects from "./Projects";
import SakuraTree from "./SakuraTree";
import Petals from "./Petals";
import useContributions from "./useContributions";
import flowerArt from "./flowerArt";
import ThemeToggle from "./ThemeToggle";

const fmt = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");

const baseInfo = [
  ["host", "University of Southern Mississippi"],
  ["role", "Computer Science · Builder"],
  ["identity", "woman in tech", true],
  ["focus", "Scalable APIs · Systems · 3D / VR"],
  ["stack", "Python · TypeScript · C# · SQL"],
  ["shell", "bold & relentlessly curious"],
  ["uptime", "always learning"],
];

function Prompt({ cmd }) {
  return (
    <p className="prompt text-sm sm:text-base">
      <span className="prompt-path">:~$ </span>
      <span className="prompt-cmd">{cmd}</span>
    </p>
  );
}

export default function Home() {
  const { weeks, total } = useContributions();

  // Insert the live commit count as a garden-themed "bloom" line once loaded.
  const sysinfo =
    total != null
      ? [
          ...baseInfo.slice(0, 5),
          ["bloom", `${fmt(total)} commits this year`],
          ...baseInfo.slice(5),
        ]
      : baseInfo;

  return (
    <main className="min-h-screen relative overflow-x-hidden">
      <Petals />

      {/* sakura branch in the backdrop */}
      <div
        className="absolute top-0 right-0 z-0 pointer-events-none"
        style={{ width: "min(62vw, 560px)", height: "min(62vw, 560px)", opacity: 0.5 }}
      >
        <SakuraTree weeks={weeks} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-10 sm:py-16">
        <div className="terminal-window">
          {/* title bar */}
          <div className="terminal-bar">
            <span className="terminal-dot dot-rose" />
            <span className="terminal-dot dot-blossom" />
            <span className="terminal-dot dot-petal" />
            <span className="terminal-title">pratima@portfolio: ~</span>
            <ThemeToggle />
          </div>

          {/* terminal body */}
          <div className="p-5 sm:p-8 space-y-8 text-sm sm:text-base leading-relaxed">
            {/* whoami → neofetch */}
            <section>
              <Prompt cmd="whoami" />
              <div className="mt-4 flex flex-col sm:flex-row gap-5 sm:gap-8">
                <div className="shrink-0">
                  <pre
                    className="neofetch-art"
                    style={{ fontSize: "clamp(5px, 1.3vw, 10px)", lineHeight: 1.05 }}
                  >
                    {flowerArt}
                  </pre>
                </div>

                <div className="min-w-0">
                  <p className="text-petal font-bold tracking-wide">
                    pratima
                    <span className="text-dimText">@</span>
                    portfolio
                  </p>
                  <p className="text-dimText">─────────────────────</p>
                  <div className="mt-1 space-y-0.5 text-xs sm:text-sm">
                    {sysinfo.map(([key, val, highlight]) => (
                      <div key={key} className="flex">
                        <span className="neofetch-key shrink-0">{key}</span>
                        <span className="text-dimText shrink-0 whitespace-pre">
                          {` ${".".repeat(Math.max(2, 10 - key.length))} `}
                        </span>
                        <span
                          className={`min-w-0 break-words ${
                            highlight ? "neofetch-id" : "text-primaryText"
                          }`}
                        >
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-4">
                    <a
                      href="https://www.linkedin.com/in/pratima-rajbanshi-54385525a/"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="link-icon"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href="https://github.com/appyjuss"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      className="link-icon"
                    >
                      <Github className="w-5 h-5" />
                    </a>
                    <a
                      href="mailto:pratima.rajbanshi@usm.edu"
                      aria-label="Email"
                      className="link-icon"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </section>

            {/* cat about.md */}
            <section>
              <Prompt cmd="cat about.md" />
              <div className="mt-3 space-y-3 text-secondaryText max-w-4xl">
                <p>
                  <span className="comment"># </span>
                  Computer Science student who builds with intent — moving from
                  research labs to production code.
                </p>
                <p className="text-primaryText">
                  I turn curiosity into things that work: VR perception studies,
                  sentiment-analysis platforms, real-time 3D web tools. I learn
                  fast, ship boldly, and I&apos;m here to{" "}
                  <span className="text-sakura">build the future, not ask permission to join it.</span>
                </p>
              </div>
            </section>

            {/* ls projects/ */}
            <section>
              <Prompt cmd="ls projects/" />
              <Projects />
            </section>

            {/* end cursor */}
            <div>
              <span className="prompt">
                <span className="prompt-path">:~$ </span>
              </span>
              <span className="cursor" />
            </div>
          </div>
        </div>

        <p className="text-center text-dimText text-xs mt-6">
          built with next.js + too much chai · © Pratima Rajbanshi
        </p>
      </div>
    </main>
  );
}
