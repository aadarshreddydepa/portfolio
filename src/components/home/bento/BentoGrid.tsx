import Collaboration from "./Collaboration";
import TechImpact from "./TechImpact";
import TimeZone from "./TimeZone";
import Contact from "./Contact";
import InsideScoop from "./InsideScoop";
import { Tilt } from "@/components/shared/Motion";

export default function BentoGrid() {
  return (
    <section className="py-24 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 auto-rows-[360px]">
          {/* Top Row */}
          <Tilt max={6} className="md:col-span-2">
            <Collaboration />
          </Tilt>
          <Tilt max={5} className="md:col-span-1 md:row-span-2">
            <TimeZone />
          </Tilt>

          {/* Middle Row */}
          <Tilt max={3} className="md:col-span-2 md:row-span-2">
            <TechImpact />
          </Tilt>
          <Tilt max={7} className="md:col-span-1">
            <Contact />
          </Tilt>

          {/* Bottom Row */}
          <Tilt max={7} className="md:col-span-1">
            <InsideScoop />
          </Tilt>
        </div>
      </div>
    </section>
  );
}
