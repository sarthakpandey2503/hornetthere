import { PageShell } from "../components/PageShell";
import { site } from "../data/site";

export function Experience() {
  return (
    <PageShell
      cwd="experience"
      title="experience"
      lede="internships and research"
    >
      {site.experience.map((job) => (
        <article key={`${job.org}-${job.dates}`} className="card">
          <h2>{job.role}</h2>
          <p className="meta">
            {job.org} · {job.location} · {job.dates}
          </p>
          <ul>
            {job.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </article>
      ))}
    </PageShell>
  );
}
