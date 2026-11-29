"use client";

import type { CSSProperties } from "react";
import { useOffscreenPause } from "@/components/shared/Motion";
import { ArrowRight } from "lucide-react";

type Tech = { name: string; icon: string; invert?: boolean };

const row1: Tech[] = [
  { name: "Python", icon: "https://cdn.simpleicons.org/python" },
  { name: "C# / .NET", icon: "https://cdn.simpleicons.org/dotnet/9B7BFF" },
  { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript" },
  { name: "Java", icon: "https://cdn.simpleicons.org/openjdk/F89820" },
  { name: "Django", icon: "https://cdn.simpleicons.org/django/44B78B" },
  { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi" },
  { name: "Flask", icon: "https://cdn.simpleicons.org/flask/white" },
];

const row2: Tech[] = [
  { name: "React", icon: "https://cdn.simpleicons.org/react" },
  { name: "React Native", icon: "https://cdn.simpleicons.org/react" },
  { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/white" },
  { name: "Angular", icon: "https://cdn.simpleicons.org/angular/F03E5A" },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs" },
  { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss" },
  { name: "HTML", icon: "https://cdn.simpleicons.org/html5" },
  { name: "CSS", icon: "https://cdn.simpleicons.org/css/8B5CF6" },
];

const row3: Tech[] = [
  { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql" },
  { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql/5FA8D3" },
  { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb" },
  { name: "Redis", icon: "https://cdn.simpleicons.org/redis" },
  { name: "RabbitMQ", icon: "https://cdn.simpleicons.org/rabbitmq" },
  { name: "AWS", icon: "/Logo/amazon.svg", invert: true },
  { name: "Docker", icon: "https://cdn.simpleicons.org/docker" },
  { name: "Jenkins", icon: "https://cdn.simpleicons.org/jenkins" },
  { name: "Linux", icon: "https://cdn.simpleicons.org/linux/white" },
  { name: "Git", icon: "https://cdn.simpleicons.org/git" },
];

/** One row of tech pills gliding sideways; the list is doubled so it loops seamlessly. */
const TechRow = ({
  items,
  reverse = false,
  duration = 40,
}: {
  items: Tech[];
  reverse?: boolean;
  duration?: number;
}) => (
  <div className="flex overflow-hidden">
    <div
      className="marquee flex shrink-0"
      style={
        {
          "--marquee-duration": `${duration}s`,
          animationDirection: reverse ? "reverse" : "normal",
        } as CSSProperties
      }
    >
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0" aria-hidden={copy === 1}>
          {items.map((tech) => (
            <div
              key={tech.name}
              className="mr-3 flex h-11 shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-5"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tech.icon}
                alt=""
                loading="lazy"
                decoding="async"
                className={`h-5 w-5 ${tech.invert ? "brightness-0 invert" : ""}`}
              />
              <span className="text-sm font-medium text-white/80">
                {tech.name}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default function TechImpact() {
  const ref = useOffscreenPause<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="h-full flex flex-col bg-[#0a0a0a] border border-white/10 rounded-3xl relative overflow-hidden"
    >
      {/* Tech Stack Section */}
      <div className="p-8 pb-0 relative z-20 w-full min-w-0">
        <div className="text-center mb-8">
          <h3 className="text-3xl font-serif text-white/90 mb-2">
            Passionate about cutting-edge
          </h3>
          <h3 className="text-3xl font-serif text-purple-400 italic">
            technologies
          </h3>
        </div>

        <div className="relative -mx-8 mb-6 flex w-[calc(100%+4rem)] flex-col gap-3">
          <TechRow items={row1} duration={38} />
          <TechRow items={row2} duration={34} reverse />
          <TechRow items={row3} duration={46} />
          {/* Rows fade out at both edges of the card */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent" />
        </div>
      </div>

      {/* Impact Section (Browser Mockup) */}
      <div className="flex-1 relative mt-4 mx-8 group">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[120%] bg-[#111] border border-white/10 rounded-2xl shadow-2xl transition-transform duration-500 group-hover:-translate-y-4">
          {/* Browser Header */}
          <div className="flex items-center gap-2 px-4 py-4 border-b border-white/5 bg-[#161616]">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/20" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
              <div className="w-3 h-3 rounded-full bg-green-500/20" />
            </div>
            <div className="flex-1 flex justify-center">
              <div className="w-40 h-2 rounded-full bg-white/5" />
            </div>
          </div>

          {/* Browser Content */}
          <div className="p-10 flex flex-col items-center justify-center h-full relative overflow-hidden bg-[#0a0a0a]">
            {/* Grid Background */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
            />

            <div className="relative z-10 text-center -mt-10">
              <h4 className="text-xl sm:text-2xl font-medium text-white mb-2">
                Websites that
              </h4>
              <h4 className="text-3xl sm:text-5xl font-bold text-blue-500 mb-8">
                Impact.
              </h4>

              <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white text-black text-sm font-bold hover:scale-105 transition-transform cursor-pointer">
                Start Project <ArrowRight size={14} />
              </div>
            </div>

            {/* Glow */}
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[420px] h-[300px] pointer-events-none"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(59,130,246,0.22), transparent)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Background Gradient */}
      <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-purple-500/5 to-transparent pointer-events-none" />
    </div>
  );
}
