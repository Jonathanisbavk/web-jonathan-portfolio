import { useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import Loading from './components/Loading';
import Navbar from './components/Navbar';
import Hud from './components/Hud';
import CustomCursor from './components/CustomCursor';
import ScrollProgress from './components/ScrollProgress';
import Hero from './components/Hero';
import Weddings from './components/Weddings';
import WhyWeb from './components/WhyWeb';
import WhatsAppBar from './components/WhatsAppBar';
import Statement from './components/Statement';
import ExpertiseStack from './components/ExpertiseStack';
import FeaturedWorks from './components/FeaturedWorks';
import Journey from './components/Journey';
import Events from './components/Events';
import Testimonials from './components/Testimonials';
import LatestPosts from './components/LatestPosts';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { showEvents } from './data/events';
import { ScrollTrigger, initParallax } from './lib/gsap';

export default function App() {
  // Escaneo global de [data-parallax] — sustituye al antiguo hook `useParallax`.
  useGSAP(() => {
    initParallax();
  });

  // Llegada con ancla desde el blog (/#services): el tambor de proyectos añade
  // alto a la página, así que se baja cuando las medidas ya son las finales.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const jump = () => {
      ScrollTrigger.refresh();
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    };
    let cancelled = false;
    const loaded = document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise<void>((done) => window.addEventListener('load', () => done(), { once: true }));
    // También las fuentes: al cambiar, los titulares ocupan otras líneas
    loaded.then(() => document.fonts.ready).then(() => {
      if (!cancelled) requestAnimationFrame(jump);
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <Loading />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <Hud />
      <main>
        <Hero />
        <FeaturedWorks />
        <Weddings />
        <WhyWeb />
        <ExpertiseStack />
        <Testimonials />
        <Statement />
        <Journey />
        {showEvents && <Events />}
        <LatestPosts />
        <Contact />
      </main>
      <Footer />
      <WhatsAppBar />
    </>
  );
}
