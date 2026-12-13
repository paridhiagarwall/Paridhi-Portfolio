import Nav from '@/components/Nav';
import CinematicHero from '@/components/CinematicHero';
import SpatialProjectGallery from '@/components/SpatialProjectGallery';
import About from '@/components/About';
import ProductThinkingScene from '@/components/ProductThinkingScene';
import ProfessionalTimeline from '@/components/ProfessionalTimeline';
import LogoStrip from '@/components/LogoStrip';
import LocationGlobe from '@/components/LocationGlobe';
import CapabilityNetwork from '@/components/CapabilityNetwork';
import ProductLabs from '@/components/ProductLabs';
import EditorialInsights from '@/components/EditorialInsights';
import ContactScene from '@/components/ContactScene';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <CinematicHero />
        <About />

        <section id="work" className="border-t border-ivory/10 bg-graphite px-6 py-28 md:px-10">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">Ideas made tangible.</h2>
            <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-wider text-muted">
              Two verified projects. Open a case study for the full story.
            </p>
          </div>
          <div className="mt-8">
            <SpatialProjectGallery />
          </div>
        </section>

        <ProductThinkingScene />
        <ProfessionalTimeline />
        <LogoStrip />
        <LocationGlobe />
        <ProductLabs />
        <CapabilityNetwork />
        <EditorialInsights />
        <ContactScene />
      </main>
    </>
  );
}
