"use client";
import React from "react";
import Link from "next/link";
import { projects as configProjects } from "./projects.config";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

// Transform config projects to add basePath and keep all metadata
const projects = configProjects.map((project) => ({
  ...project,
  image: `${basePath}${project.image}`,
}));

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="font-medium text-primaryText text-xl font-heading">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
        {projects.map((project, index) => (
          <Link key={index} href={project.link} className="block project-card overflow-hidden">
            <img
              src={project.image}
              alt={project.alt}
              className="w-full h-48 object-cover rounded-md"
              width={500}
              height={300}
            />
            <div className="pt-4">
              <h3 className="font-medium mt-1 text-primaryText text-l font-heading">
                {project.title}
              </h3>
              <p className="text-neutral-500 text-sm mt-2">{project.description}</p>
              <div className="flex flex-wrap gap-1 mt-2">
                {project.techStack.map((tech, techIndex) => (
                  <span
                    key={techIndex}
                    className="text-primaryText border border-primaryText opacity-25 text-xs font-medium py-1 px-2 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}