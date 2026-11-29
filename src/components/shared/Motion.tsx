"use client";

import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import {
  Fragment,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
  useEffect,
  useRef,
} from "react";

/** Inertia-based smooth scrolling for the whole page. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Weak machines keep native scrolling: it runs off the main thread, so it
    // stays smooth even when JavaScript is busy.
    if (document.documentElement.classList.contains("lite")) return;
    const lenis = new Lenis({ lerp: 0.1 });
    let frame = requestAnimationFrame(function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);
  return null;
}

/**
 * Marks an element `data-offscreen` while it is outside the viewport, which
 * pauses every CSS loop inside it (see globals.css).
 */
export function useOffscreenPause<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        el.dataset.offscreen = String(!entry.isIntersecting);
      },
      { rootMargin: "150px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

/** Thin gradient bar pinned to the top that fills as the page scrolls. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left z-[90] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
    />
  );
}

/** Number that counts up from zero the first time it scrolls into view. */
export function CountUp({
  to,
  prefix = "",
  suffix = "",
  duration = 1.6,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    const format = (v: number) =>
      `${prefix}${Math.round(v).toLocaleString("en-US")}${suffix}`;
    if (reduce) {
      el.textContent = format(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v);
      },
    });
    return () => controls.stop();
  }, [inView, to, prefix, suffix, duration, reduce]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}0{suffix}
    </span>
  );
}

/** Card whose border and surface light up under the cursor. */
export function SpotlightCard({
  children,
  className = "",
  glow = "rgba(255,255,255,0.35)",
}: {
  children: ReactNode;
  className?: string;
  glow?: string;
}) {
  const x = useMotionValue(-999);
  const y = useMotionValue(-999);
  const border = useMotionTemplate`radial-gradient(420px circle at ${x}px ${y}px, ${glow}, transparent 70%)`;
  const surface = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgba(255,255,255,0.05), transparent 70%)`;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  return (
    <div
      onMouseMove={onMove}
      className={`group/spot relative rounded-[2rem] bg-white/10 p-px ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ background: border }}
        className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
      />
      <div className="relative h-full overflow-hidden rounded-[calc(2rem-1px)] bg-[#0a0a0a]">
        <motion.div
          aria-hidden
          style={{ background: surface }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        />
        <div className="relative">{children}</div>
      </div>
    </div>
  );
}

/**
 * Tilts its content in 3D towards the cursor and settles back on leave.
 * Mouse only: touch and pen input leave the content flat.
 */
export function Tilt({
  children,
  className = "",
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  /** Largest tilt in degrees. */
  max?: number;
}) {
  const rotateX = useSpring(0, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(0, { stiffness: 160, damping: 18 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - rect.left) / rect.width - 0.5) * 2 * max);
    rotateX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 2 * max);
  };
  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`[perspective:1200px] ${className}`}
    >
      <motion.div style={{ rotateX, rotateY }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}

/** Renders text, turning **marked** phrases into bright emphasis. */
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-medium text-white">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}
