import { Button } from '@/components/ui/button';
import { Heart, Droplets, Sparkles } from 'lucide-react';
import HeartBurst from '../Particles/HeartBurst';
import { useState } from 'react';

interface HeroSectionProps {
  onStartRain: () => void;
  onWatchFountain: () => void;
  onPickYourSweet: () => void;
  isRainActive: boolean;
}

export default function HeroSection({
  onStartRain,
  onWatchFountain,
  onPickYourSweet,
  isRainActive
}: HeroSectionProps) {
  const [burstPosition, setBurstPosition] = useState<{ x: number; y: number } | null>(null);

  const handleButtonClick = (callback: () => void, event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setBurstPosition({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    });
    setTimeout(() => setBurstPosition(null), 1000);
    callback();
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-secondary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        {/* Main Headline */}
        <h1 className="font-cursive text-6xl md:text-8xl font-bold mb-6 glow-gold leading-tight">
          Happy Chocolate Day ❤️
          <br />
          My Lovely Good Madam
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-foreground/90 mb-12 glow-pink font-light tracking-wide">
          Every stream of chocolate carries my love to you.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            variant="default"
            className="bg-primary hover:bg-primary/90 text-primary-foreground glow-box-gold text-lg px-8 py-6 rounded-full transition-all duration-300 hover:scale-105"
            onClick={(e) => handleButtonClick(onStartRain, e)}
          >
            <Droplets className="mr-2 h-5 w-5" />
            {isRainActive ? 'Stop Chocolate Rain' : '🍫 Start Chocolate Rain'}
          </Button>

          <Button
            size="lg"
            variant="secondary"
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6 rounded-full transition-all duration-300 hover:scale-105"
            onClick={(e) => handleButtonClick(onWatchFountain, e)}
          >
            🤎 Watch the Fountain
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="border-accent text-accent hover:bg-accent hover:text-accent-foreground glow-box-pink text-lg px-8 py-6 rounded-full transition-all duration-300 hover:scale-105"
            onClick={(e) => handleButtonClick(onPickYourSweet, e)}
          >
            <Heart className="mr-2 h-5 w-5 fill-current" />
            ❤️ Pick Your Sweet
          </Button>
        </div>

        {/* Decorative sparkles */}
        <div className="mt-12 flex justify-center gap-4">
          <Sparkles className="text-secondary animate-pulse" size={24} />
          <Heart className="text-accent fill-current animate-pulse" size={24} style={{ animationDelay: '0.5s' }} />
          <Sparkles className="text-secondary animate-pulse" size={24} style={{ animationDelay: '1s' }} />
        </div>
      </div>

      {/* Heart burst effect */}
      {burstPosition && <HeartBurst x={burstPosition.x} y={burstPosition.y} />}
    </section>
  );
}
