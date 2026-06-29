import React from "react";
import Link from "next/link";
import { projects } from "./projectsData";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export default function Projects() {
  return (
    <section id="projects" className="mt-4">
      <p className="text-dimText text-xs mb-3">
        # {projects.length} entries · click to open case study
      </p>
      <div className="proj-list">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="proj-row group"
          >
            <div className="min-w-0 flex-1">
              <h3 className="font-medium text-primaryText text-base truncate">
                <span className="text-sakura">~/</span>
                {project.slug}
                <span className="proj-arrow">{" →"}</span>
              </h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {project.stack.map((tech, techIndex) => (
                  <span key={techIndex} className="stack-pill">
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-secondaryText text-sm mt-2 leading-snug proj-desc">
                <span className="comment"># </span>
                {project.summary}
              </p>
            </div>
            <img
              src={basePath + project.thumb}
              alt={project.alt}
              className="proj-thumb"
              width={132}
              height={84}
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
