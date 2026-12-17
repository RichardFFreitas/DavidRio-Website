import { LanguageProvider } from './context/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Tours from './components/Tours';
import Route from './components/Route';
import SpecialExperience from './components/SpecialExperience';
import Transfer from './components/Transfer';
import Reviews from './components/Reviews';
import About from './components/About';
import QuoteForm from './components/QuoteForm';
import Faq from './components/Faq';
import Footer from './components/Footer';
import WhatsappFloat from './components/WhatsappFloat';

export default function App() {
  return (
    <LanguageProvider>
      <Header />
      <main id="topo">
        <Hero />
        <TrustStrip />
        <Tours />
        <Route />
        <SpecialExperience />
        <Transfer />
        <Reviews />
        <About />
        <QuoteForm />
        <Faq />
      </main>
      <Footer />
      <WhatsappFloat />
    </LanguageProvider>
  );
}
