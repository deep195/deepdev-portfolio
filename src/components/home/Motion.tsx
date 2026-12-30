"use client";

import { useEffect } from "react";

const clamp = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));
const all = (selector: string) => [...document.querySelectorAll<HTMLElement>(selector)];
const mark = (items: HTMLElement[], current: number) =>
  items.forEach((el, i) =>
    i === current ? el.setAttribute("aria-current", "true") : el.removeAttribute("aria-current"),
  );

/**
 * Two jobs, both driven by scrolling: show visitors where they are, and drift the cards.
 * The page is complete without it. With reduced motion only the first job runs.
 */
export default function Motion() {
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const links = all("header nav [data-section]");
    const sections = all("[data-section-body]");
    const work = sections.findIndex((el) => el.id === "work");
    const jobs = all(".job");
    const rail = all(".rail a");
    const count = document.querySelector<HTMLElement>(".rail b");
    const label = document.querySelector<HTMLElement>(".progress");
    const line = document.querySelector<SVGPathElement>(".path path");
    if (!count || !label || !line) return;

    const drifting = all("[data-drift]").map((el) => ({ el, by: Number(el.dataset.drift), at: 0 }));
    const cards = all("[data-sway]").map((el) => ({ el, by: Number(el.dataset.sway), x: 0, y: 0 }));
    const pictures = all(".picture").map((el) => ({ el, at: 1 }));

    type Box = { top: number; height: number };
    let boxes: Record<"sections" | "jobs" | "drifting" | "pictures", Box[]> & { line: Box };
    let pointerX = 0;
    let pointerY = 0;
    let frame = 0;

    // Measured without the motion applied, so the motion never feeds back into itself.
    const measure = (el: Element): Box => {
      const moved = el as HTMLElement;
      const transform = moved.style.transform;
      moved.style.transform = "none";
      const { top, height } = el.getBoundingClientRect();
      moved.style.transform = transform;
      return { top: top + scrollY, height };
    };

    const showPlace = () => {
      const eye = scrollY + innerHeight * 0.4;
      const pageEnd = document.documentElement.scrollHeight - innerHeight;
      let current = -1;
      let currentPart = 0;
      boxes.sections.forEach(({ top, height }, i) => {
        const start = top - innerHeight * 0.4;
        const length = i === sections.length - 1 ? Math.max(1, pageEnd - start) : height;
        const part = clamp((scrollY - start) / length, 0, 1);
        links[i].style.setProperty("--p", part.toFixed(3));
        if (eye >= top) {
          current = i;
          currentPart = part;
        }
      });
      mark(links, current);

      const passed = boxes.jobs.filter((b) => scrollY + innerHeight * 0.5 >= b.top).length;
      const job = Math.max(0, passed - 1);
      mark(rail, job);
      count.textContent = String(job + 1);

      const place = current === work ? `project ${job + 1} of ${jobs.length}` : `part ${current + 1} of ${links.length}`;
      label.textContent = current < 0 ? "Start" : `${links[current].textContent}, ${place}`;
      label.style.setProperty("--p", currentPart.toFixed(3));
    };

    // Everything eases towards where the scroll puts it, then the loop stops.
    const move = () => {
      let busy = false;
      const middle = scrollY + innerHeight / 2;
      const strength = innerWidth <= 820 ? 0.35 : 1;
      const ease = (from: number, to: number) => {
        const next = from + (to - from) * 0.11;
        if (Math.abs(to - next) > 0.05) busy = true;
        return next;
      };

      drifting.forEach((d, i) => {
        const { top, height } = boxes.drifting[i];
        const away = top + height / 2 - middle;
        if (Math.abs(away) > innerHeight * 1.4) return;
        d.at = ease(d.at, clamp(away / innerHeight, -1, 1) * d.by * strength);
        d.el.style.transform = `translate3d(0, ${d.at.toFixed(2)}px, 0)`;
      });

      pictures.forEach((p, i) => {
        const { top, height } = boxes.pictures[i];
        const away = Math.abs(top + height / 2 - middle) - innerHeight * 0.22;
        const target = 1 - clamp(away / innerHeight, 0, 1) * 0.16;
        const next = p.at + (target - p.at) * 0.14;
        if (Math.abs(next - p.at) > 0.0004) busy = true;
        p.at = next;
        p.el.style.transform = `scale(${next.toFixed(4)})`;
      });

      // On phones the first-screen cards sit in a list, so they stay still.
      if (scrollY < innerHeight && innerWidth > 820) {
        cards.forEach((c) => {
          c.x = ease(c.x, pointerX * c.by * 12);
          c.y = ease(c.y, pointerY * c.by * 9 - scrollY * 0.11 * Math.abs(c.by));
          c.el.style.transform = `translate3d(${c.x.toFixed(2)}px, ${c.y.toFixed(2)}px, 0)`;
        });
      }

      const drawn = clamp((scrollY + innerHeight * 0.85 - boxes.line.top) / (innerHeight * 0.6), 0, 1);
      line.style.strokeDasharray = `${drawn.toFixed(3)} 2`;

      frame = busy ? requestAnimationFrame(move) : 0;
    };

    const wake = () => {
      showPlace();
      if (!calm.matches && !frame) frame = requestAnimationFrame(move);
    };

    const still = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      [...drifting, ...cards, ...pictures].forEach(({ el }) => (el.style.transform = ""));
      line.style.strokeDasharray = "";
    };

    const remeasure = () => {
      if (innerWidth <= 820) cards.forEach((c) => (c.el.style.transform = ""));
      boxes = {
        sections: sections.map(measure),
        jobs: jobs.map(measure),
        drifting: drifting.map((d) => measure(d.el)),
        pictures: pictures.map((p) => measure(p.el)),
        line: measure(line.parentElement!),
      };
      wake();
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || scrollY > innerHeight) return;
      pointerX = (e.clientX / innerWidth) * 2 - 1;
      pointerY = (e.clientY / innerHeight) * 2 - 1;
      wake();
    };
    const onCalm = () => {
      if (calm.matches) still();
      wake();
    };

    remeasure();
    const resized = new ResizeObserver(remeasure);
    resized.observe(document.body);
    addEventListener("scroll", wake, { passive: true });
    addEventListener("pointermove", onPointer, { passive: true });
    calm.addEventListener("change", onCalm);
    return () => {
      still();
      resized.disconnect();
      removeEventListener("scroll", wake);
      removeEventListener("pointermove", onPointer);
      calm.removeEventListener("change", onCalm);
    };
  }, []);

  return null;
}
