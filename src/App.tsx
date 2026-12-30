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
import Contact from './components/Contact';
import Footer from './components/Footer';
import { showEvents } from './data/events';
import { initParallax } from './lib/gsap';

export default function App() {
  // Escaneo global de [data-parallax] — sustituye al antiguo hook `useParallax`.
  useGSAP(() => {
    initParallax();
  });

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
        <Contact />
      </main>
      <Footer />
      <WhatsAppBar />
    </>
  );
}
