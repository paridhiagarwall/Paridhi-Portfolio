import Nav from '@/components/Nav';
import CinematicHero from '@/components/CinematicHero';
import SpatialProjectGallery from '@/components/SpatialProjectGallery';
import About from '@/components/About';
import ProductThinkingScene from '@/components/ProductThinkingScene';
import ProfessionalTimeline from '@/components/ProfessionalTimeline';
import LocationGlobe from '@/components/LocationGlobe';
import CapabilityNetwork from '@/components/CapabilityNetwork';
import ProductLabs from '@/components/ProductLabs';
import EditorialInsights from '@/components/EditorialInsights';
import ContactScene from '@/components/ContactScene';
import { mockups } from '@/content/mockups';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <CinematicHero />
        <About />

        <section id="work" className="border-t border-ivory/10 bg-graphite px-6 py-20 md:px-10">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">Ideas made tangible.</h2>
            <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-wider text-muted">
              Two verified projects. Open a case study for the full story.
            </p>
          </div>
          <div className="mt-8">
            <SpatialProjectGallery />
          </div>
          <div className="mx-auto mt-8 max-w-5xl">
            {mockups.map((m) => (
              <a
                key={m.name}
                href={m.link}
                target="_blank"
                rel="noopener"
                data-cursor="External Link"
                className="block w-[220px] rounded-2xl border border-ivory/10 bg-graphite/90 p-5 shadow-[0_30px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-colors hover:border-champagne/50"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-champagne">{m.category}</span>
                <h3 className="mt-2 font-grotesk text-xl font-semibold text-ivory">{m.name}</h3>
                <p className="mt-3 text-sm text-muted">{m.description}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="rounded-full border border-champagne/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-champagne">
                    Mockup
                  </span>
                </div>
                <div className="mt-3 flex items-center gap-4 font-mono text-[11px] uppercase tracking-wider">
                  <span className="text-ivory underline decoration-champagne/60 underline-offset-4">{m.linkLabel}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <ProductThinkingScene />
        <ProfessionalTimeline />
        <LocationGlobe />
        <ProductLabs />
        <CapabilityNetwork />
        <EditorialInsights />
        <ContactScene />
      </main>
    </>
  );
}
