"use client";
import React from 'react';
import Image from 'next/image'; // Import the Image component

const projects = [
  {
    title: "Effects of Postural Sway and Illumination on Affordance Perception",
    image: "/Ramp_Project.png", // Correct path with leading slash

    techStack: "Unity, C#, VR Development",
    alt: "Effects of Postural Sway and Illumination on Affordance Perception"
  },
  {
    title: "The Designers Touch",
    image: "/destouch.png", // Correct path relative to the public directory
    techStack: "React, Three.js, Firebase",
    alt: "The Designers Touch"
  },
  {
    title: "Emoki",
    image: "/emoki.png", // Correct path relative to the public directory
    techStack: "React, Node.js, Sentiment Analysis API",
    alt: "Emoki"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto py-20 px-4">
      <h2 className="font-medium text-primaryText text-xl font-heading">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-4">
        {projects.map((project, index) => (
          <div key={index} className="bg-white rounded-lg overflow-hidden">
            <Image 
              src={project.image} 
              alt={project.alt} 
              className="w-full h-48 object-cover"
              width={500}
              height={300}
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-800">{project.title}</h3>
              <p className="text-gray-600 mt-2">{project.techStack}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
