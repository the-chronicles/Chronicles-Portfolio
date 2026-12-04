"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import CaseLayout, { ActionButton } from "./CaseLayout";
import { RELEASE_EVENT } from "@/lib/ui";

gsap.registerPlugin(useGSAP);

// Version numbers are from each app's store listing.
const releases = [
  { name: "Athletic Station", note: "v1.0.3", stores: "iOS · Android" },
  { name: "Kanoa", note: "v1.02", stores: "iOS · Android" },
  { name: "RDO Pro", note: "v1.4", stores: "iOS" },
  { name: "Outlo", note: "live", stores: "iOS · Android" },
  { name: "TMO-VCGreen", note: "BLE", stores: "iOS" },
  { name: "CompartoUY", note: "live", stores: "iOS · Android" },
];
const COMMAND = "releases --shipped";

export default function ReleaseCase() {
  const svg = useRef<SVGSVGElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const el = svg.current!;
      const cmd = el.querySelector<SVGTextElement>(".cmd")!;
      const typed = { n: 0 };
      tl.current = gsap
        .timeline({ paused: true })
        .set(el.querySelectorAll(".ll"), { opacity: 0, x: -12 })
        .set(cmd, { textContent: "" })
        .to(typed, {
          n: COMMAND.length,
          duration: 0.9,
          ease: "none",
          onUpdate: () => {
            cmd.textContent = COMMAND.slice(0, Math.round(typed.n));
          },
        })
        .to(el.querySelectorAll(".ll"), { opacity: 1, x: 0, duration: 0.35, stagger: 0.22, ease: "power3.out" }, "+=0.15")
        .fromTo(el.querySelectorAll(".tick"), { scale: 0, transformOrigin: "center" }, { scale: 1, duration: 0.3, stagger: 0.22, ease: "back.out(3)" }, "<");
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) tl.current.progress(1);
    },
    { scope: svg },
  );


  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    let played = false;
    const once = () => {
      if (played) return;
      played = true;
      tl.current?.restart();
    };
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.isIntersecting && once()), { threshold: 0.5 });
    io.observe(el);
    window.addEventListener(RELEASE_EVENT, once);
    return () => {
      io.disconnect();
      window.removeEventListener(RELEASE_EVENT, once);
    };
  }, []);

  return (
    <CaseLayout
      info={{
        index: "03",
        year: "2025 – 26",
        stack: "React Native · Expo · Firebase · EAS",
        title: "Six apps through store review",
        sector: "Mobile · iOS & Android · international clients",
        body: "Fitness, travel, construction, field equipment, social and local discovery: production apps I've built features for and taken through builds, testing and release on App Store Connect and Google Play, including a Bluetooth LE app that controls hardware in the field.",
        steps: ["Build", "Test", "Release"],
      }}
      actions={
        <>
          <ActionButton onClick={() => tl.current?.restart()} icon="▶">
            Replay release log
          </ActionButton>
          <a className="btn" href="#projects" data-magnetic>
            All the apps
          </a>
        </>
      }
      plate={
        <svg ref={svg} viewBox="0 0 640 480" role="img" aria-label="Release log listing six apps and the stores they shipped to">
          <rect x="34" y="40" width="572" height="400" rx="12" className="f-ink" />
          <circle cx="56" cy="62" r="5" className="f-mu" />
          <circle cx="72" cy="62" r="5" className="f-mu" />
          <circle cx="88" cy="62" r="5" className="f-mu" />
          <text x="320" y="66" className="tc" textAnchor="middle" style={{ opacity: 0.6 }}>releases.log</text>
          <text x="58" y="112" className="tca">$</text>
          <text x="76" y="112" className="tc cmd">{COMMAND}</text>
          {releases.map((r, k) => {
            const y = 152 + k * 34;
            return (
              <g className="ll" key={r.name}>
                <text x="58" y={y} className="tca tick">✓</text>
                <text x="76" y={y} className="tc">{r.name}</text>
                <text x="290" y={y} className="tc" style={{ opacity: 0.6 }}>{r.note}</text>
                <text x="582" y={y} className="tc" textAnchor="end">{r.stores}</text>
              </g>
            );
          })}
          <g className="ll">
            <line x1="58" y1="346" x2="582" y2="346" style={{ stroke: "var(--bg)", opacity: 0.25 }} />
            <text x="58" y="378" className="tca">6 apps</text>
            <text x="140" y="378" className="tc">· 10 store listings</text>
          </g>
          <g className="ll">
            <text x="58" y="412" className="tca">$</text>
            <rect x="76" y="401" width="9" height="15" className="f-ac caret-blink" />
          </g>
        </svg>
      }
    />
  );
}
