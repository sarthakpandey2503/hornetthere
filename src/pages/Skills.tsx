import { PageShell } from "../components/PageShell";
import { site } from "../data/site";

export function Skills() {
  return (
    <PageShell cwd="skills" title="skills" lede="what I work with">
      {Object.entries(site.skills).map(([group, items]) => (
        <article key={group} className="card skill-group">
          <h3>{group}</h3>
          <div className="tags">
            {items.map((item) => (
              <span key={item} className="tag">
                {item}
              </span>
            ))}
          </div>
        </article>
      ))}
    </PageShell>
  );
}
