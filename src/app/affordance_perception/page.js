"use client";
import React from 'react';
import CanvasWrapper from './components/CanvasWrapper';
import Room from './components/Room';
import Ramp from './components/Ramp';

const AffordancePerceptionUX = () => {
  return (
    <div className="min-h-screen bg-primaryBg text-primaryText relative">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center">
        <div className="p-10 rounded-2xl">
          <h1 className="text-4xl font-bold mb-4">
            Effects of Postural Sway and Illumination on Affordance Perception
          </h1>
          <p className="text-lg mb-6">
            Exploring user perception in VR with an intuitive, user-centered design.
          </p>
          <p className="text-md italic">
            A case study for UI/UX innovation in collaboration with Dr. Hajnal’s Lab.
          </p>
        </div>
        <nav className="py-8 px-8 max-w-5xl mx-auto">
          <ul className="flex space-x-6 justify-center">
            <li>
              <a href="#project-overview" className="hover:underline">
                Project Overview
              </a>
            </li>
            <li>
              <a href="#design-process" className="hover:underline">
                Design Process
              </a>
            </li>
            <li>
              <a href="#technical-details" className="hover:underline">
                Technical Details
              </a>
            </li>
            <li>
              <a href="#challenges-solutions" className="hover:underline">
                Challenges &amp; Solutions
              </a>
            </li>
            <li>
              <a href="#applications-next" className="hover:underline">
                Applications &amp; Next Steps
              </a>
            </li>
          </ul>
        </nav>
      </section>

      {/* Project Overview */}
      <section id="project-overview" className="py-16 px-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Project Overview</h2>
        <p className="text-lg leading-7 mb-4">
          This project investigates how postural sway and varying illumination conditions influence affordance perception within a VR environment.
          It bridges rigorous technical methods with innovative UX design principles.
        </p>
        <p className="text-lg leading-7">
          By understanding the interplay between physical movement and visual cues, the project aims to develop insights that drive safer, more intuitive interactions in virtual spaces.
        </p>
      </section>

      {/* Design Process */}
      <section id="design-process" className="py-16 px-8">
        <h2 className="text-3xl font-bold mb-6">Design Process</h2>
        <p className="text-lg leading-7 mb-4">
          Approaching the project from a user-centered perspective, I prioritized iterative design and usability testing from the start.
          Early on, I developed wireframes and prototypes using Figma to map out intuitive flows and ensure that the VR interface was accessible and engaging.
        </p>
        <ul className="list-disc pl-6 text-lg leading-7">
          <li>Conducted user research to pinpoint interaction challenges in VR.</li>
          <li>Developed early wireframes and interactive prototypes to test usability.</li>
          <li>Iteratively refined the design based on user feedback and testing.</li>
        </ul>
      </section>

      {/* Technical Details */}
      <section id="technical-details" className="py-16 px-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Technical Details</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-4">
            <h3 className="text-2xl font-semibold mb-2">Platform</h3>
            <p>Unity (VR)</p>
          </div>
          <div className="p-4">
            <h3 className="text-2xl font-semibold mb-2">Programming Language</h3>
            <p>C#</p>
          </div>
          <div className="p-4">
            <h3 className="text-2xl font-semibold mb-2">Focus Areas</h3>
            <ul className="list-disc pl-6">
              <li>Postural sway tracking and analysis</li>
              <li>Dynamic illumination adjustments</li>
              <li>Affordance perception measurement</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Challenges & Solutions */}
      <section id="challenges-solutions" className="py-16 px-8">
        <h2 className="text-3xl font-bold mb-6">Challenges &amp; Solutions</h2>
        <div className="space-y-6">
          <div className="p-4">
            <h3 className="text-2xl font-semibold mb-2">Tracking Subtle Movements</h3>
            <p>
              <strong>Challenge:</strong> Capturing minute postural adjustments in real-time.
            </p>
            <p>
              <strong>Solution:</strong> Integrated high-precision VR tracking systems and fine-tuned sensitivity settings to capture subtle movements.
            </p>
          </div>
          <div className="p-4">
            <h3 className="text-2xl font-semibold mb-2">Realistic Illumination</h3>
            <p>
              <strong>Challenge:</strong> Simulating variable lighting conditions while maintaining performance.
            </p>
            <p>
              <strong>Solution:</strong> Leveraged Unity’s advanced lighting engine with custom dynamic scripts to manage illumination levels.
            </p>
          </div>
          <div className="p-4">
            <h3 className="text-2xl font-semibold mb-2">User Perception Metrics</h3>
            <p>
              <strong>Challenge:</strong> Quantifying subjective affordance perception in a controlled setting.
            </p>
            <p>
              <strong>Solution:</strong> Designed interactive tasks that correlate objective head movement data with user judgments.
            </p>
          </div>
        </div>
      </section>

      {/* Applications & Next Steps */}
      <section id="applications-next" className="py-16 px-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Applications &amp; Next Steps</h2>
        <ul className="list-disc pl-6 text-lg leading-7">
          <li>
            Analyze data to uncover key insights into user interaction and affordance perception.
          </li>
          <li>
            Refine the VR environment based on iterative user testing and feedback.
          </li>
          <li>
            Leverage findings to enhance VR UI/UX design for improved safety and usability.
          </li>
        </ul>
      </section>

      {/* Experiment Scene */}
      <section id="experiment-scene" className="py-16 px-8 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Experiment Scene</h2>
        <ExperimentScene />
      </section>
    </div>
  );
};

const ExperimentScene = () => {
  return (
    <CanvasWrapper>
      <Room />
      <Ramp />
      {/* Future: Add interactive panels or UI overlays here */}
    </CanvasWrapper>
  );
};

export default AffordancePerceptionUX;
