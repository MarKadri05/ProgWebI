import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesGrid from './components/FeaturesGrid';
import PlanesTiers from './components/PlanesTiers';
import Footer from './components/Footer';

export default function LandingGrimorio({ isDark, onToggleDark }) {
  return (
    <div className="min-h-screen bg-grimorio-parchment font-body text-grimorio-ink transition-colors duration-300 dark:bg-grimorio-void dark:text-grimorio-ivory">
      <Navbar isDark={isDark} onToggleDark={onToggleDark} />

      <main>
        <Hero />
        <FeaturesGrid />
        <PlanesTiers />
      </main>

      <Footer />
    </div>
  );
}