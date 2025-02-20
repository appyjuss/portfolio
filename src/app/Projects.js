"use client";
import React from 'react';
import Link from 'next/link'; // Import the Link component

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

const projects = [
  {
    title: "Effects of Postural Sway and Illumination on Affordance Perception",
    image: `${basePath}/Ramp_Project.png`,
    techStack: ["Unity", "C#", "VR Development"],
    alt: "Effects of Postural Sway and Illumination on Affordance Perception",
    description: "This project explores how postural sway and different illumination conditions affect affordance perception in a VR environment."
  },
  {
    title: "The Designers Touch",
    image: `${basePath}/destouch.png`,
    techStack: ["React", "Three.js", "Firebase"],
    alt: "The Designers Touch",
    description: "A web-based tool allowing users to design and visualize their creations on 3D models, integrating real-time rendering and Firebase for data management."
  },
  {
    title: "Emoki",
    image: `${basePath}/emoki.png`,
    techStack: ["React", "Node.js", "Sentiment Analysis API"],
    alt: "Emoki",
    description: "A platform that uses sentiment analysis to provide real-time emotional insights based on user inputs, helping users track and manage their emotions."
  }
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="font-medium text-primaryText text-xl font-heading">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
        {projects.map((project, index) => (
          <div key={index} className="project-card overflow-hidden">
            {/* Conditionally wrap the Affordance Perception and Emoki projects with a Link */}
            {project.title === "Effects of Postural Sway and Illumination on Affordance Perception" ? (
              <Link href={`/affordance_perception`}>
                <img 
                  src={project.image} 
                  alt={project.alt} 
                  className="w-full h-48 object-cover rounded-md"
                  width={500}
                  height={300}
                />
                <div className="pt-4">
                  <h3 className="font-medium mt-1 text-primaryText text-l font-heading">{project.title}</h3>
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
            ) : project.title === "Emoki" ? (
              <Link href={`/emoki`}>
                <img 
                  src={project.image} 
                  alt={project.alt} 
                  className="w-full h-48 object-cover rounded-md"
                  width={500}
                  height={300}
                />
                <div className="pt-4">
                  <h3 className="font-medium mt-1 text-primaryText text-l font-heading">{project.title}</h3>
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
            ) : (
              <>
                <img 
                  src={project.image} 
                  alt={project.alt} 
                  className="w-full h-48 object-cover rounded-md"
                  width={500}
                  height={300}
                />
                <div className="pt-4">
                  <h3 className="font-medium mt-1 text-primaryText text-l font-heading">{project.title}</h3>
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
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}