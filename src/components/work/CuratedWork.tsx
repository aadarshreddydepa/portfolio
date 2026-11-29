"use client";

import { Scramble } from "@/components/shared/Futuristic";
import { type MouseEvent, useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, Github, Globe } from "lucide-react";
import { CountUp, useOffscreenPause } from "@/components/shared/Motion";

// --- Types ---
interface Metric {
  value: number;
  suffix: string;
  label: string;
}

interface Project {
  id: string;
  title: string;
  label: string;
  tagline: string;
  description: string;
  metrics?: Metric[];
  features: string[];
  techStack: string[];
  images: string[];
  live?: string;
  github: string;
  /** Tailwind gradient stops, matching text colour and raw glow colour. */
  color: string;
  accent: string;
  glow: string;
}

// --- Data ---
const projects: Project[] = [
  {
    id: "syndicator",
    title: "Syndicator",
    label: "Full Stack Scalable Application",
    tagline: "Built to stay fast when 500 people show up at once.",
    description:
      "Syndicator tracks syndicated investments end to end: who put money in, what came back and what is still pending. Under the hood it is a modular React and Django system, load-tested with 500+ simulated concurrent users and tuned at the database layer.",
    metrics: [
      { value: 500, suffix: "+", label: "concurrent users" },
      { value: 15, suffix: "+", label: "REST endpoints" },
      { value: 28, suffix: "%", label: "faster queries" },
    ],
    features: [
      "20+ reusable React components, 35% less UI code",
      "Indexing & ORM refinement cut query time by 28%",
      "Token-based auth behind strict CORS rules",
      "15+ REST endpoints for secure data exchange",
    ],
    techStack: ["React.js", "TypeScript", "Django", "PostgreSQL", "REST APIs"],
    images: ["/Images/Covers/syndicator.jpg"],
    live: "https://syndicator.houseofdarmoji.com/",
    github: "https://github.com/aadarshreddydepa/Syndicator_FE",
    color: "from-blue-500 to-cyan-500",
    accent: "text-cyan-400",
    glow: "rgba(34,211,238,0.35)",
  },
  {
    id: "cold-mail",
    title: "Cold Mail Generator",
    label: "AI-Powered Web Application",
    tagline: "Your resume in, a tailored cold email out.",
    description:
      "Paste a job post, upload a resume, and a Retrieval-Augmented Generation pipeline pulls the most relevant experience while an LLM writes the email around it. Built API-first on FastAPI and sized for 1,000+ generations a day.",
    metrics: [
      { value: 85, suffix: "%+", label: "contextual accuracy" },
      { value: 1000, suffix: "+", label: "daily requests" },
      { value: 60, suffix: "%", label: "less malformed traffic" },
    ],
    features: [
      "RAG over vector embeddings for 85%+ accuracy",
      "20% higher click-through on generated emails",
      "Pydantic validation blocks 60% of malformed traffic",
      "1,000+ daily requests with zero degradation",
    ],
    techStack: ["FastAPI", "Python", "LLM", "RAG", "Vector DB", "React.js"],
    images: ["/Images/Covers/coldmail.jpg"],
    github: "https://github.com/aadarshreddydepa/Cold-Mail-Generator",
    color: "from-purple-500 to-indigo-500",
    accent: "text-purple-400",
    glow: "rgba(168,85,247,0.35)",
  },
  {
    id: "saloon-app",
    title: "Saloon App",
    label: "Role-Based Service Platform",
    tagline: "One app, three very different users.",
    description:
      "Customers book, barbers manage their chairs and owners run the shop, each from their own role-aware view. A Django REST backend enforces who can do what, wrapped in a glossy black-and-silver React Native UI.",
    metrics: [
      { value: 3, suffix: "", label: "user roles (RBAC)" },
      { value: 12, suffix: "+", label: "REST endpoints" },
      { value: 25, suffix: "%", label: "faster execution" },
    ],
    features: [
      "JWT auth with role-based access for 3 user types",
      "12+ endpoints for booking & scheduling",
      "Workflow execution time cut by 25%",
      "Structured exception handling & validation",
    ],
    techStack: ["React Native", "Django REST", "PostgreSQL", "JWT"],
    images: ["/Images/Covers/saloon.jpg"],
    github: "https://github.com/aadarshreddydepa/Saloon-App",
    color: "from-orange-500 to-red-500",
    accent: "text-orange-400",
    glow: "rgba(249,115,22,0.35)",
  },
  {
    id: "video-summarization",
    title: "Dynamic Video Summarization",
    label: "AI / ML Research",
    tagline: "Hours of footage, minutes of highlights.",
    description:
      "A research project that teaches a Transformer to watch video the way an editor does: scoring every frame for importance with attention, then stitching the best moments into a concise summary.",
    features: [
      "Transformer-based highlight detection",
      "Frame-level deep feature extraction",
      "Attention mechanisms that keep context",
      "Streamlined visualization interface",
    ],
    techStack: ["Python", "PyTorch", "Transformers", "OpenCV", "Scikit-learn"],
    images: ["/Images/Covers/video.jpg"],
    github: "https://github.com/aadarshreddydepa/Dynamic-Video-Summarization",
    color: "from-pink-500 to-rose-500",
    accent: "text-pink-400",
    glow: "rgba(236,72,153,0.35)",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;
const pad = (n: number) => String(n).padStart(2, "0");

const SparkleIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
  </svg>
);

// --- Project copy: title, metrics, features, stack and links ---
const rise = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease },
  },
};
const pop = {
  hidden: { opacity: 0, scale: 0.7, y: 14 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 320, damping: 20 },
  },
};
const slide = {
  hidden: { opacity: 0, x: -18 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease } },
};
const group = (stagger: number) => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger } },
});

const ProjectDetails = ({ project }: { project: Project }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, margin: "-60px" }}
    exit={{
      opacity: 0,
      y: -24,
      transition: { duration: 0.25 },
    }}
    variants={group(0.09)}
  >
    {/* Label with a line that draws itself */}
    <motion.div variants={rise} className="mb-4 flex items-center gap-3">
      <motion.span
        variants={{
          hidden: { scaleX: 0 },
          show: { scaleX: 1, transition: { duration: 0.8, ease } },
        }}
        className={`h-[2px] w-10 origin-left bg-gradient-to-r ${project.color}`}
      />
      <span
        className={`text-xs font-bold uppercase tracking-[0.2em] ${project.accent}`}
      >
        {project.label}
      </span>
    </motion.div>

    {/* Title: each word rises out of a mask */}
    <motion.h3
      variants={group(0.08)}
      className="mb-3 font-serif text-3xl font-bold leading-[1.1] text-white md:text-5xl"
    >
      {project.title.split(" ").map((word, i) => (
        <span
          key={i}
          className="-mb-[0.15em] mr-[0.25em] inline-block overflow-hidden pb-[0.15em] align-bottom"
        >
          <motion.span
            variants={{
              hidden: { y: "115%", rotate: 6 },
              show: {
                y: 0,
                rotate: 0,
                transition: { duration: 0.8, ease },
              },
            }}
            className="inline-block origin-bottom-left"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </motion.h3>

    <motion.p
      variants={rise}
      className={`animate-gradient-text mb-5 bg-gradient-to-r ${project.color} bg-clip-text font-serif text-xl italic text-transparent md:text-2xl`}
    >
      {project.tagline}
    </motion.p>

    <motion.p
      variants={rise}
      className="mb-7 text-base font-light leading-relaxed text-white/60"
    >
      {project.description}
    </motion.p>

    {project.metrics && (
      <motion.div variants={group(0.1)} className="mb-7 grid grid-cols-3 gap-3">
        {project.metrics.map((m) => (
          <motion.div
            key={m.label}
            variants={pop}
            whileHover={{ y: -5, scale: 1.04 }}
            className="relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] px-2.5 py-3 sm:px-4"
          >
            <div
              aria-hidden
              className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${project.color} opacity-70`}
            />
            <div
              className={`bg-gradient-to-r ${project.color} bg-clip-text font-serif text-2xl text-transparent sm:text-3xl`}
            >
              <CountUp to={m.value} suffix={m.suffix} duration={1.4} />
            </div>
            <div className="mt-1 break-words text-[10px] font-bold uppercase leading-tight tracking-wide text-white/40 sm:text-[11px] sm:tracking-widest">
              {m.label}
            </div>
          </motion.div>
        ))}
      </motion.div>
    )}

    <motion.ul
      variants={group(0.07)}
      className="mb-7 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2 lg:[@media(max-height:820px)]:hidden"
    >
      {project.features.map((feature) => (
        <motion.li
          key={feature}
          variants={slide}
          className="flex items-start gap-2.5"
        >
          <motion.span
            variants={{
              hidden: { scale: 0, rotate: -180 },
              show: {
                scale: 1,
                rotate: 0,
                transition: { type: "spring", stiffness: 260, damping: 14 },
              },
            }}
            className="mt-1 shrink-0"
          >
            <SparkleIcon className={`h-3.5 w-3.5 ${project.accent}`} />
          </motion.span>
          <span className="text-sm leading-snug text-white/75">{feature}</span>
        </motion.li>
      ))}
    </motion.ul>

    <motion.div variants={group(0.05)} className="mb-8 flex flex-wrap gap-2">
      {project.techStack.map((tech) => (
        <motion.span
          key={tech}
          variants={pop}
          whileHover={{ y: -3 }}
          className="cursor-default rounded-lg border border-white/10 bg-[#1A1A1A] px-3 py-1.5 text-sm font-medium text-gray-300 transition-colors hover:border-white/25 hover:text-white"
        >
          {tech}
        </motion.span>
      ))}
    </motion.div>

    <motion.div variants={rise} className="flex flex-wrap gap-3">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          className="group/btn relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-5 py-2.5 text-sm font-bold text-black transition-transform hover:scale-105 active:scale-95"
        >
          <span
            aria-hidden
            className={`absolute inset-0 -translate-x-full bg-gradient-to-r ${project.color} opacity-30 transition-transform duration-500 group-hover/btn:translate-x-0`}
          />
          <Globe size={16} className="relative" />
          <span className="relative">Live Demo</span>
          <ArrowUpRight
            size={16}
            className="relative transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
          />
        </a>
      )}
      <a
        href={project.github}
        target="_blank"
        rel="noreferrer"
        className="group/btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-bold text-white transition-all hover:scale-105 hover:bg-white/10 active:scale-95"
      >
        <Github size={16} />
        Source Code
        <ArrowUpRight
          size={16}
          className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5"
        />
      </a>
    </motion.div>
  </motion.div>
);

// --- Project visual: scroll-reactive, cursor-tilting screenshot frame ---
const ProjectVisual = ({
  project,
  index,
  setActiveProject,
}: {
  project: Project;
  index: number;
  setActiveProject: (id: string) => void;
}) => {
  const ref = useOffscreenPause<HTMLDivElement>();
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" });

  useEffect(() => {
    if (isInView) setActiveProject(project.id);
  }, [isInView, project.id, setActiveProject]);

  // Scroll: the card swings through 3D space — tipped back as it arrives,
  // flat when centred, tipped forward as it leaves.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.86, 1, 0.86]);
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0.3, 1, 1, 0.3],
  );
  const scrollTilt = useTransform(scrollYProgress, [0, 0.5, 1], [22, 0, -22]);
  const numberY = useTransform(scrollYProgress, [0, 1], [80, -80]);

  // Cursor: tilt + glare, added on top of the scroll tilt
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 200, damping: 20 };
  const cursorTilt = useSpring(useTransform(py, [0, 1], [8, -8]), spring);
  const rotateX = useTransform(
    [scrollTilt, cursorTilt],
    ([a, b]: number[]) => a + b,
  );
  const rotateY = useSpring(useTransform(px, [0, 1], [-10, 10]), spring);
  const glareX = useTransform(px, (v) => v * 100);
  const glareY = useTransform(py, (v) => v * 100);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,0.14), transparent 55%)`;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
  };
  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
  };

  const metric = project.metrics?.[0];

  return (
    <div
      ref={ref}
      id={`project-${project.id}`}
      className="relative flex min-h-[50vh] items-center justify-center p-2 pt-16 sm:p-6 md:min-h-screen md:p-12"
    >
      {/* Oversized index number */}
      <motion.span
        aria-hidden
        style={{ y: numberY }}
        className="stroke-text pointer-events-none absolute left-0 top-[8%] select-none font-serif text-[7rem] font-bold leading-none md:top-[12%] md:text-[11rem]"
      >
        {pad(index + 1)}
      </motion.span>

      <motion.div
        style={{ scale, opacity }}
        className="w-full max-w-3xl [perspective:1400px]"
      >
        <div
          className="float-y [transform-style:preserve-3d]"
          style={{ ["--float-duration" as string]: `${6 + index}s` }}
        >
          {/* Everything inside shares one 3D space, so layers at different
              depths shift against each other as the card tilts. */}
          <motion.div
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className="group relative aspect-[4/3.2] will-change-transform"
          >
            {/* Depth 0: the cover */}
            <a
              href={project.live ?? project.github}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title}`}
              style={{
                boxShadow: `0 40px 120px -40px ${project.glow.replace("0.35", "0.6")}`,
              }}
              className="absolute inset-0 block overflow-hidden rounded-[2rem] bg-white/10 p-[1.5px]"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-15 transition-opacity duration-500 group-hover:opacity-30`}
              />
              {/* Light orbiting the border */}
              <div
                aria-hidden
                className="orbit absolute -inset-1/2"
                style={{
                  background: `conic-gradient(from 0deg, transparent 0deg 285deg, ${project.glow.replace("0.35", "0.95")} 335deg, transparent 360deg)`,
                }}
              />

              <div className="relative h-full w-full overflow-hidden rounded-[calc(2rem-1.5px)] bg-black">
                <motion.div
                  initial={{ scale: 1.3 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease }}
                  className="absolute inset-0"
                >
                  <Image
                    src={project.images[0]}
                    alt={`${project.title} preview`}
                    fill
                    sizes="(min-width: 1024px) 45vw, 95vw"
                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                </motion.div>

                {/* Cursor glare */}
                <motion.div
                  aria-hidden
                  style={{ background: glare }}
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
            </a>

            {/* Depth 1: stack chip floating above the top-left corner */}
            <div
              aria-hidden
              style={{ transform: "translateZ(60px)" }}
              className="pointer-events-none absolute -left-4 top-8 hidden items-center gap-2 rounded-full border border-white/15 bg-[#0d0d10] px-4 py-2 text-sm font-medium text-white/80 shadow-2xl sm:flex"
            >
              <span
                className={`h-2 w-2 rounded-full bg-gradient-to-r ${project.color}`}
              />
              {project.techStack.slice(0, 2).join(" · ")}
            </div>

            {/* Depth 2: headline metric floating above the bottom-right corner */}
            {metric && (
              <div
                aria-hidden
                style={{ transform: "translateZ(100px)" }}
                className="pointer-events-none absolute -right-5 bottom-10 hidden rounded-2xl border border-white/15 bg-[#0d0d10] px-5 py-3 shadow-2xl sm:block"
              >
                <div
                  className={`bg-gradient-to-r ${project.color} bg-clip-text font-serif text-3xl text-transparent`}
                >
                  {metric.value.toLocaleString("en-US")}
                  {metric.suffix}
                </div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-white/50">
                  {metric.label}
                </div>
              </div>
            )}

            {/* Depth 3: open hint */}
            <div
              aria-hidden
              style={{ transform: "translateZ(80px)" }}
              className="pointer-events-none absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            >
              <ArrowUpRight size={20} />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default function CuratedWork() {
  const [activeProjectId, setActiveProjectId] = useState(projects[0].id);
  const activeIndex = Math.max(
    0,
    projects.findIndex((p) => p.id === activeProjectId),
  );
  const activeProject = projects[activeIndex];

  const jumpTo = (id: string) =>
    document
      .getElementById(`project-${id}`)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <section className="relative bg-black">
      <div className="mx-auto max-w-[1400px] px-6">
        {/* Header */}
        <div className="relative mb-10 flex flex-col items-center justify-center overflow-hidden px-10 py-12 text-center">
          <div className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center opacity-40">
            <div className="relative h-40 w-full max-w-4xl md:h-64">
              <Image
                src="/Images/project_text_bg.webp"
                alt=""
                fill
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-contain"
                priority
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <span className="mb-4 block text-xs font-bold uppercase tracking-[0.2em] text-white/40">
              <Scramble text="Featured Case Studies" />
            </span>
            <h2 className="font-serif text-4xl text-white md:text-6xl">
              Curated{" "}
              <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text pr-4 italic text-transparent">
                work
              </span>
            </h2>
          </motion.div>
        </div>

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Left column: scrolling visuals */}
          <div className="flex flex-col">
            {projects.map((project, i) => (
              <div key={project.id} className="flex flex-col">
                <ProjectVisual
                  project={project}
                  index={i}
                  setActiveProject={setActiveProjectId}
                />
                <div className="px-2 pb-24 pt-8 lg:hidden">
                  <ProjectDetails project={project} />
                </div>
              </div>
            ))}
          </div>

          {/* Right column: sticky details */}
          <div className="sticky top-0 hidden h-screen items-center lg:flex">
            {/* Aura that takes the active project's colour */}
            <AnimatePresence>
              <motion.div
                key={activeProject.id}
                aria-hidden
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.2 }}
                transition={{ duration: 1 }}
                className="pointer-events-none absolute right-[-20%] top-[10%] h-[720px] w-[720px]"
                style={{
                  background: `radial-gradient(closest-side, ${activeProject.glow}, transparent)`,
                }}
              />
            </AnimatePresence>
            <div className="relative w-full max-w-xl pl-12 pt-16">
              {/* Counter + clickable progress */}
              <div className="mb-8 flex items-center gap-5">
                <div className="flex items-center gap-1 font-serif">
                  <span className="relative inline-block h-8 w-9 overflow-hidden text-2xl leading-8 text-white">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={activeIndex}
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "-100%" }}
                        transition={{ duration: 0.4, ease }}
                        className="absolute inset-0"
                      >
                        {pad(activeIndex + 1)}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                  <span className="text-sm text-white/30">
                    / {pad(projects.length)}
                  </span>
                </div>
                <div className="flex flex-1 gap-2">
                  {projects.map((p, i) => (
                    <button
                      key={p.id}
                      onClick={() => jumpTo(p.id)}
                      aria-label={`Go to ${p.title}`}
                      className="group/seg relative h-6 flex-1 cursor-pointer"
                    >
                      <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-white/10 transition-colors group-hover/seg:bg-white/25">
                        <motion.span
                          initial={false}
                          animate={{ scaleX: i <= activeIndex ? 1 : 0 }}
                          transition={{ duration: 0.5, ease }}
                          className={`block h-full w-full origin-left bg-gradient-to-r ${p.color}`}
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <ProjectDetails
                  key={activeProject.id}
                  project={activeProject}
                />
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
