"use client";
import React from 'react';
import { Linkedin, Github, Mail } from 'lucide-react'; // Import Mail icon
import Projects from './Projects';
import GitHubHeatMap from './Heatmap';

export default function Home() {
  return (
    <div className="min-h-screen bg-primaryBg text-primaryText relative">

      {/* GitHub Heat Map Background */}
      <div className="absolute top-0 left-0  w-full h-full opacity-5 z-0 flex items-start justify-end overflow-x-auto">
        <GitHubHeatMap />
      </div>

      {/* Hero Section */}
      <section className="relative max-w-6xl mx-auto px-4 py-8 space-y-2 rounded-lg text-primaryText z-10">
        <div>
          <a href="/"><img alt="pratima-profile-picture" loading="eager" width="50" height="50" decoding="async" data-nimg="1" className="rounded-full" style={{ color: 'transparent' }} src='${basePath}/profile.jpg' /></a>
          <h1 className="font-medium mt-2 text-primaryText text-xl font-heading">Pratima Rajbanshi</h1>
          <p className="text-primaryText">BSc Computer Science at the University of Southern Mississippi</p>
          <p className="text-primaryText">USA</p>
        </div>

        <div className="space-x-4 flex">
          <a href="https://www.linkedin.com/in/pratima-rajbanshi-54385525a/" target="_blank" rel="noopener noreferrer" className="text-secondaryText hover:text-accent">
            <Linkedin className="w-6 h-6" />
          </a>
          <a href="https://github.com/appyjuss" target="_blank" rel="noopener noreferrer" className="text-secondaryText hover:text-accent">
            <Github className="w-6 h-6" />
          </a>
          <a href="mailto:pratima.rajbanshi@usm.edu" target="_blank" rel="noopener noreferrer" className="text-secondaryText hover:text-accent">
            <Mail className="w-6 h-6" />
          </a>
        </div>
      </section>

      <section className="about-section relative max-w-6xl mx-auto px-4 py-8 space-y-2 rounded-lg text-primaryText z-10">
        <h2 className="font-medium mt-2 text-primaryText text-xl font-heading">About Me</h2>
        <p className="text-primaryText">
          As a full-time student, I am dedicated to learning and applying new skills through hands-on projects. I am eager to grow, contribute, and continuously improve in the field.
        </p>
      </section>

      <div className=" relative z-10">
        <Projects /> 
      </div>

    </div>
  );
}
