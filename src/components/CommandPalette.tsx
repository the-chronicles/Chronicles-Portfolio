"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cycleAccent, GRID_EVENT, PALETTE_EVENT, scrollToId, toggleTheme } from "@/lib/ui";
import { site } from "@/data/content";

type Command = { title: string; kind: string; run: () => void };

export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [grid, setGrid] = useState(false);
  const [toast, setToast] = useState("");

  const showToast = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2200);
  }, []);

  const commands = useMemo<Command[]>(
    () => [
      { title: "Go to selected work", kind: "Section", run: () => scrollToId("work") },
      { title: "Go to all projects", kind: "Section", run: () => scrollToId("projects") },
      { title: "Go to experience", kind: "Section", run: () => scrollToId("experience") },
      { title: "Go to services", kind: "Section", run: () => scrollToId("services") },
      { title: "Start a project", kind: "Section", run: () => scrollToId("contact") },
      { title: "Open GitHub", kind: "Link", run: () => window.open(site.github, "_blank", "noopener") },
      { title: "Open LinkedIn", kind: "Link", run: () => window.open(site.linkedin, "_blank", "noopener") },
      { title: "Toggle light / dark", kind: "Action", run: toggleTheme },
      { title: "Change accent colour", kind: "Action", run: () => cycleAccent() },
      { title: "Show or hide the grid", kind: "Action", run: () => setGrid((g) => !g) },
      {
        title: "Copy email address",
        kind: "Action",
        run: () =>
          navigator.clipboard
            ?.writeText(site.email)
            .then(() => showToast("Email copied"))
            .catch(() => showToast(site.email)),
      },
    ],
    [showToast],
  );

  const shown = commands.filter((c) => c.title.toLowerCase().includes(query.trim().toLowerCase()));

  const open = useCallback(() => {
    setQuery("");
    setSelected(0);
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
    window.setTimeout(() => input.current?.focus(), 0);
  }, []);

  const run = (i: number) => {
    const c = shown[i];
    if (!c) return;
    dialog.current?.close();
    c.run();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
        return;
      }
      const tag = (document.activeElement as HTMLElement | null)?.tagName ?? "";
      if (/INPUT|TEXTAREA|SELECT/.test(tag) || e.metaKey || e.ctrlKey || e.altKey || dialog.current?.open) return;
      if (e.key === "g" || e.key === "G") setGrid((g) => !g);
    };
    const onGrid = () => setGrid((g) => !g);
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, open);
    window.addEventListener(GRID_EVENT, onGrid);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, open);
      window.removeEventListener(GRID_EVENT, onGrid);
    };
  }, [open]);

  const onInputKey = (e: React.KeyboardEvent) => {
    if (!shown.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelected((s) => (s + 1) % shown.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelected((s) => (s - 1 + shown.length) % shown.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(selected);
    }
  };

  return (
    <>
      <div className={`grid${grid ? " on" : ""}`} aria-hidden="true">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <dialog
        ref={dialog}
        className="pal"
        aria-label="Command palette"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <input
          ref={input}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSelected(0);
          }}
          onKeyDown={onInputKey}
          placeholder="Type a command or section…"
          autoComplete="off"
          aria-label="Search commands"
        />
        <ul role="listbox">
          {shown.length ? (
            shown.map((c, i) => (
              <li key={c.title}>
                <button type="button" role="option" aria-selected={i === selected} onClick={() => run(i)}>
                  {c.title}
                  <span>{c.kind}</span>
                </button>
              </li>
            ))
          ) : (
            <li className="empty">Nothing matches</li>
          )}
        </ul>
      </dialog>
      <div className={`toast${toast ? " on" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  );
}
