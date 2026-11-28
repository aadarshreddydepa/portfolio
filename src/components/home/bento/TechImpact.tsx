"use client";

import type { CSSProperties } from "react";
import { useOffscreenPause } from "@/components/shared/Motion";
import { ArrowRight } from "lucide-react";

const row1 = [
  { name: "Python", icon: "https://cdn.simpleicons.org/python" },
  { name: "C# / .NET", icon: "https://cdn.simpleicons.org/dotnet" },
  { name: "TypeScript", icon: "https://cdn.simpleicons.org/typescript" },
  { name: "JavaScript", icon: "https://cdn.simpleicons.org/javascript" },
  { name: "Java", icon: "https://cdn.simpleicons.org/openjdk" },
  { name: "Django", icon: "https://cdn.simpleicons.org/django/44B78B" },
  { name: "FastAPI", icon: "https://cdn.simpleicons.org/fastapi" },
  { name: "Flask", icon: "https://cdn.simpleicons.org/flask/white" },
];

const row2 = [
  { name: "React", icon: "https://cdn.simpleicons.org/react" },
  { name: "React Native", icon: "https://cdn.simpleicons.org/react" },
  { name: "Next.js", icon: "https://cdn.simpleicons.org/nextdotjs/white" },
  { name: "Angular", icon: "https://cdn.simpleicons.org/angular" },
  { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs" },
  { name: "Tailwind CSS", icon: "https://cdn.simpleicons.org/tailwindcss" },
  { name: "HTML", icon: "https://cdn.simpleicons.org/html5" },
  { name: "CSS", icon: "/Logo/css3.svg" },
];

const row3 = [
  { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql" },
  { name: "MySQL", icon: "https://cdn.simpleicons.org/mysql" },
  { name: "MongoDB", icon: "https://cdn.simpleicons.org/mongodb" },
  { name: "Redis", icon: "https://cdn.simpleicons.org/redis" },
  { name: "RabbitMQ", icon: "https://cdn.simpleicons.org/rabbitmq" },
  { name: "AWS", icon: "/Logo/amazon.svg" },
  { name: "Docker", icon: "https://cdn.simpleicons.org/docker" },
  { name: "Jenkins", icon: "https://cdn.simpleicons.org/jenkins" },
  { name: "Linux", icon: "https://cdn.simpleicons.org/linux/white" },
  { name: "Git", icon: "https://cdn.simpleicons.org/git" },
];

/**
 * A ring of tech pills rotating in real 3D space. Pure CSS: each pill is
 * placed around a cylinder with rotateY + translateZ, and the whole ring
 * spins with one compositor animation.
 */
const TechRing = ({
  items,
  reverse = false,
  duration = 40,
}: {
  items: typeof row1;
  reverse?: boolean;
  duration?: number;
}) => {
  const radius = Math.round((items.length * 176) / (2 * Math.PI));
  return (
    <div className="relative h-14 w-full [perspective:1100px]">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0a0a0a] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0a0a0a] to-transparent" />
      <div
        className="ring-3d absolute left-1/2 top-1/2 h-0 w-0"
        style={
          {
            "--ring-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          } as CSSProperties
        }
      >
        {items.map((tech, i) => (
          <div
            key={tech.name}
            className="absolute left-0 top-0 flex h-11 w-[160px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full border border-white/10 bg-[#161616] [backface-visibility:hidden]"
            style={{
              transform: `translate(-50%, -50%) rotateY(${
                (i * 360) / items.length
              }deg) translateZ(${radius}px)`,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={tech.icon}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-5 w-5"
            />
            <span className="text-sm font-medium text-white/80">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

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

        <div className="flex flex-col gap-4 mb-6 -mx-8 w-[calc(100%+4rem)] overflow-hidden py-6">
          <TechRing items={row1} duration={42} />
          <TechRing items={row2} duration={36} reverse />
          <TechRing items={row3} duration={50} />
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
