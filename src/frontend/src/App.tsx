import { useState, useRef } from 'react';
import { ThemeProvider } from 'next-themes';
import HeroSection from './components/Hero/HeroSection';
import ChocolateFountainScene from './components/Fountain/ChocolateFountainScene';
import ChocolateRainLayer from './components/Rain/ChocolateRainLayer';
import ChocolateLoveGallery from './components/Gallery/ChocolateLoveGallery';
import PremiumFamousChocolates from './components/Showcase/PremiumFamousChocolates';
import ChocolateFooter from './components/Footer/ChocolateFooter';
import AmbientOverlay from './components/Ambient/AmbientOverlay';
import GlowingGiftReveal from './components/GiftReveal/GlowingGiftReveal';
import EffectsQualityToggle from './components/Controls/EffectsQualityToggle';

function App() {
  const [isRainActive, setIsRainActive] = useState(false);
  const [selectedChocolate, setSelectedChocolate] = useState<string | null>(null);
  const [showGiftReveal, setShowGiftReveal] = useState(false);
  
  const fountainRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);

  const handleStartRain = () => {
    setIsRainActive(!isRainActive);
  };

  const handleWatchFountain = () => {
    fountainRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    // Add a highlight effect
    fountainRef.current?.classList.add('animate-pulse-glow');
    setTimeout(() => {
      fountainRef.current?.classList.remove('animate-pulse-glow');
    }, 3000);
  };

  const handlePickYourSweet = () => {
    galleryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (selectedChocolate) {
      setShowGiftReveal(true);
      setTimeout(() => setShowGiftReveal(false), 4000);
    }
  };

  const handleChocolateSelect = (chocolateType: string) => {
    setSelectedChocolate(chocolateType);
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="relative min-h-screen bg-chocolate-gradient overflow-x-hidden">
        {/* Ambient overlay with sparkles and hearts */}
        <AmbientOverlay isRainActive={isRainActive} />
        
        {/* Chocolate rain layer */}
        {isRainActive && <ChocolateRainLayer />}
        
        {/* Effects quality toggle */}
        <EffectsQualityToggle />
        
        {/* Main content */}
        <main className="relative z-10">
          {/* Hero Section */}
          <HeroSection
            onStartRain={handleStartRain}
            onWatchFountain={handleWatchFountain}
            onPickYourSweet={handlePickYourSweet}
            isRainActive={isRainActive}
          />
          
          {/* Chocolate Fountain */}
          <section ref={fountainRef} className="py-16 px-4">
            <ChocolateFountainScene />
          </section>
          
          {/* Chocolate Love Gallery */}
          <section ref={galleryRef} className="py-16 px-4">
            <ChocolateLoveGallery 
              onChocolateSelect={handleChocolateSelect}
              selectedChocolate={selectedChocolate}
            />
          </section>
          
          {/* Gift Reveal */}
          {showGiftReveal && selectedChocolate && (
            <GlowingGiftReveal chocolateType={selectedChocolate} />
          )}
          
          {/* Premium Famous Chocolates */}
          <section className="py-16 px-4">
            <PremiumFamousChocolates />
          </section>
          
          {/* Footer */}
          <ChocolateFooter />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
