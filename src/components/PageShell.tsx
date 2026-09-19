import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { site } from "../data/site";

type PageShellProps = {
  cwd: string;
  title: string;
  lede?: string;
  children: ReactNode;
};

export function PageShell({ cwd, title, lede, children }: PageShellProps) {
  return (
    <div className="page-shell">
      <header className="page-bar">
        <div className="page-path">
          <strong>{site.alias}</strong>@{site.host}:~/{cwd}
        </div>
        <Link className="cd-home" to="/">
          cd ~
        </Link>
      </header>
      <h1 className="page-title">{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
      {children}
      <p className="shell-hint muted-note">
        shell on the right — history stays; type or click a command
      </p>
    </div>
  );
}
