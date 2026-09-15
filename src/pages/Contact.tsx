import { PageShell } from "../components/PageShell";
import { site } from "../data/site";

export function Contact() {
  return (
    <PageShell cwd="contact" title="contact" lede="say hello">
      <article className="card">
        <ul className="contact-list">
          <li>
            <span className="label">email</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </li>
          <li>
            <span className="label">github</span>
            <a href={site.github} target="_blank" rel="noreferrer">
              github.com/sarthakpandey2503
            </a>
          </li>
          <li>
            <span className="label">linkedin</span>
            <a href={site.linkedin} target="_blank" rel="noreferrer">
              linkedin.com/in/sarthak-pandey-77a6a8320
            </a>
          </li>
        </ul>
        <div className="btn-row">
          <a className="btn" href={site.resumePath} target="_blank" rel="noreferrer">
            resume.pdf
          </a>
        </div>
      </article>
    </PageShell>
  );
}
