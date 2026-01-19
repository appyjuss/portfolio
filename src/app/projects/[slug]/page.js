'use client';

import { notFound } from 'next/navigation';
import dynamic from 'next/dynamic';
import { projects } from '@/app/projects.config';
import ProjectLayout from '@/app/components/ProjectLayout';
import Hero from '@/app/components/Hero';

export default function ProjectPage({ params }) {
  const { slug } = params;

  // Find project from config
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // If it's an existing project (not in dynamic route), redirect
  if (project.type === 'existing') {
    notFound();
  }

  // If project has a custom component, load it dynamically
  if (project.customComponent) {
    const CustomComponent = dynamic(
      () =>
        import(`@/app/components/projects/${project.customComponent}/page`).catch(
          () => notFound()
        ),
      { ssr: false }
    );
    return <CustomComponent />;
  }

  // Default layout for new projects
  return (
    <ProjectLayout title={project.title}>
      <Hero
        title={project.title}
        subtitle={project.description}
        backgroundImage={project.image}
      />
      <section className="py-6 space-y-4">
        <h2 className="text-lg font-semibold">About This Project</h2>
        <p>{project.description}</p>
        <div>
          <h3 className="text-md font-semibold mb-2">Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech, index) => (
              <span
                key={index}
                className="text-primaryText border border-primaryText opacity-25 text-xs font-medium py-1 px-2 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>
      <section className="py-6 space-y-4">
        <h2 className="text-lg font-semibold">Content Coming Soon</h2>
        <p className="text-secondaryText">
          Check back soon for detailed project information, case studies, and more.
        </p>
      </section>
    </ProjectLayout>
  );
}
