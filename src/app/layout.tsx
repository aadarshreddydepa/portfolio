import type { Metadata } from "next";
import {
  Inter,
  Playfair_Display,
  Instrument_Serif,
  Cinzel,
  Cinzel_Decorative,
  Monoton,
  Orbitron,
  Doto,
  Caveat,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/shared/Providers";
import { ScrollProgress, SmoothScroll } from "@/components/shared/Motion";
import { CursorGlow } from "@/components/shared/Futuristic";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
});

const cinzelDecorative = Cinzel_Decorative({
  variable: "--font-cinzel-decorative",
  weight: ["400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

const monoton = Monoton({
  variable: "--font-monoton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
});

const doto = Doto({
  variable: "--font-doto",
  subsets: ["latin"],
  display: "swap",
  // adjustFontFallback: false,
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aadarsh Reddy Depa | Full Stack Developer",
  description:
    "Full Stack Software Engineer building scalable backends, REST APIs and web & mobile apps with Python, C#, Django, FastAPI, React and PostgreSQL.",
  icons: {
    icon: "/Logo/AR.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        {/* Flag weak machines before first paint so heavy effects never start. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var n=navigator;if((n.hardwareConcurrency||8)<=4||(n.deviceMemory||8)<=4)document.documentElement.classList.add('lite');try{if(sessionStorage.getItem('booted'))document.documentElement.classList.add('booted');else sessionStorage.setItem('booted','1')}catch(e){}})()",
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} ${instrumentSerif.variable} ${cinzel.variable} ${cinzelDecorative.variable} ${monoton.variable} ${orbitron.variable} ${doto.variable} ${caveat.variable} antialiased bg-background text-foreground selection:bg-white/20 selection:text-white transition-colors duration-300`}
      >
        <div className="boot" aria-hidden>
          <span className="boot-mark">AR</span>
          <span className="boot-bar" />
          <span>Initialising</span>
        </div>
        <SmoothScroll />
        <CursorGlow />
        <ScrollProgress />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
