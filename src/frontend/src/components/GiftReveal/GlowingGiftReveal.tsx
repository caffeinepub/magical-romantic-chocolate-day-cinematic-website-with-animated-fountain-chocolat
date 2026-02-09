import { useEffect, useState } from 'react';
import { Gift, Heart, Sparkles } from 'lucide-react';

interface GlowingGiftRevealProps {
  chocolateType: string;
}

export default function GlowingGiftReveal({ chocolateType }: GlowingGiftRevealProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    return () => setIsVisible(false);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-40 flex items-center justify-center pointer-events-none transition-opacity duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-secondary/30 blur-3xl rounded-full animate-pulse-glow" />
        
        {/* Gift box */}
        <div className="relative bg-gradient-to-br from-secondary to-accent p-12 rounded-3xl glow-box-gold animate-float">
          <div className="text-center space-y-4">
            <Gift className="w-24 h-24 mx-auto text-primary animate-pulse" />
            <h3 className="text-3xl font-cursive glow-gold">
              Your Sweet Choice!
            </h3>
            <p className="text-xl font-cursive text-primary">
              {chocolateType.charAt(0).toUpperCase() + chocolateType.slice(1)} Chocolate
            </p>
            <div className="flex justify-center gap-4 mt-6">
              <Heart className="text-accent fill-accent animate-pulse" size={32} />
              <Sparkles className="text-secondary animate-pulse" size={32} style={{ animationDelay: '0.5s' }} />
              <Heart className="text-accent fill-accent animate-pulse" size={32} style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>

        {/* Sparkle particles */}
        <div className="absolute -top-8 -left-8 w-4 h-4 bg-secondary rounded-full animate-sparkle" />
        <div className="absolute -top-4 -right-8 w-3 h-3 bg-accent rounded-full animate-sparkle" style={{ animationDelay: '0.3s' }} />
        <div className="absolute -bottom-8 -left-4 w-3 h-3 bg-secondary rounded-full animate-sparkle" style={{ animationDelay: '0.6s' }} />
        <div className="absolute -bottom-4 -right-8 w-4 h-4 bg-accent rounded-full animate-sparkle" style={{ animationDelay: '0.9s' }} />
      </div>
    </div>
  );
}
