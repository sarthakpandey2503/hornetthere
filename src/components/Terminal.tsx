import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { site } from "../data/site";

type LogItem =
  | { id: string; kind: "system"; text: string }
  | { id: string; kind: "command"; text: string }
  | { id: string; kind: "output"; lines: string[] }
  | { id: string; kind: "help" }
  | { id: string; kind: "listing" };

type TerminalProps = {
  mode: "full" | "side";
};

const COMMAND_NAMES: Set<string> = new Set(
  site.commands.map((cmd) => cmd.name),
);

function nextId(prefix: string, n: number) {
  return `${prefix}-${n}`;
}

function normalize(raw: string) {
  return raw.trim().toLowerCase().replace(/\/+$/, "");
}

export function Terminal({ mode }: TerminalProps) {
  const uid = useId();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const [draft, setDraft] = useState("");
  const [log, setLog] = useState<LogItem[]>([]);
  const seq = useRef(0);

  const cwd =
    pathname === "/" || pathname === ""
      ? "~"
      : `~${pathname.startsWith("/") ? pathname : `/${pathname}`}`;

  useEffect(() => {
    inputRef.current?.focus();
  }, [log, mode]);

  useEffect(() => {
    const el = logRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [log, mode]);

  function push(item: LogItem) {
    setLog((prev) => [...prev, item]);
  }

  function nid() {
    const id = nextId(uid, seq.current);
    seq.current += 1;
    return id;
  }

  function run(name: string, echo = name) {
    push({ id: nid(), kind: "command", text: echo });

    if (name === "help") {
      push({ id: nid(), kind: "help" });
      return;
    }
    if (name === "ls") {
      push({ id: nid(), kind: "listing" });
      return;
    }
    if (name === "whoami") {
      push({ id: nid(), kind: "output", lines: [...site.whoami] });
      return;
    }
    if (name === "clear") {
      setLog([]);
      return;
    }
    if (name === "resume") {
      push({
        id: nid(),
        kind: "output",
        lines: [`opening ${site.resumePath} …`],
      });
      window.open(site.resumePath, "_blank", "noopener,noreferrer");
    }
  }

  function submitTyped(raw: string) {
    const echo = raw.trim();
    if (!echo) return;

    const token = normalize(echo);

    if (COMMAND_NAMES.has(token)) {
      run(token, echo);
      return;
    }

    const section = site.sections.find((item) => item.name === token);
    if (section) {
      push({ id: nid(), kind: "command", text: echo });
      navigate(section.path);
      return;
    }

    if (token === "cd" || token === "cd ~" || token === "cd .") {
      push({ id: nid(), kind: "command", text: echo });
      if (token === "cd ~") navigate("/");
      return;
    }

    if (token.startsWith("cd ")) {
      const target = token
        .slice(3)
        .trim()
        .replace(/\/+$/, "")
        .replace(/^~\//, "");
      if (target === "~" || target === "." || target === "") {
        push({ id: nid(), kind: "command", text: echo });
        if (target === "~" || target === "") navigate("/");
        return;
      }
      const dest = site.sections.find((item) => item.name === target);
      if (dest) {
        push({ id: nid(), kind: "command", text: echo });
        navigate(dest.path);
        return;
      }
      push({ id: nid(), kind: "command", text: echo });
      push({
        id: nid(),
        kind: "output",
        lines: [`bash: cd: ${target}: no such file or directory`],
      });
      return;
    }

    const cmd = token.split(/\s+/)[0] ?? echo;
    push({ id: nid(), kind: "command", text: echo });
    push({
      id: nid(),
      kind: "output",
      lines: [`bash: ${cmd}: command not found`],
    });
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    submitTyped(draft);
    setDraft("");
  }

  return (
    <div
      className={`terminal-shell terminal-shell--${mode}`}
      onClick={() => inputRef.current?.focus()}
    >
      <section
        className={`terminal terminal--${mode}`}
        aria-label="Portfolio terminal"
      >
        <div className="titlebar">
          <div className="traffic" aria-hidden="true">
            <span className="c-red" />
            <span className="c-yellow" />
            <span className="c-green" />
          </div>
          <div className="titlebar-label">
            {site.alias}@{site.host}: {cwd}
          </div>
        </div>
        <div className="term-body">
          <div className="log" ref={logRef} role="log" aria-live="polite">
            {site.boot.map((line) => (
              <div key={line} className="log-line system">
                {line}
              </div>
            ))}
            {log.map((item) => {
              if (item.kind === "system") {
                return (
                  <div key={item.id} className="log-line system">
                    {item.text}
                  </div>
                );
              }
              if (item.kind === "command") {
                return (
                  <div key={item.id} className="log-line command">
                    <span className="prompt">{site.prompt}</span>
                    {item.text}
                  </div>
                );
              }
              if (item.kind === "output") {
                return (
                  <div key={item.id} className="log-line output">
                    {item.lines.join("\n")}
                  </div>
                );
              }
              if (item.kind === "help") {
                return (
                  <div key={item.id} className="help-table">
                    {site.commands.map((cmd) => (
                      <div key={cmd.name} className="help-row">
                        <button
                          type="button"
                          className="cmd-chip"
                          onClick={() => {
                            setDraft("");
                            run(cmd.name);
                          }}
                        >
                          {cmd.name}
                        </button>
                        <span className="hint">{cmd.hint}</span>
                      </div>
                    ))}
                  </div>
                );
              }
              return (
                <div key={item.id} className="listing">
                  {site.sections.map((section) => (
                    <Link
                      key={section.path}
                      className="dir-link"
                      to={section.path}
                    >
                      <span>
                        {section.name}
                        <span className="slash">/</span>
                      </span>
                      <span className="dir-hint">{section.hint}</span>
                    </Link>
                  ))}
                </div>
              );
            })}
            <form className="prompt-line" onSubmit={onSubmit}>
              <label className="prompt" htmlFor="terminal-input">
                {site.prompt}
              </label>
              <input
                id="terminal-input"
                ref={inputRef}
                className="prompt-input"
                value={draft}
                autoComplete="off"
                autoCapitalize="off"
                autoCorrect="off"
                spellCheck={false}
                aria-label="Type a command"
                onChange={(event) => setDraft(event.target.value)}
              />
            </form>
          </div>
          <div className="cmd-bar" aria-label="Commands">
            {site.commands.map((cmd) => (
              <button
                key={cmd.name}
                type="button"
                className="cmd-chip"
                onClick={() => {
                  setDraft("");
                  run(cmd.name);
                }}
              >
                {cmd.name}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
