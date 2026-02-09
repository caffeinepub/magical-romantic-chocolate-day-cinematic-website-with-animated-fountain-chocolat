import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, Heart } from 'lucide-react';

interface Chocolate {
  name: string;
  image: string;
  country: string;
  history: string;
  message: string;
}

interface PremiumChocolateCardProps {
  chocolate: Chocolate;
}

export default function PremiumChocolateCard({ chocolate }: PremiumChocolateCardProps) {
  return (
    <Card className="overflow-hidden bg-card/80 backdrop-blur-sm border-primary/30 hover:border-secondary transition-all duration-300 hover:scale-105 glow-box-gold">
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-primary/20 to-primary/40">
        <img
          src={chocolate.image}
          alt={chocolate.name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
      </div>

      <CardHeader>
        <CardTitle className="text-2xl font-cursive glow-gold flex items-center justify-between">
          {chocolate.name}
          <Badge variant="secondary" className="ml-2 flex items-center gap-1">
            <MapPin size={14} />
            {chocolate.country}
          </Badge>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <h4 className="text-sm font-semibold text-secondary mb-2">History</h4>
          <p className="text-sm text-foreground/80 leading-relaxed">
            {chocolate.history}
          </p>
        </div>

        <div className="bg-gradient-to-r from-accent/10 to-secondary/10 rounded-xl p-4 border border-accent/20">
          <div className="flex items-start gap-2">
            <Heart className="text-accent fill-accent flex-shrink-0 mt-1" size={18} />
            <p className="text-sm italic text-foreground/90 font-cursive">
              {chocolate.message}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
