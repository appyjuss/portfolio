import { notFound } from "next/navigation";
import ProjectTopBar from "../../ProjectTopBar";
import { projects, getProject } from "../../projectsData";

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
      {s.img && (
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

      <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
        <div className="terminal-window">
          <div className="terminal-bar">
            <span className="terminal-dot dot-rose" />
            <span className="terminal-dot dot-blossom" />
            <span className="terminal-dot dot-petal" />
            <span className="terminal-title truncate">
              ~/projects/{project.slug}/README.md
            </span>
          </div>

          <div className="p-5 sm:p-8">
            <p className="prompt text-sm">
              <span className="prompt-path">:~$ </span>
              <span className="prompt-cmd">cat README.md</span>
            </p>

            <h1 className="cs-title">{project.title}</h1>
            {project.tagline && (
              <p className="cs-p mt-2">{project.tagline}</p>
            )}

            <div className="flex flex-wrap gap-2 mt-3">
              {project.stack.map((tech, i) => (
                <span key={i} className="stack-pill">
                  {tech}
                </span>
              ))}
            </div>

            {project.hero && (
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
      </div>
    </div>
  );
}
