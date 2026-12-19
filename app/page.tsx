import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Work from '@/components/Work';
import About from '@/components/About';
import ProductThinkingScene from '@/components/ProductThinkingScene';
import StoryTimeline from '@/components/StoryTimeline';
import LocationGlobe from '@/components/LocationGlobe';
import SkillDoors from '@/components/SkillDoors';
import EditorialInsights from '@/components/EditorialInsights';
import ContactScene from '@/components/ContactScene';

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />

        <SkillDoors />

        <Work />

        <StoryTimeline />
        <ProductThinkingScene />
        <LocationGlobe />
        <EditorialInsights />
        <ContactScene />
      </main>
    </>
  );
}
