import IntroLoader from '@/components/IntroLoader';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import SkillDoors from '@/components/SkillDoors';
import Work from '@/components/Work';
import StoryTimeline from '@/components/StoryTimeline';
import ProductThinkingScene from '@/components/ProductThinkingScene';
import LocationGlobe from '@/components/LocationGlobe';
import EditorialInsights from '@/components/EditorialInsights';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <>
      <IntroLoader />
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
        <Contact />
      </main>
    </>
  );
}
