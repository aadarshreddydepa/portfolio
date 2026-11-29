"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowRight, Copy, Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { HeroHud, Magnetic } from "@/components/shared/Futuristic";
import { useState, useEffect, useRef } from "react";

// three.js is fetched only after the hero text has painted.
const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

const headline: { words: string[]; className?: string }[] = [
  { words: ["I'm", "passionate", "about"] },
  { words: ["turning", "ideas", "into", "seamless"] },
  {
    words: ["real-world", "applications"],
    className:
      "italic font-light text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-white to-blue-200 px-[0.08em] pb-2",
  },
];

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [showScene, setShowScene] = useState(false);
  const [sceneActive, setSceneActive] = useState(false);

  // Mount the 3D layer once the browser is idle, and never for reduced motion.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setShowScene(true), 400);
    return () => clearTimeout(id);
  }, []);

  // The headline recedes into the page as you scroll away.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const recedeScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const recedeOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const recedeY = useTransform(scrollYProgress, [0, 1], [0, 120]);

  // The whole text block leans towards the cursor; its layers sit at
  // different depths, so they shift against each other as it leans.
  const tiltX = useSpring(0, { stiffness: 60, damping: 16 });
  const tiltY = useSpring(0, { stiffness: 60, damping: 16 });
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (e: MouseEvent) => {
      if (window.scrollY > window.innerHeight) return;
      tiltY.set((e.clientX / window.innerWidth - 0.5) * 9);
      tiltX.set(-(e.clientY / window.innerHeight - 0.5) * 7);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [tiltX, tiltY]);

  const copyEmail = () => {
    navigator.clipboard.writeText("aadarshreddydepa@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex flex-col justify-center items-center px-6 md:px-12 pt-20 relative overflow-hidden text-center"
    >
      {/* Space sunrise: plain gradients, no blur filters */}
      <div
        className="absolute bottom-[-35%] left-1/2 -translate-x-1/2 w-[170%] h-[720px] pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(30,58,138,0.32), transparent)",
        }}
      />
      <div
        className="absolute bottom-[-38%] left-1/2 -translate-x-1/2 w-[100%] h-[560px] pointer-events-none"
        style={{
          background:
            "radial-gradient(closest-side, rgba(249,115,22,0.36), transparent)",
        }}
      />
      {/* CSS horizon: stands in until (or instead of) the 3D planet */}
      <div
        className={`absolute bottom-[-400px] left-1/2 -translate-x-1/2 w-[200%] h-[500px] border-t border-orange-200/40 rounded-[100%] shadow-[0_-20px_60px_rgba(255,100,0,0.3)] pointer-events-none transition-opacity duration-[1500ms] ${
          sceneActive ? "opacity-0" : "opacity-100"
        }`}
      />

      {showScene && <HeroScene onActiveChange={setSceneActive} />}
      <HeroHud />

      <motion.div
        style={{ scale: recedeScale, opacity: recedeOpacity, y: recedeY }}
        className="z-10 flex flex-col items-center will-change-transform [perspective:1100px]"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          style={{
            rotateX: tiltX,
            rotateY: tiltY,
            transformStyle: "preserve-3d",
          }}
          className="max-w-5xl z-10 flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ z: 35 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-400 mb-8"
          >
            <span className="px-1.5 py-0.5 rounded bg-blue-500 text-white text-[10px] font-bold">
              Upcoming
            </span>
            ChitLedger is launching soon!👀
            <ArrowRight size={12} />
          </motion.div>

          <h1 className="[transform:translateZ(70px)] text-4xl md:text-6xl lg:text-7xl font-serif font-medium tracking-tight mb-8 leading-[1.1] text-white/80">
            {headline.map((line, l) => (
              <span key={l} className="block">
                {line.words.map((word, w) => (
                  <motion.span
                    key={word}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.3 + (l * 3.5 + w) * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`inline-block mx-[0.12em] ${line.className ?? ""}`}
                  >
                    {word}
                  </motion.span>
                ))}
              </span>
            ))}
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0 }}
            style={{ z: 20 }}
            className="flex items-center gap-3 text-lg md:text-xl text-white/60 mb-12"
          >
            <span>Hello, I'm Aadarsh Reddy</span>
            <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20">
              <Image
                src="/Images/ME.webp"
                alt="Avatar"
                fill
                className="object-cover"
              />
            </div>
            <span>a Full Stack Software Engineer</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.15 }}
            style={{ z: 45 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4 sm:gap-6 w-full px-4 sm:w-auto"
          >
            <Magnetic>
              <Link
                href="/book-call"
                className="group inline-flex justify-center items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full font-medium text-white transition-all w-full sm:w-auto"
              >
                Let's Connect
                <div className="bg-white text-black rounded-full p-1 group-hover:translate-x-1 transition-transform">
                  <ArrowRight size={14} />
                </div>
              </Link>
            </Magnetic>

            <button
              onClick={copyEmail}
              className="inline-flex justify-center items-center gap-3 px-6 py-4 text-white/60 hover:text-white transition-colors w-full sm:w-auto"
            >
              {copied ? (
                <Check size={20} className="text-green-500" />
              ) : (
                <Copy size={20} />
              )}
              aadarshreddydepa@gmail.com
            </button>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
