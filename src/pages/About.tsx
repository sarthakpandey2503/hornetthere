import { PageShell } from "../components/PageShell";
import { site } from "../data/site";

export function About() {
  return (
    <PageShell
      cwd="about"
      title="about"
      lede={`${site.name} · ${site.alias}`}
    >
      <article className="card">
        <p>{site.about.summary}</p>
      </article>
      <article className="card">
        <h2>education</h2>
        <p className="meta">{site.about.education.years}</p>
        <h3>{site.about.education.degree}</h3>
        <p>{site.about.education.school}</p>
        <p className="muted-note">{site.about.education.details}</p>
      </article>
    </PageShell>
  );
}
