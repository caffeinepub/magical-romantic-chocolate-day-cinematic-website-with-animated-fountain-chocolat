import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose
} from '@/components/ui/dialog';
import { Heart, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ChocolateItem {
  type: string;
  name: string;
  emoji: string;
  color: string;
  history: string;
}

interface LoveCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  chocolate: ChocolateItem;
}

export default function LoveCardModal({ isOpen, onClose, chocolate }: LoveCardModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-gradient-to-br from-primary/90 to-primary/70 border-secondary glow-box-gold backdrop-blur-sm">
        <DialogHeader>
          <DialogTitle className="text-4xl font-cursive text-center glow-gold flex items-center justify-center gap-3">
            <Heart className="fill-accent text-accent animate-pulse" size={32} />
            {chocolate.emoji} {chocolate.type.charAt(0).toUpperCase() + chocolate.type.slice(1)} Chocolate
            <Heart className="fill-accent text-accent animate-pulse" size={32} />
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 py-6">
          <div className="text-center">
            <p className="text-3xl font-cursive glow-pink text-secondary mb-4">
              {chocolate.name}
            </p>
          </div>

          <div className="bg-card/50 rounded-2xl p-6 glow-box-pink">
            <h3 className="text-xl font-semibold mb-3 text-secondary">A Sweet History</h3>
            <DialogDescription className="text-foreground/90 leading-relaxed text-base">
              {chocolate.history}
            </DialogDescription>
          </div>

          <div className="bg-gradient-to-r from-accent/20 to-secondary/20 rounded-2xl p-6 text-center">
            <p className="text-xl font-cursive italic text-foreground glow-pink">
              "Like this chocolate, I melt whenever you come close."
            </p>
          </div>
        </div>

        <DialogClose asChild>
          <Button
            variant="secondary"
            className="w-full mt-4 text-lg py-6 rounded-full"
            onClick={onClose}
          >
            <X className="mr-2" size={20} />
            Close with Love
          </Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
