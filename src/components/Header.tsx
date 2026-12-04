"use client";

import { cycleAccent, PALETTE_EVENT, toggleTheme } from "@/lib/ui";
import { site } from "@/data/content";

const links = [
  { href: "#work", n: "02", label: "Work" },
  { href: "#projects", n: "03", label: "Projects" },
  { href: "#experience", n: "04", label: "Experience" },
  { href: "#services", n: "05", label: "Services" },
];

export default function Header() {
  const openPalette = () => window.dispatchEvent(new Event(PALETTE_EVENT));

  return (
    <header className="top" id="site-header">
      <a className="brand" href="#top" aria-label={`${site.brand}, back to top`}>
        <span className="word">
          {site.brand}
          <i>.</i>
        </span>
        <span className="mono">/ {site.name}</span>
      </a>
      <nav className="nav" aria-label="Main">
        <ul>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href}>
                <span aria-hidden="true">{l.n}</span>
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="tools">
        <button className="icon" type="button" aria-label="Toggle light / dark theme" onClick={toggleTheme}>
          <span className="half" />
        </button>
        <button className="icon" type="button" aria-label="Change accent colour" onClick={() => cycleAccent()}>
          <span className="dot" />
        </button>
        <button className="icon" type="button" aria-label="Open command palette (Ctrl K)" onClick={openPalette}>
          ⌘K
        </button>
        <a className="btn solid cta" href="#contact" data-magnetic>
          Start a project
        </a>
        <button className="btn menu" type="button" onClick={openPalette}>
          Menu
        </button>
      </div>
      <div className="prog" aria-hidden="true">
        <i />
        <b id="scroll-pct">00%</b>
      </div>
    </header>
  );
}
