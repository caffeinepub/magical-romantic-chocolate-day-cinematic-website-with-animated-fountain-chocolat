import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import LoveCardModal from './LoveCardModal';
import HeartBurst from '../Particles/HeartBurst';

interface ChocolateItem {
  type: string;
  name: string;
  emoji: string;
  color: string;
  history: string;
}

const CHOCOLATES: ChocolateItem[] = [
  {
    type: 'dark',
    name: 'for My Bebuuuu 🖤',
    emoji: '🍫',
    color: 'from-[#4a2f18] to-[#654321]',
    history: 'Dark chocolate, with its rich and intense flavor, has been cherished since ancient Mesoamerican civilizations. The Aztecs believed it was a gift from the gods, consumed in sacred rituals. Today, it\'s known for its deep, sophisticated taste and health benefits, containing powerful antioxidants that protect the heart.'
  },
  {
    type: 'milk',
    name: 'for My Jaanuuuu🤎',
    emoji: '🍫',
    color: 'from-[#8b5a2b] to-[#a0522d]',
    history: 'Milk chocolate was invented in 1875 by Swiss chocolatier Daniel Peter, who added condensed milk to chocolate. This innovation created the smooth, creamy texture we love today. It quickly became the world\'s most popular chocolate variety, beloved for its sweet, comforting taste that melts on the tongue.'
  },
  {
    type: 'white',
    name: 'for My Cutieeeeee 💕',
    emoji: '🤍',
    color: 'from-[#f5ebdc] to-[#fffaf0]',
    history: 'White chocolate was created by Nestlé in Switzerland in the 1930s. Made from cocoa butter, milk, and sugar, it contains no cocoa solids, giving it a pure, sweet, and creamy flavor. Its delicate ivory color and smooth texture make it a symbol of elegance and purity in the chocolate world.'
  },
  {
    type: 'hazelnut',
    name: 'for My Sweetuuu sona😘',
    emoji: '🌰',
    color: 'from-[#a07850] to-[#cd853f]',
    history: 'Hazelnut chocolate combines the rich taste of chocolate with the nutty crunch of roasted hazelnuts. This pairing became famous in Italy during World War II when cocoa was scarce, and chocolatiers mixed hazelnuts to extend their supply. The result was a delicious innovation that became a timeless classic.'
  }
];

interface ChocolateLoveGalleryProps {
  onChocolateSelect: (type: string) => void;
  selectedChocolate: string | null;
}

export default function ChocolateLoveGallery({ onChocolateSelect, selectedChocolate }: ChocolateLoveGalleryProps) {
  const [selectedItem, setSelectedItem] = useState<ChocolateItem | null>(null);
  const [burstPosition, setBurstPosition] = useState<{ x: number; y: number } | null>(null);

  const handleCardClick = (item: ChocolateItem, event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setBurstPosition({
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    });
    setTimeout(() => setBurstPosition(null), 1000);
    
    setSelectedItem(item);
    onChocolateSelect(item.type);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-cursive text-center mb-4 glow-gold">
        Chocolate Love Gallery
      </h2>
      <p className="text-center text-foreground/80 mb-12 text-lg">
        Each chocolate carries a special name, just for you
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {CHOCOLATES.map((item) => (
          <Card
            key={item.type}
            className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-gradient-to-br ${item.color} border-2 ${
              selectedChocolate === item.type ? 'border-secondary glow-box-gold' : 'border-primary/30'
            }`}
            onClick={(e) => handleCardClick(item, e)}
          >
            <CardContent className="p-6 text-center">
              <div className="text-6xl mb-4 animate-float">{item.emoji}</div>
              <h3 className="text-xl font-semibold text-white mb-2 font-cursive">
                {item.type.charAt(0).toUpperCase() + item.type.slice(1)} Chocolate
              </h3>
              <p className="text-white/90 text-lg font-cursive glow-pink">
                {item.name}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {selectedItem && (
        <LoveCardModal
          isOpen={!!selectedItem}
          onClose={() => setSelectedItem(null)}
          chocolate={selectedItem}
        />
      )}

      {burstPosition && <HeartBurst x={burstPosition.x} y={burstPosition.y} />}
    </div>
  );
}
