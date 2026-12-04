"use client";

import { useRef, useState } from "react";
import { gsap } from "gsap";
import CaseLayout, { ActionButton } from "./CaseLayout";

// Illustrative figures only.
const roles = [
  {
    role: "customer", k: "Booking closes", v: "08:30",
    rows: [["Sliced × 40", "₦40,000"], ["Unsliced × 25", "₦25,000"], ["Saved this order", "₦650"]],
    tl: "total", tot: "₦65,000", btn: "Pay with Paystack",
  },
  {
    role: "distributor", k: "Drops left today", v: "4",
    rows: [["North route", "18 loaves"], ["Market road", "12 loaves"], ["Returns", "3 loaves"]],
    tl: "deliveries", tot: "9am – 4pm", btn: "Mark delivered",
  },
  {
    role: "staff", k: "Bakes today", v: "2",
    rows: [["Morning bake", "Logged"], ["Office sales", "Logged"], ["Night bake", "Pending"]],
    tl: "returns", tot: "Back to sales", btn: "Open dashboard",
  },
];

export default function BakeryCase() {
  const [i, setI] = useState(0);
  const svg = useRef<SVGSVGElement>(null);
  const r = roles[i];
  const next = () => {
    const screen = svg.current?.querySelector(".screen");
    if (!screen) return;
    gsap.timeline()
      .to(screen, { x: -24, opacity: 0, duration: 0.25, ease: "power2.in" })
      .add(() => setI((n) => (n + 1) % roles.length))
      .fromTo(screen, { x: 24, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" });
  };

  return (
    <CaseLayout
      info={{
        index: "02",
        year: "2026",
        stack: "Expo · NestJS · PostgreSQL · Paystack",
        title: "A bakery that runs on one app",
        sector: "Ordering & delivery · full stack · client build",
        body: "One iOS and Android app with role-based screens for customers, distributors and staff, plus a Next.js dashboard for the office. A NestJS API on PostgreSQL with Redis job queues handles the 8:30 order cutoff, timed reminders and Paystack payments, deployed on DigitalOcean.",
        steps: ["Design", "Build", "Deploy"],
      }}
      actions={<ActionButton onClick={next}>Switch role</ActionButton>}
      plate={
        <svg ref={svg} viewBox="0 0 640 480" role="img" aria-label="Redrawn phone screen from the bakery app, with notes on the cutoff job, roles and payments">
          <line x1="160" y1="128" x2="230" y2="128" className="s-ac" />
          <text x="40" y="112" className="t">cron · bullmq</text>
          <text x="40" y="132" className="t2">cutoff 08:30</text>
          <line x1="168" y1="268" x2="230" y2="268" className="s-ac" />
          <text x="40" y="252" className="t">push reminders</text>
          <text x="40" y="272" className="t2">−2h · −1h · −30m</text>
          <line x1="410" y1="190" x2="470" y2="190" className="s-ac" />
          <text x="480" y="176" className="t">rbac · 1 app</text>
          {roles.map((x, k) => (
            <text key={x.role} x="480" y={196 + k * 18} className="t2" style={{ fill: k === i ? "var(--accent)" : undefined }}>
              {x.role}
            </text>
          ))}
          <line x1="410" y1="370" x2="470" y2="370" className="s-ac" />
          <text x="480" y="356" className="t">payments</text>
          <text x="480" y="376" className="t2">Paystack</text>
          <rect x="230" y="36" width="180" height="400" rx="30" className="ph-b" />
          <rect x="290" y="50" width="60" height="8" rx="4" className="f-ink" />
          <g className="screen">
            <text x="250" y="94" className="t">role · {r.role}</text>
            <text x="250" y="124" className="t2">{r.k}</text>
            <text x="250" y="166" className="t3">{r.v}</text>
            <line x1="250" y1="186" x2="390" y2="186" className="s-line" />
            {r.rows.map(([a, b], k) => (
              <g key={k}>
                <text x="250" y={214 + k * 30} className="t2">{a}</text>
                <text x="390" y={214 + k * 30} className="t2" textAnchor="end">{b}</text>
              </g>
            ))}
            <line x1="250" y1="296" x2="390" y2="296" className="s-line" />
            <text x="250" y="326" className="t">{r.tl}</text>
            <text x="390" y="326" className="t2b" textAnchor="end">{r.tot}</text>
            <rect x="250" y="350" width="140" height="40" rx="20" className="f-ac" />
            <text x="320" y="374" className="tw" textAnchor="middle">{r.btn}</text>
          </g>
          {roles.map((_, k) => (
            <circle key={k} cx={302 + k * 18} cy="414" r="4" style={{ fill: k === i ? "var(--accent)" : "var(--line2)" }} />
          ))}
        </svg>
      }
    />
  );
}
