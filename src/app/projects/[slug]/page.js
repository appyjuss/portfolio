import { notFound } from "next/navigation";
import ProjectTopBar from "../../ProjectTopBar";
import { projects, getProject, SHOW_PROJECT_IMAGES } from "../../projectsData";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project ? project.title : "Project" };
}

function Section({ s }) {
  return (
    <div className="mt-7">
      {s.title && <h2 className="cs-h"># {s.title}</h2>}
      {s.body && <p className="cs-p whitespace-pre-line">{s.body}</p>}
      {s.bullets && (
        <ul className="cs-ul">
          {s.bullets.map((b, i) => (
            <li key={i}>{b}</li>
          ))}
        </ul>
      )}
      {SHOW_PROJECT_IMAGES && s.img && (
        <img src={basePath + s.img} alt={s.alt || s.title || ""} className="cs-img" />
      )}
      {s.embed && (
        <div className="cs-embed">
          <iframe
            src={s.embed}
            title={s.title || "embed"}
            allowFullScreen
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <div className="min-h-screen">
      <ProjectTopBar name={project.slug} />

      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <p className="prompt text-sm">
          <span className="prompt-path">:~$ </span>
          <span className="prompt-cmd">cat README.md</span>
        </p>

        <h1 className="cs-title">{project.title}</h1>
        {project.tagline && <p className="cs-p mt-2">{project.tagline}</p>}

        <div className="flex flex-wrap gap-2 mt-3">
          {project.stack.map((tech, i) => (
            <span key={i} className="stack-pill">
              {tech}
            </span>
          ))}
        </div>

        {(project.live || project.source) && (
          <div className="flex flex-wrap gap-3 mt-5">
            {project.live && (
              <a
                className="cs-link"
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                live demo
              </a>
            )}
            {project.source && (
              <a
                className="cs-link"
                href={project.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                source
              </a>
            )}
          </div>
        )}

        {SHOW_PROJECT_IMAGES && project.hero && (
          <img
            src={basePath + project.hero}
            alt={project.alt}
            className="cs-img"
          />
        )}

        {project.sections?.map((s, i) => (
          <Section key={i} s={s} />
        ))}
      </div>
    </div>
  );
}
