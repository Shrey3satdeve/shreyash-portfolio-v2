import { useEffect } from 'react';
import HeroSection from './components/HeroSection';
import DemoOne from './components/demo';
import CustomCursor from './components/CustomCursor';
import FeaturedProjects from './components/FeaturedProjects';
import Qualifications from './components/Qualifications';
import Experiences from './components/Experiences';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import Services from './components/Services';
import TechMarquee from './components/TechMarquee';
import ScrollProgress from './components/ScrollProgress';
import { initSmoothScroll } from './lib/motion';
import { initEnhancements } from './lib/enhance';

function App() {
  useEffect(() => initSmoothScroll(), []);
  useEffect(() => initEnhancements(), []);

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      <a href="#services" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[2000] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded">
        Skip to content
      </a>
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <HeroSection />
      <main>
        <Services />
        <TechMarquee />
        <FeaturedProjects />
        <DemoOne />
        <Qualifications />
        <Experiences />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
