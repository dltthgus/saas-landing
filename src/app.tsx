import Hero from './components/hero';
import Features from './components/features';
import Pricing from './components/pricing';
import FAQ from './components/faq';
import CTA from './components/cta';
import Footer from './components/footer';
import './app.css';

function App() {
  return (
    <div className="app">
      <Hero />
      <Features />
      <Pricing />
      <FAQ />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
