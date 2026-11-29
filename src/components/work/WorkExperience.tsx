"use client";

import { Scramble } from "@/components/shared/Futuristic";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import {
  BarChart3,
  Bug,
  CalendarDays,
  Cloud,
  Gauge,
  GitBranch,
  Handshake,
  Layers,
  type LucideIcon,
  MapPin,
  Network,
  Rocket,
  Smartphone,
  Terminal,
  Workflow,
} from "lucide-react";
import { CountUp, Rich, SpotlightCard, Tilt } from "@/components/shared/Motion";

interface Metric {
  value: number;
  suffix: string;
  label: string;
  /** Shown instead of the counter when the metric is not a single number. */
  display?: string;
}

interface Highlight {
  icon: LucideIcon;
  title: string;
  text: string;
}

interface Experience {
  company: string;
  fullName: string;
  role: string;
  tag?: string;
  period: string;
  current?: boolean;
  location: string;
  logo?: string;
  summary: string;
  /** Tailwind gradient stops + matching raw colour for glows. */
  gradient: string;
  text: string;
  glow: string;
  metrics: Metric[];
  highlights: Highlight[];
  clients?: string[];
  tech: string[];
}

const experiences: Experience[] = [
  {
    company: "WINIT",
    fullName: "WINIT Private Limited",
    role: "Full Stack Developer",
    tag: "Software Trainee",
    period: "Jun 2026 — Present",
    current: true,
    location: "Hyderabad, Telangana · On-site",
    logo: "/Logo/winit.png",
    summary:
      "Shipping features for an enterprise Sales Force Automation and retail execution platform used by FMCG and retail brands across the Middle East.",
    gradient: "from-emerald-400 to-cyan-400",
    text: "text-emerald-400",
    glow: "rgba(52,211,153,0.55)",
    metrics: [
      { value: 80, suffix: "%", label: "faster APIs & queries" },
      { value: 2, suffix: "s", display: "10s → 2s", label: "response time" },
      { value: 4, suffix: "", label: "BI dashboards shipped" },
    ],
    highlights: [
      {
        icon: Layers,
        title: "Enterprise SFA platform",
        text: "Developed new features for a Sales Force Automation and retail execution platform with **C#, React.js, React Native, TypeScript and PostgreSQL** in a **micro-services architecture**.",
      },
      {
        icon: Gauge,
        title: "Performance tuning",
        text: "Cut slow queries and API responses from **10 seconds to 2 seconds** by removing redundant API calls, using bulk data retrieval and writing index-friendly SQL.",
      },
      {
        icon: BarChart3,
        title: "Reports & dashboards",
        text: "Built **Perfect Store, Share of Shelf, Merchandising Performance and KPI Overview** reports that reveal performance gaps and help clients grow revenue and net profit.",
      },
      {
        icon: Smartphone,
        title: "Offline-first mobile",
        text: "Developed offline-first **React Native** features with **SQLite** data sync for field sales and merchandising teams.",
      },
      {
        icon: Handshake,
        title: "Client delivery",
        text: "Delivered client-specific features and enhancements for FMCG and retail clients on tight rollout schedules.",
      },
      {
        icon: Workflow,
        title: "Messaging & caching",
        text: "Worked with **RabbitMQ** message queues and **Redis** caching across backend services to improve system efficiency.",
      },
      {
        icon: Terminal,
        title: "Rollout automation",
        text: "Automated database migrations, data backfills and resync jobs with **Python** scripts for client rollouts.",
      },
    ],
    clients: ["Arla Foods", "Choithrams", "Al Islami", "Zad Holding"],
    tech: [
      "C#",
      "React.js",
      "React Native",
      "TypeScript",
      "PostgreSQL",
      "RabbitMQ",
      "Redis",
      "SQLite",
      "Python",
    ],
  },
  {
    company: "Mphasis",
    fullName: "Mphasis",
    role: "Associate Software Engineer Trainee",
    period: "Jan 2026 — Apr 2026",
    location: "Chennai, India",
    logo: "/Logo/image.png",
    summary:
      "Engineered and maintained enterprise web applications across the full Agile SDLC, from API design to cloud deployment.",
    gradient: "from-blue-400 to-violet-400",
    text: "text-blue-400",
    glow: "rgba(96,165,250,0.55)",
    metrics: [
      { value: 20, suffix: "+", label: "RESTful APIs designed" },
      { value: 40, suffix: "%", label: "faster deployments" },
      { value: 30, suffix: "%", label: "fewer recurring defects" },
    ],
    highlights: [
      {
        icon: Layers,
        title: "Enterprise applications",
        text: "Engineered and maintained enterprise web apps using **.NET Framework, C#, Angular and SQL Server** following Agile SDLC practices.",
      },
      {
        icon: Network,
        title: "API design",
        text: "Designed and implemented **20+ RESTful APIs**, enabling secure communication between frontend and backend services.",
      },
      {
        icon: Gauge,
        title: "Faster APIs",
        text: "Improved API performance by **25%** through database indexing, query enhancement and efficient data retrieval strategies.",
      },
      {
        icon: Bug,
        title: "Production stability",
        text: "Resolved production issues and reduced recurring defects by **30%** through debugging, log analysis and system monitoring.",
      },
      {
        icon: Cloud,
        title: "Cloud deployment",
        text: "Deployed applications on **AWS EC2** and integrated **S3** storage, improving availability and scalability.",
      },
      {
        icon: Rocket,
        title: "CI/CD automation",
        text: "Automated deployment pipelines with **Jenkins CI/CD**, reducing deployment time by **40%**.",
      },
      {
        icon: GitBranch,
        title: "Code quality",
        text: "Implemented Git branching strategies and peer code reviews, reducing defects by **27%**.",
      },
    ],
    tech: [".NET", "C#", "Angular", "SQL Server", "AWS EC2", "S3", "Jenkins"],
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

function ExperienceCard({ exp }: { exp: Experience }) {
  // The card tips up out of the page as it scrolls into view.
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 100%", "start 50%"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [0.15, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [70, 0]);

  return (
    <div ref={ref} className="relative md:pl-20">
      {/* Timeline node */}
      <div className="absolute left-[19px] top-10 hidden -translate-x-1/2 md:block">
        <span
          className={`relative flex h-4 w-4 rounded-full bg-gradient-to-br ${exp.gradient}`}
          style={{ boxShadow: `0 0 24px ${exp.glow}` }}
        >
          {exp.current && (
            <span
              className={`absolute inset-0 animate-ping rounded-full bg-gradient-to-br ${exp.gradient} opacity-60`}
            />
          )}
        </span>
      </div>

      <motion.div
        style={{
          rotateX,
          scale,
          opacity,
          y,
          transformPerspective: 1400,
          transformOrigin: "50% 0%",
        }}
        className="will-change-transform"
      >
        <Tilt max={2.5}>
          <SpotlightCard glow={exp.glow}>
            {/* Ambient colour wash */}
            <div
              aria-hidden
              className="pointer-events-none absolute -right-48 -top-48 h-[30rem] w-[30rem]"
              style={{
                background: `radial-gradient(closest-side, ${exp.glow.replace("0.55", "0.16")}, transparent)`,
              }}
            />

            <div className="relative p-6 sm:p-10">
              {/* Header */}
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-center gap-5">
                  <motion.div
                    whileHover={{ rotate: -6, scale: 1.06 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/5"
                  >
                    {exp.logo ? (
                      <Image
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        fill
                        sizes="64px"
                        className="object-contain p-2"
                      />
                    ) : (
                      <span
                        className={`bg-gradient-to-br ${exp.gradient} bg-clip-text font-serif text-3xl font-bold text-transparent`}
                      >
                        {exp.company[0]}
                      </span>
                    )}
                  </motion.div>
                  <div>
                    <h3 className="font-serif text-3xl text-white sm:text-4xl">
                      {exp.company}
                    </h3>
                    <p
                      className={`mt-1 bg-gradient-to-r ${exp.gradient} bg-clip-text text-base font-medium text-transparent sm:text-lg`}
                    >
                      {exp.role}
                      {exp.tag && (
                        <span className="text-white/40"> · {exp.tag}</span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-2 text-sm text-white/50 sm:items-end">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-white/80">
                    {exp.current ? (
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative h-2 w-2 rounded-full bg-emerald-400" />
                      </span>
                    ) : (
                      <CalendarDays size={14} className="text-white/40" />
                    )}
                    {exp.period}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={14} className="text-white/40" />
                    {exp.location}
                  </span>
                </div>
              </div>

              <p className="mt-8 max-w-3xl text-[17px] font-light leading-relaxed text-white/60">
                {exp.summary}
              </p>

              {/* Impact metrics */}
              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {exp.metrics.map((m, i) => (
                  <motion.div
                    key={m.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 + i * 0.1, ease }}
                    whileHover={{ y: -4 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4"
                  >
                    <div
                      className={`bg-gradient-to-r ${exp.gradient} bg-clip-text font-serif text-4xl text-transparent`}
                    >
                      {m.display ?? <CountUp to={m.value} suffix={m.suffix} />}
                    </div>
                    <div className="mt-1 text-xs font-bold uppercase tracking-widest text-white/40">
                      {m.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Contributions */}
              <h4 className="mb-5 mt-10 text-xs font-bold uppercase tracking-[0.2em] text-white/40">
                Key Contributions
              </h4>
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-60px" }}
                variants={{ show: { transition: { staggerChildren: 0.07 } } }}
                className="grid grid-cols-1 gap-3 lg:grid-cols-2"
              >
                {exp.highlights.map((h, i) => (
                  <motion.li
                    key={h.title}
                    variants={{
                      hidden: { opacity: 0, y: 24 },
                      show: {
                        opacity: 1,
                        y: 0,
                        transition: { duration: 0.6, ease },
                      },
                    }}
                    className={`group/item flex gap-4 rounded-2xl border border-transparent p-4 transition-colors duration-300 hover:border-white/10 hover:bg-white/[0.03] ${
                      i === 0 ? "lg:col-span-2" : ""
                    }`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-transform duration-300 group-hover/item:-rotate-6 group-hover/item:scale-110">
                      <h.icon size={18} className={exp.text} />
                    </div>
                    <div>
                      <h5 className="mb-1 font-medium text-white/90">
                        {h.title}
                      </h5>
                      <p className="text-[15px] leading-relaxed text-white/55">
                        <Rich text={h.text} />
                      </p>
                    </div>
                  </motion.li>
                ))}
              </motion.ul>

              {/* Clients + tech */}
              <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-6">
                {exp.clients && (
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="mr-2 text-xs font-bold uppercase tracking-widest text-white/40">
                      Shipped for
                    </span>
                    {exp.clients.map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-sm text-emerald-200/80"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-2 text-xs font-bold uppercase tracking-widest text-white/40">
                    Stack
                  </span>
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="cursor-default rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/60 transition-colors hover:border-white/30 hover:text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Tilt>
      </motion.div>
    </div>
  );
}

export default function WorkExperience() {
  const listRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 25 });

  return (
    <section className="relative overflow-hidden bg-transparent py-12">
      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="mb-4 block text-xs font-bold uppercase tracking-[0.2em] text-white/40">
            <Scramble text="Career Journey" />
          </span>
          <h2 className="font-serif text-4xl text-white md:text-6xl">
            Work{" "}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text pr-4 italic text-transparent">
              Experience
            </span>
          </h2>
        </motion.div>

        <div ref={listRef} className="relative">
          {/* Scroll-drawn timeline rail */}
          <div className="absolute bottom-0 left-[19px] top-0 hidden w-px -translate-x-1/2 bg-white/10 md:block">
            <motion.div
              style={{ scaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-emerald-400 via-cyan-400 to-violet-500"
            />
          </div>

          <div className="space-y-12">
            {experiences.map((exp) => (
              <ExperienceCard key={exp.company} exp={exp} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
