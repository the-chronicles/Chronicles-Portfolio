"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import CaseLayout, { ActionButton } from "./CaseLayout";

// Illustrative figures only — the real platform holds each athlete's own data.
const athletes = [
  { name: "Profile · Football", meta: "Midfielder · U17", stats: [["matches", "24"], ["goals", "7"], ["assists", "11"]] },
  { name: "Profile · Basketball", meta: "Point guard · U18", stats: [["games", "18"], ["points", "212"], ["assists", "96"]] },
  { name: "Profile · Athletics", meta: "Sprints · U16", stats: [["meets", "9"], ["best 100m", "11.2s"], ["medals", "5"]] },
];

export default function AthlumeCase() {
  const [i, setI] = useState(0);
  const svg = useRef<SVGSVGElement>(null);
  const a = athletes[i];
  const next = () => {
    const el = svg.current;
    if (!el) return;
    const swaps = el.querySelectorAll(".swap");
    gsap.fromTo(el.querySelector(".banner"), { scaleX: 0 }, { scaleX: 1, duration: 0.8, ease: "expo.inOut", svgOrigin: "46 140" });
    gsap.to(swaps, {
      y: -14,
      opacity: 0,
      duration: 0.22,
      stagger: 0.03,
      ease: "power2.in",
      onComplete: () => {
        setI((n) => (n + 1) % athletes.length);
        gsap.fromTo(swaps, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: "power3.out" });
      },
    });
  };

  return (
    <CaseLayout
      info={{
        index: "01",
        year: "2025",
        stack: "Next.js · React · TypeScript · Tailwind",
        title: "Athlume: a visibility platform for youth athletes",
        sector: "Sports tech · Nigeria · at Overbrim Technology",
        body: "I led the frontend for Nigeria's first visibility platform for young athletes. Athletes build profiles with their sport, position, stats and highlights, then update them season by season. Built on reusable profile and content components, tuned for phones first.",
        steps: ["Design", "Build", "Deploy"],
      }}
      actions={
        <>
          <ActionButton onClick={next}>Next profile</ActionButton>
          <a className="btn" href="https://www.athlumesports.com/" target="_blank" rel="noopener" data-magnetic>
            Live site ↗
          </a>
        </>
      }
      plate={
        <svg ref={svg} viewBox="0 0 640 480" role="img" aria-label="Redrawn athlete profile page from Athlume, with the components labelled">
          <rect x="30" y="44" width="420" height="392" rx="10" className="ph-b" />
          <line x1="30" y1="76" x2="450" y2="76" className="s-line" />
          <circle cx="50" cy="60" r="4" className="f-mu" />
          <circle cx="64" cy="60" r="4" className="f-mu" />
          <circle cx="78" cy="60" r="4" className="f-mu" />
          <text x="100" y="64" className="t">athlumesports.com / athlete</text>
          <rect x="46" y="92" width="388" height="96" className="f-ac banner" />
          <circle cx="96" cy="188" r="34" style={{ stroke: "var(--bg)", strokeWidth: 4, fill: "var(--raised)" }} />
          <g className="swap">
            <text x="144" y="214" className="t2b" style={{ fontSize: 20 }}>{a.name}</text>
            <text x="144" y="234" className="t">{a.meta}</text>
          </g>
          <g className="s-line">
            <rect x="46" y="256" width="120" height="70" rx="6" />
            <rect x="180" y="256" width="120" height="70" rx="6" />
            <rect x="314" y="256" width="120" height="70" rx="6" />
          </g>
          {a.stats.map(([label, value], k) => (
            <g className="swap" key={k}>
              <text x={58 + k * 134} y="276" className="t">{label}</text>
              <text x={58 + k * 134} y="312" className="t3" style={{ fontSize: 28 }}>{value}</text>
            </g>
          ))}
          <text x="46" y="356" className="t">highlights</text>
          <rect x="46" y="366" width="120" height="54" className="f-ink" />
          <rect x="180" y="366" width="120" height="54" className="f-ink" style={{ opacity: 0.75 }} />
          <rect x="314" y="366" width="120" height="54" className="f-ink" style={{ opacity: 0.5 }} />
          <path d="M100 383 l14 10 l-14 10z" className="f-bg" />
          <line x1="452" y1="140" x2="490" y2="140" className="s-ac" />
          <text x="496" y="128" className="t">component</text>
          <text x="496" y="146" className="t2">&lt;ProfileHeader /&gt;</text>
          <line x1="436" y1="290" x2="490" y2="290" className="s-ac" />
          <text x="496" y="278" className="t">component</text>
          <text x="496" y="296" className="t2">&lt;StatCard /&gt; × 3</text>
          <line x1="436" y1="392" x2="490" y2="392" className="s-ac" />
          <text x="496" y="380" className="t">component</text>
          <text x="496" y="398" className="t2">&lt;Highlights /&gt;</text>
          {athletes.map((_, k) => (
            <circle key={k} cx={222 + k * 18} cy="452" r="4" style={{ fill: k === i ? "var(--accent)" : "var(--line2)" }} />
          ))}
        </svg>
      }
    />
  );
}
