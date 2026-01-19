'use client';

import ProjectLayout from '@/app/components/ProjectLayout';
import Hero from '@/app/components/Hero';
import SectionWrapper from '@/app/components/SectionWrapper';
import TechStack from '@/app/components/TechStack';

/**
 * EXAMPLE: Custom Project Layout
 * 
 * This is a template showing how to create a custom project page.
 * To use this pattern for your own project:
 * 
 * 1. Create a folder: src/app/components/projects/YourProjectName/
 * 2. Copy this file into that folder as page.js
 * 3. Customize the content below
 * 4. Update projects.config.js and set customComponent: 'YourProjectName'
 * 
 * Delete this file once you've created your own.
 */

export default function ExampleProject() {
  return (
    <ProjectLayout title="Example Custom Project">
      <Hero
        title="Example Project"
        subtitle="This is an example of a custom project layout"
        backgroundImage="/Ramp_Project.png"
      />

      <SectionWrapper id="overview" title="Overview" minHeightFull={false}>
        <p>
          This section demonstrates how to structure custom project content using reusable components.
        </p>
      </SectionWrapper>

      <SectionWrapper id="features" title="Key Features">
        <ul className="list-disc list-inside space-y-2">
          <li>Feature one goes here</li>
          <li>Feature two goes here</li>
          <li>Feature three goes here</li>
        </ul>
      </SectionWrapper>

      <SectionWrapper id="tech" title="Technologies Used">
        <TechStack technologies={['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS']} />
      </SectionWrapper>

      <SectionWrapper id="learnings" title="What I Learned">
        <p>
          Describe the key learnings from this project...
        </p>
      </SectionWrapper>

      <SectionWrapper id="links" title="Links">
        <div className="space-y-2">
          <p>
            <a href="#" className="text-accent hover:text-secondaryText transition">
              View Live Demo →
            </a>
          </p>
          <p>
            <a href="#" className="text-accent hover:text-secondaryText transition">
              GitHub Repository →
            </a>
          </p>
        </div>
      </SectionWrapper>
    </ProjectLayout>
  );
}
