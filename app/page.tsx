import { Providers } from "@/components/Providers";
import { MediaProvider } from "@/components/MediaProvider";
import { resolveMedia } from "@/lib/media";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Beats } from "@/components/sections/Beats";
import { Philosophy } from "@/components/sections/Philosophy";
import { Pillars } from "@/components/sections/Pillars";
import { Science } from "@/components/sections/Science";
import { Journey } from "@/components/sections/Journey";
import { Stories } from "@/components/sections/Stories";
import { Tribe } from "@/components/sections/Tribe";
import { About } from "@/components/sections/About";
import { Enquiry } from "@/components/sections/Enquiry";
import { Footer } from "@/components/sections/Footer";
import { KineticBand } from "@/components/motion/KineticBand";
import { Cursor, ScrollProgress } from "@/components/motion/Cursor";

export default function Home() {
  const media = resolveMedia();
  return (
    <Providers>
      <MediaProvider media={media}>
      <a
        href="#main"
        className="eyebrow sr-only z-[80] bg-lime px-4 py-3 text-obsidian focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <div className="grain" aria-hidden="true" />
      <ScrollProgress />
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <Beats />
        <Philosophy />
        <KineticBand />
        <Pillars />
        <Science />
        <Journey />
        <KineticBand top={["Foundation", "Progression", "Development"]} bottom={["Start your journey"]} tilt={2} />
        <Stories />
        <Tribe />
        <About />
        <Enquiry />
      </main>
      <Footer />
      </MediaProvider>
    </Providers>
  );
}
