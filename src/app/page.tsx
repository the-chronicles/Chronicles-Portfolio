import Header from "@/components/Header";
import CommandPalette from "@/components/CommandPalette";
import SmoothScroll from "@/components/SmoothScroll";
import Motion from "@/components/Motion";
import Cursor from "@/components/Cursor";
import ContactForm from "@/components/ContactForm";
import AthlumeCase from "@/components/plates/AthlumeCase";
import BakeryCase from "@/components/plates/BakeryCase";
import ReleaseCase from "@/components/plates/ReleaseCase";
import {
  approach,
  apps,
  experience,
  extras,
  facts,
  services,
  site,
  stack,
  websites,
  type Project,
} from "@/data/content";

function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul className="idx">
      {items.map((p) => (
        <li key={p.name}>
          <span className="nm">{p.name}</span>
          <p className="ds">{p.description}</p>
          <span className="pl mono">{p.sector}</span>
          <span className="lk">
            {p.links.map((l) => (
              <a key={l.href} className="chip" href={l.href} target="_blank" rel="noopener" data-cursor="Open ↗">
                {l.label} ↗
              </a>
            ))}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <div className="loader" aria-hidden="true">
        <div className="row mono">
          <span>Compiling</span>
          <span>rev. 2026</span>
        </div>
        <div className="row">
          <b id="loader-count">00%</b>
          <span className="mono">Web + mobile</span>
        </div>
        <div className="loader-bar" />
      </div>

      <Header />

      <main id="main">
        {/* ---------- hero ---------- */}
        <div className="hero" id="top">
          <div className="strip mono" data-hero-fade>
            <span>
              {site.name} · {site.role}
            </span>
            <span>{site.location}</span>
            <span>{site.availability}</span>
          </div>
          <h1>
            <span className="hero-title">{site.headline}</span>
            <span className="hero-sub">
              {site.subline}
              <span className="caret" aria-hidden="true" />
            </span>
          </h1>
          <div className="tags mono" data-hero-fade>
            <p className="h">human · reviewed by hand</p>
            <p className="m">
              build · passing · <span id="build-count">17</span> modules · <span id="build-ms">0</span> ms
            </p>
          </div>
          <div className="lede" data-hero-fade>
            <p>{site.lede}</p>
            <div className="ctas">
              <a className="btn solid" href="#contact" data-magnetic>
                Tell me what you&apos;re building <span className="ar" aria-hidden="true">→</span>
              </a>
              <a className="btn" href="#work" data-magnetic>
                See the work
              </a>
            </div>
          </div>
          <ul className="facts">
            {facts.map((f) => (
              <li key={f.label}>
                <b data-count={f.value} data-suffix={f.suffix}>
                  {f.value}
                  {f.suffix}
                </b>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- stack marquee ---------- */}
        <div className="marquee" aria-label="Tech stack">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || undefined}>
                {stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* ---------- approach ---------- */}
        <section id="approach" aria-labelledby="ap-h" className="ap">
          <div className="sh">
            <span>[01] Approach</span>
            <span>fig. 01 · design → deployed</span>
          </div>
          <h2 className="big" id="ap-h">
            <span className="ln">
              <span>Ship the product.</span>
              <span className="note mono" aria-hidden="true">tsc --strict</span>
            </span>
            <span className="ln">
              <span>Cut what slows</span>
              <span className="note mono" aria-hidden="true">eas build · ios + android</span>
            </span>
            <span className="ln">
              <span>the release.</span>
              <span className="note mono" aria-hidden="true">lighthouse · mobile first</span>
            </span>
          </h2>
          <p className="scrub">{approach}</p>
        </section>

        {/* ---------- selected work ---------- */}
        <section id="work" aria-labelledby="wk-h">
          <div className="sh">
            <h2 id="wk-h">[02] Selected work</h2>
            <span>Three builds, up close</span>
          </div>
          <p className="intro" data-lines>
            Three builds shown by how they work. Screens are redrawn for this page; figures inside them are illustrative.
          </p>
          <div className="work-pin">
            <div className="work-bar">
              <div className="count" aria-hidden="true">
                <span id="case-count">01</span>
                <span className="of">/03</span>
              </div>
              <span className="hint mono">Scroll to move through the builds →</span>
            </div>
            <div className="work-track">
              <AthlumeCase />
              <BakeryCase />
              <ReleaseCase />
            </div>
          </div>
        </section>

        {/* ---------- all projects ---------- */}
        <section id="projects" aria-labelledby="pj-h">
          <div className="sh">
            <h2 id="pj-h">[03] All projects</h2>
            <span>Live links · opens in a new tab</span>
          </div>
          <p className="grp">Mobile apps</p>
          <ProjectList items={apps} />
          <p className="grp">Websites &amp; web apps</p>
          <ProjectList items={websites} />
        </section>

        {/* ---------- experience ---------- */}
        <section id="experience" aria-labelledby="xp-h">
          <div className="sh">
            <h2 id="xp-h">[04] Experience</h2>
            <a href={site.linkedin} target="_blank" rel="noopener" className="mono">
              Full history on LinkedIn ↗
            </a>
          </div>
          <ul className="xp">
            {experience.map((x) => (
              <li key={x.company}>
                <span className="mono muted">{x.years}</span>
                <div>
                  <h3>
                    {x.role} <span>· {x.company}</span>
                  </h3>
                  <p>{x.summary}</p>
                </div>
                <span className="k">
                  {x.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
          <div className="side">
            {extras.map((e) => (
              <div key={e.label}>
                <span className="mono muted">{e.label}</span>
                <p>{e.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- services ---------- */}
        <section id="services" aria-labelledby="sv-h">
          <div className="sh">
            <h2 id="sv-h">[05] What I build</h2>
            <a href="#contact" className="mono">
              Ask for a quote →
            </a>
          </div>
          <ul className="svc">
            {services.map((s, i) => (
              <li key={s.title}>
                <a href="#contact" data-cursor="Let's talk">
                  <span className="n" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="t">{s.title}</span>
                  <span className="dw">
                    <p className="d">{s.text}</p>
                    <span className="k">
                      {s.stack.map((k) => (
                        <span key={k}>{k}</span>
                      ))}
                    </span>
                  </span>
                  <span className="ar" aria-hidden="true">
                    →
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* ---------- contact ---------- */}
        <section id="contact" aria-labelledby="ct-h">
          <div className="sh">
            <span>[06] Next</span>
            <span>Reply within one working day</span>
          </div>
          <h2 className="big" id="ct-h" data-lines>
            Tell me what you&apos;re building.
          </h2>
          <div className="ask">
            <div>
              <p className="lead">A role, a contract or a product that needs to ship. Send the stack, the deadline and the hard part.</p>
              <div className="direct">
                <a href={`mailto:${site.email}`}>{site.email}</a>
                <a href={site.github} target="_blank" rel="noopener">
                  {site.githubLabel} ↗
                </a>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer>
        <div className="ft">
          <p className="say" data-lines>
            Have something that needs to ship? <a href="#contact">Let&apos;s talk.</a>
          </p>
          <div>
            <p className="mono">Site</p>
            <ul>
              <li><a href="#work">Work</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#experience">Experience</a></li>
              <li><a href="#services">Services</a></li>
            </ul>
          </div>
          <div>
            <p className="mono">Elsewhere</p>
            <ul>
              <li><a href={site.github} target="_blank" rel="noopener">GitHub ↗</a></li>
              <li><a href={site.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a></li>
            </ul>
          </div>
          <div>
            <p className="mono">Contact</p>
            <ul>
              <li><a href="#contact">Send a brief</a></li>
              <li><a href={`mailto:${site.email}`}>Write an email</a></li>
            </ul>
          </div>
        </div>
        <p className="giant" aria-hidden="true">
          {site.brand}
          <i>.</i>
        </p>
        <dl className="spec">
          <div><dt>Cookies</dt><dd>0</dd></div>
          <div><dt>Trackers</dt><dd>0</dd></div>
          <div><dt>Ads</dt><dd>0</dd></div>
        </dl>
        <div className="legal mono">
          <span>
            © 2026 {site.name} · {site.brand}
          </span>
          <span>
            Press <kbd>G</kbd> for the grid · <kbd>⌘K</kbd> for everything else
          </span>
        </div>
      </footer>

      <CommandPalette />
      <Cursor />
      <SmoothScroll />
      <Motion />
    </>
  );
}
