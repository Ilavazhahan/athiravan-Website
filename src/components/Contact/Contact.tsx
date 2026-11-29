import './styles/00-base.css';
import './styles/01-intro.css';
import './styles/02-progress-cursor.css';
import './styles/03-nav.css';
import './styles/04-buttons.css';
import './styles/05-text-reveal.css';
import './styles/06-hero.css';
import './styles/07-hero-dial.css';
import './styles/08-bands.css';
import './styles/09-enquiry-form.css';
import './styles/10-enquiry-readout.css';
import './styles/11-showrooms.css';
import './styles/12-faq.css';
import './styles/13-footer.css';
import './styles/14-toast.css';
import './styles/15-responsive.css';
import './styles/16-enquiry-v2.css';
import { Bands } from './components/Bands';
import { Enquiry } from './components/enquiry/Enquiry';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Cursor, Intro, ProgressBar } from './components/Intro';
import { Nav } from './components/Nav';
import { Showrooms } from './components/Showrooms';
import { ToastProvider } from './components/Toast';
import { usePointerFx } from './hooks/usePointerFx';
import { useReveal } from './hooks/useReveal';

export default function Contact() {
  useReveal();
  usePointerFx();

  return (
    <ToastProvider>
      <a className="skip" href="#enquiry">
        Skip to the enquiry form
      </a>
      <Intro />
      <ProgressBar />
      <Cursor />
      <Nav />

      <main>
        <Hero />
        <Bands />
        <Enquiry />
        <Showrooms />
        <Faq />
      </main>

      <Footer />
    </ToastProvider>
  );
}
