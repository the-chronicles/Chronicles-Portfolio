"use client";

import { useState } from "react";
import { enquiryTypes, site } from "@/data/content";

// Opens the visitor's email app with the brief filled in, so no backend is needed.
export default function ContactForm() {
  const [sent, setSent] = useState("");

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return;
    if (!form.reportValidity()) return;

    const name = String(data.get("name") ?? "").trim();
    const org = String(data.get("org") ?? "").trim();
    const subject = `${data.get("kind")} — ${name}${org ? ` (${org})` : ""}`;
    const body = `${String(data.get("msg") ?? "").trim()}\n\n— ${name}\n${String(data.get("email") ?? "").trim()}`;

    setSent(
      `Thanks, ${name.split(/\s+/)[0] || "there"}. Your email app should open with the brief filled in. If it doesn't, write to ${site.email}.`,
    );
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="f">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" autoComplete="name" required />
      </div>
      <div className="f">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" autoComplete="email" required />
      </div>
      <div className="f">
        <label htmlFor="org">Company (optional)</label>
        <input id="org" name="org" autoComplete="organization" />
      </div>
      <div className="f sel">
        <label htmlFor="kind">Looking for</label>
        <select id="kind" name="kind">
          {enquiryTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="f full">
        <label htmlFor="msg">The brief</label>
        <textarea id="msg" name="msg" required />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="f full">
        <button className="btn solid" type="submit" style={{ justifySelf: "start" }} data-magnetic>
          Send the brief <span className="ar" aria-hidden="true">→</span>
        </button>
      </div>
      {sent && (
        <p className="sent" role="status">
          {sent}
        </p>
      )}
    </form>
  );
}
