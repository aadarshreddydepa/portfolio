"use client";

import { motion, useInView, useSpring } from "framer-motion";
import { type ReactNode, useEffect, useRef } from "react";
import { useOffscreenPause } from "./Motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/<>_";

/** Text that decodes from random glyphs, left to right, when it scrolls into view. */
export function Scramble({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const duration = 900;
    const start = performance.now();
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const done = Math.min((now - start) / duration, 1);
      // Redraw at ~25fps: fast enough to read as decoding, cheap to run.
      if (now - last > 40 || done === 1) {
        last = now;
        const settled = Math.floor(done * text.length);
        let out = text.slice(0, settled);
        for (let i = settled; i < text.length; i++) {
          out +=
            text[i] === " "
              ? " "
              : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        el.textContent = out;
      }
      if (done < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      el.textContent = text;
    };
  }, [inView, text]);

  return (
    <span ref={ref} aria-label={text}>
      {text}
    </span>
  );
}

/** Pulls its child a little towards the cursor, then springs it back. */
export function Magnetic({
  children,
  strength = 0.3,
}: {
  children: ReactNode;
  strength?: number;
}) {
  const x = useSpring(0, { stiffness: 180, damping: 14 });
  const y = useSpring(0, { stiffness: 180, damping: 14 });
  return (
    <motion.div
      style={{ x, y }}
      className="w-full sm:w-auto"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

const corner = "absolute h-5 w-5 border-white/25";

/** Heads-up display framing the hero: brackets, live readouts and a scan line. */
export function HeroHud() {
  const ref = useOffscreenPause<HTMLDivElement>();
  const clock = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    const update = () => {
      if (clock.current) clock.current.textContent = format.format(new Date());
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      ref={ref}
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, delay: 1.6 }}
      className="pointer-events-none absolute inset-0 font-mono text-[10px] uppercase tracking-[0.25em] text-white/35"
    >
      {/* A faint line of light sweeping down the scene */}
      <div className="scan-line absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/40 to-transparent" />

      <div className="hidden lg:block">
        <span className={`${corner} left-6 top-32 border-l border-t`} />
        <span className={`${corner} right-6 top-32 border-r border-t`} />
        <span className={`${corner} bottom-6 left-6 border-b border-l`} />
        <span className={`${corner} bottom-6 right-6 border-b border-r`} />

        <div className="absolute left-14 top-[8.2rem] flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          Available for work
        </div>
        <div className="absolute right-14 top-[8.2rem]">Portfolio / v3</div>
        <div className="absolute bottom-7 left-14">
          17.3850° N · 78.4867° E — Hyderabad
        </div>
        <div className="absolute bottom-7 right-14 tabular-nums">
          IST <span ref={clock}>--:--:--</span>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex">
        Scroll
        <span className="relative block h-8 w-px overflow-hidden bg-white/15">
          <span className="scroll-cue absolute inset-x-0 top-0 h-1/2 bg-white/70" />
        </span>
      </div>
    </motion.div>
  );
}
