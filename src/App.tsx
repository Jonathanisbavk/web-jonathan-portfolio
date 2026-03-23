import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ExpertiseStack from './components/ExpertiseStack';
import FeaturedWorks from './components/FeaturedWorks';
import Journey from './components/Journey';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedWorks />
        <ExpertiseStack />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
