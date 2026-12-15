import { useEffect } from 'react';
import HeroSection from '../components/HeroSection';
import DemoOne from '../components/demo';
import FeaturedProjects from '../components/FeaturedProjects';
import Qualifications from '../components/Qualifications';
import Experiences from '../components/Experiences';
import Testimonials from '../components/Testimonials';
import Services from '../components/Services';
import TechMarquee from '../components/TechMarquee';
import { initEnhancements } from '../lib/enhance';

export default function Home() {
  useEffect(() => initEnhancements(document), []);

  return (
    <>
      <HeroSection />
      <main id="main">
        <Services />
        <TechMarquee />
        <FeaturedProjects />
        <DemoOne />
        <Qualifications />
        <Experiences />
        <Testimonials />
      </main>
    </>
  );
}
