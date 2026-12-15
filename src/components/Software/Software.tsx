/* Stylesheets: ORDER MATTERS (same cascade as the original single <style> block). */
import './styles/01-base.css';
import './styles/02-intro-cursor.css';
import './styles/03-nav.css';
import './styles/04-buttons.css';
import './styles/05-reveal.css';
import './styles/06-hero.css';
import './styles/07-app-index.css';
import './styles/08-phone-mockups.css';
import './styles/09-agriweigh.css';
import './styles/10-other-apps.css';
import './styles/11-cta-footer.css';
import './styles/12-responsive.css';
import './styles/13-reduced-motion.css';
import IntroNav from './Component/IntroNav';
import Hero from './Component/Hero';
import AgriWeigh from './Component/AgriWeigh';
import CluckScale from './Component/CluckScale';
import Fiducia from './Component/Fiducia';
import Cta from './Component/Cta';
import Footer from './Component/Footer';
import Lightbox from './Component/Lightbox';
import { usePageEffects } from './hooks/usePageEffects';

/* Section order = page order. Add, remove or reorder sections here. */
export default function Software() {
  usePageEffects();
  return (
    <>
      <IntroNav />
      <main>
        <Hero />
        <AgriWeigh />
        <CluckScale />
        <Fiducia />
        <Cta />
      </main>
      <Footer />
      <Lightbox />
    </>
  );
}
