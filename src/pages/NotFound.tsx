import { PageShell } from "../components/PageShell";

export function NotFound() {
  return (
    <PageShell cwd="?" title="not found" lede="cd: no such file or directory">
      <article className="card">
        <p className="muted-note">
          That path is not on this host. Use <code>cd ~</code> to return to the
          shell, then <code>ls</code>.
        </p>
      </article>
    </PageShell>
  );
}
