"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import { RELEASE_EVENT } from "@/lib/ui";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

const $$ = <T extends Element = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * The motion layer. The page is server-rendered and readable without this;
 * this component adds every animation on top once the browser takes over.
 */
export default function Motion() {
  useGSAP(() => {
    const root = document.documentElement;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- always on: scroll progress + header hide/show ---------- */
    const prog = document.querySelector<HTMLElement>(".prog");
    const pct = document.getElementById("scroll-pct");
    const header = document.getElementById("site-header");
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        prog?.style.setProperty("--p", self.progress.toFixed(4));
        if (pct) pct.textContent = `${pad(Math.round(self.progress * 100))}%`;
        if (header) header.classList.toggle("hidden", self.direction === 1 && self.scroll() > 400);
      },
    });

    /* ---------- intro: loader → title → typed subline ---------- */
    const loader = document.querySelector<HTMLElement>(".loader");
    const buildCount = document.getElementById("build-count");
    const buildMs = document.getElementById("build-ms");

    if (reduce) {
      if (loader) loader.style.display = "none";
      root.classList.add("lit");
    } else {
      const title = SplitText.create(".hero-title", { type: "chars", charsClass: "char" });
      const sub = SplitText.create(".hero-sub", { type: "words" });
      const loaderCount = document.getElementById("loader-count");
      const count = { v: 0 };
      const typed = { n: 0 };
      let t0 = 0;

      gsap.set(title.chars, { yPercent: 115, rotateX: -75, opacity: 0 });
      gsap.set(sub.words, { opacity: 0 });
      gsap.set("[data-hero-fade]", { y: 28, opacity: 0 });

      gsap
        .timeline()
        .to(count, {
          v: 100,
          duration: 1.5,
          ease: "power2.inOut",
          onUpdate: () => {
            if (loaderCount) loaderCount.textContent = `${pad(Math.round(count.v))}%`;
          },
        })
        .to(".loader-bar", { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0)
        .to(loader, { yPercent: -100, duration: 1, ease: "expo.inOut" })
        .set(loader, { display: "none" })
        .to(title.chars, { yPercent: 0, rotateX: 0, opacity: 1, duration: 1.2, stagger: 0.035, ease: "expo.out" }, "-=0.45")
        .add(() => root.classList.add("lit"), "-=0.7")
        .to(
          typed,
          {
            n: sub.words.length,
            duration: sub.words.length * 0.085,
            ease: "none",
            onStart: () => {
              t0 = performance.now();
            },
            onUpdate: () => {
              const k = Math.floor(typed.n);
              sub.words.forEach((w, i) => ((w as HTMLElement).style.opacity = i < k ? "1" : "0"));
              if (buildCount) buildCount.textContent = String(k);
              if (buildMs) buildMs.textContent = String(Math.round(performance.now() - t0));
            },
            onComplete: () => {
              gsap.set(sub.words, { opacity: 1 });
              if (buildCount) buildCount.textContent = String(sub.words.length);
            },
          },
          "-=0.6",
        )
        .to("[data-hero-fade]", { y: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: "power3.out" }, "-=0.9");
    }

    const mm = gsap.matchMedia();

    /* ---------- reduced motion: show final states ---------- */
    mm.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set(".steps li", { "--f": 1 });
    });

    /* ---------- shared scroll motion ---------- */
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero drifts back as you leave it.
      gsap.to(".hero-title", {
        yPercent: -25,
        scale: 0.94,
        opacity: 0.2,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true },
      });

      // Count-up facts.
      $$("[data-count]").forEach((el) => {
        const target = Number(el.dataset.count);
        const suffix = el.dataset.suffix ?? "";
        const o = { v: 0 };
        gsap.to(o, {
          v: target,
          duration: 1.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            el.textContent = `${Math.round(o.v)}${suffix}`;
          },
        });
      });

      // Masked line reveals on headings.
      $$("[data-lines]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.1,
              stagger: 0.09,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
      });

      // Approach headline: rows rise, dashed rules draw.
      gsap.from(".ap .ln", {
        yPercent: 60,
        opacity: 0,
        duration: 1.1,
        stagger: 0.12,
        ease: "expo.out",
        scrollTrigger: { trigger: ".ap .big", start: "top 80%", once: true },
      });
      gsap.from(".ap .note", {
        opacity: 0,
        x: 20,
        duration: 0.8,
        stagger: 0.12,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: { trigger: ".ap .big", start: "top 80%", once: true },
      });

      // Paragraph that lights up word by word as you scroll.
      $$(".scrub").forEach((el) => {
        const split = SplitText.create(el, { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.12 },
          {
            opacity: 1,
            stagger: 0.1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 55%", scrub: true },
          },
        );
      });

      // Velocity marquee: speeds up and leans with scroll speed.
      const track = document.querySelector(".marquee-track");
      if (track) {
        const loop = gsap.to(track, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
        const skew = gsap.quickSetter(".marquee ul", "skewX", "deg");
        let lean = 0;
        let dir = 1;
        ScrollTrigger.create({
          trigger: ".marquee",
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const v = self.getVelocity();
            dir = self.direction;
            const target = gsap.utils.clamp(-12, 12, v / -220);
            if (Math.abs(target) > Math.abs(lean)) lean = target;
            loop.timeScale(dir * (1 + Math.min(Math.abs(v) / 220, 7)));
          },
        });
        const settle = () => {
          lean *= 0.9;
          skew(lean);
          const ts = loop.timeScale();
          loop.timeScale(dir + (ts - dir) * 0.93);
        };
        gsap.ticker.add(settle);
        return () => gsap.ticker.remove(settle);
      }
    });

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Project rows, experience, services: staggered entrances in batches.
      gsap.set(".idx li, .svc li, .side > div", { opacity: 0, y: 40 });
      ScrollTrigger.batch(".idx li, .svc li, .side > div", {
        start: "top 92%",
        once: true,
        onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.9, stagger: 0.07, ease: "power3.out" }),
      });

      gsap.set(".xp li", { "--draw": 0 });
      gsap.set(".xp li > *", { opacity: 0, y: 24 });
      ScrollTrigger.batch(".xp li", {
        start: "top 90%",
        once: true,
        onEnter: (els) => {
          gsap.to(els, { "--draw": 1, duration: 1.4, stagger: 0.12, ease: "expo.inOut" });
          els.forEach((el, i) =>
            gsap.to((el as HTMLElement).children, { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, delay: 0.15 + i * 0.12, ease: "power3.out" }),
          );
        },
      });

      // Footer wordmark rises letter by letter as the page ends.
      const giant = SplitText.create(".giant", { type: "chars", charsClass: "char" });
      gsap.from(giant.chars, {
        yPercent: 105,
        stagger: 0.04,
        ease: "power2.out",
        scrollTrigger: { trigger: ".giant", start: "top 95%", end: "bottom 75%", scrub: 1 },
      });
    });

    /* ---------- work: pinned horizontal track on desktop ---------- */
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const pin = document.querySelector<HTMLElement>(".work-pin");
      const track = document.querySelector<HTMLElement>(".work-track");
      const counter = document.getElementById("case-count");
      const cases = $$(".case");
      if (!pin || !track || !cases.length) return;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: pin,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${cases.length * 1.5 * innerHeight}`,
          invalidateOnRefresh: true,
          onUpdate: () => {
            const t = tl.time();
            let idx = 0;
            cases.forEach((_, i) => {
              if (t >= tl.labels[`c${i}`] - 0.01) idx = i;
            });
            if (counter) counter.textContent = pad(idx + 1);
          },
        },
      });

      cases.forEach((c, i) => {
        tl.addLabel(`c${i}`);
        if (i === cases.length - 1) tl.call(() => window.dispatchEvent(new Event(RELEASE_EVENT)));
        tl.fromTo(c.querySelectorAll(".steps li"), { "--f": 0 }, { "--f": 1, duration: 0.3, stagger: 0.3 });
        const next = cases[i + 1];
        if (next) {
          tl.to(track, { x: () => -(next.offsetLeft - cases[0].offsetLeft), duration: 1.2, ease: "power2.inOut" }, "+=0.15")
            .to(c, { opacity: 0.2, scale: 0.96, duration: 1.2, ease: "power2.inOut" }, "<")
            .fromTo(next.querySelector(".plate"), { xPercent: 30, rotate: 3 }, { xPercent: 0, rotate: 0, duration: 1.2, ease: "power3.out" }, "<")
            .fromTo(next.querySelector(".case-text"), { xPercent: 25, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 1.2, ease: "power3.out" }, "<");
        }
      });
      tl.to({}, { duration: 0.4 });
    });

    /* ---------- work: vertical stack on smaller screens ---------- */
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      const counter = document.getElementById("case-count");
      $$(".case").forEach((c, i) => {
        gsap.fromTo(
          c.querySelectorAll(".steps li"),
          { "--f": 0 },
          { "--f": 1, stagger: 0.33, ease: "none", scrollTrigger: { trigger: c, start: "top 75%", end: "bottom 65%", scrub: true } },
        );
        ScrollTrigger.create({
          trigger: c,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => {
            if (self.isActive && counter) counter.textContent = pad(i + 1);
          },
        });
        gsap.from(c.querySelector(".plate"), {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: c, start: "top 85%", once: true },
        });
      });
    });

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  return null;
}
