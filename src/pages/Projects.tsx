import { PageShell } from "../components/PageShell";
import { site } from "../data/site";

export function Projects() {
  return (
    <PageShell cwd="projects" title="projects" lede="things I shipped">
      {site.projects.map((project) => (
        <article key={project.name} className="card">
          <h2>{project.name}</h2>
          <p className="meta">{project.tagline}</p>
          <ul>
            {project.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
          <div className="tags">
            {project.stack.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
          {project.github ? (
            <div className="btn-row">
              <a
                className="btn"
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                github
              </a>
            </div>
          ) : null}
        </article>
      ))}
    </PageShell>
  );
}
