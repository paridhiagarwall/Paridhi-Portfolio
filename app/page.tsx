import Nav from '@/components/Nav';
import CinematicHero from '@/components/CinematicHero';
import { ProjectCard } from '@/components/SpatialProjectGallery';
import About from '@/components/About';
import ProductThinkingScene from '@/components/ProductThinkingScene';
import ProfessionalTimeline from '@/components/ProfessionalTimeline';
import LocationGlobe from '@/components/LocationGlobe';
import CapabilityNetwork from '@/components/CapabilityNetwork';
import ProductLabs from '@/components/ProductLabs';
import EditorialInsights from '@/components/EditorialInsights';
import ContactScene from '@/components/ContactScene';
import { mockups } from '@/content/mockups';
import { projects } from '@/content/projects';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <CinematicHero />
        <About />

        <section id="work" className="border-t border-ivory/10 bg-graphite px-6 pt-24 pb-16 md:px-10">
          <div className="mx-auto max-w-5xl">
            <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">Ideas made tangible.</h2>
            <p className="mt-4 max-w-xl font-mono text-xs uppercase tracking-wider text-muted">
              One verified project, live in production.
            </p>
          </div>
          <div className="mx-auto mt-8 grid max-w-5xl gap-6 md:grid-cols-2">
            {/* SNE Platform card hidden for now, per request — content/projects.ts entry untouched */}
            {projects
              .filter((project) => project.slug !== 'sne-platform')
              .map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            {mockups.map((m) => (
              <a
                key={m.name}
                href={m.link}
                target="_blank"
                rel="noopener"
                data-cursor="External Link"
                className="flex h-full flex-col rounded-2xl border border-ivory/10 bg-graphite/60 p-6 transition-colors hover:border-champagne/50"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-champagne">{m.category}</span>
                <h3 className="mt-2 font-grotesk text-xl font-semibold text-ivory">{m.name}</h3>
                <p className="mt-3 text-sm text-muted">{m.description}</p>
                <div className="mt-4">
                  <span className="rounded-full border border-champagne/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-champagne">
                    Mockup
                  </span>
                </div>
                <span className="mt-auto pt-4 font-mono text-[11px] uppercase tracking-wider text-ivory underline decoration-champagne/60 underline-offset-4">
                  {m.linkLabel}
                </span>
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
