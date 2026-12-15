import { lazy, Suspense, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import ScrollProgress from './components/ScrollProgress';
import Home from './pages/Home';
import { initSmoothScroll } from './lib/motion';
import { usePath } from './lib/router';
import { findProject } from './data/projects';

const CaseStudy = lazy(() => import('./pages/CaseStudy'));
const ChatWidget = lazy(() => import('./components/ChatWidget'));

function App() {
  useEffect(() => initSmoothScroll(), []);
  const path = usePath();
  const slug = path.match(/^\/work\/([^/]+)\/?$/)?.[1];
  const project = slug ? findProject(slug) : undefined;

  return (
    <div className="bg-black text-white selection:bg-white selection:text-black">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[2000] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded">
        Skip to content
      </a>
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      {project ? (
        <Suspense fallback={<div className="min-h-screen bg-black" />}>
          <CaseStudy key={project.slug} project={project} />
        </Suspense>
      ) : (
        <Home />
      )}
      <Footer />
      <Suspense fallback={null}>
        <ChatWidget />
      </Suspense>
      {/* page transition curtain (see src/lib/router.ts) */}
      <div id="page-curtain" aria-hidden="true" className="fixed inset-0 z-[3000] bg-[#0b0b0b] pointer-events-none" style={{ transform: 'scaleY(0)' }} />
    </div>
  );
}

export default App;
