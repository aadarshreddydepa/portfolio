"use client";

import { useOffscreenPause } from "@/components/shared/Motion";

const WORDS = [
  "ACCESSIBLE",
  "RESPONSIVE",
  "DYNAMIC",
  "SCALABLE",
  "SEARCH OPTIMIZED",
  "INTERACTIVE",
  "SECURE",
  "RELIABLE",
  "ENGAGING",
];

export default function ScrollingText() {
  const ref = useOffscreenPause<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className="relative w-full py-32 overflow-hidden bg-black z-20"
    >
      {/* Visual Container for the bands */}
      <div className="relative w-full flex items-center justify-center [perspective:1000px]">
        {/* Two ribbons crossing in depth: each has one end nearer the viewer */}
        {/* Band 1 */}
        <div className="absolute w-[170%] bg-orange-800/90 py-3 [transform:rotateY(12deg)_rotateZ(-2deg)] shadow-lg z-10 flex overflow-hidden">
          <ScrollingContent direction="left" />
        </div>

        {/* Band 2 */}
        <div className="absolute w-[170%] bg-orange-700 py-3 [transform:rotateY(-12deg)_rotateZ(2deg)] shadow-xl z-20 flex overflow-hidden">
          <ScrollingContent direction="left" />
        </div>
      </div>
    </div>
  );
}

const ScrollingContent = ({
  direction = "left",
}: {
  direction?: "left" | "right";
}) => {
  return (
    <div className="flex whitespace-nowrap overflow-hidden">
      <div
        className="marquee flex"
        style={{
          animationDirection: direction === "left" ? "normal" : "reverse",
          ["--marquee-duration" as string]: "60s",
        }}
      >
        {[0, 1].map((copy) => (
          <div key={copy} className="flex gap-8 px-4" aria-hidden={copy === 1}>
            {[...WORDS, ...WORDS].map((word, i) => (
              <div key={i} className="flex items-center gap-8">
                <span className="text-white/90 font-caveat font-bold tracking-widest text-lg md:text-xl">
                  {word}
                </span>
                <span className="text-white/40 text-xl">✦</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
