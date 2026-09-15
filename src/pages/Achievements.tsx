import { PageShell } from "../components/PageShell";
import { site } from "../data/site";

export function Achievements() {
  return (
    <PageShell
      cwd="achievements"
      title="achievements"
      lede="CTFs, organizing, and roles"
    >
      {site.achievements.map((item) => (
        <article key={item.title} className="card">
          <h2>{item.title}</h2>
          <p>{item.detail}</p>
        </article>
      ))}
    </PageShell>
  );
}
