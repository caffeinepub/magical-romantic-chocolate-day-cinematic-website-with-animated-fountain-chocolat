import { Heart } from 'lucide-react';

export default function ChocolateFooter() {
  return (
    <footer className="relative py-12 px-4 mt-20 bg-gradient-to-t from-primary/40 to-transparent">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6 flex justify-center gap-3">
          <Heart className="text-accent fill-accent animate-pulse" size={32} />
          <Heart className="text-secondary fill-secondary animate-pulse" size={32} style={{ animationDelay: '0.5s' }} />
          <Heart className="text-accent fill-accent animate-pulse" size={32} style={{ animationDelay: '1s' }} />
        </div>

        <p className="text-3xl md:text-4xl font-cursive glow-gold mb-8">
          Forever yours, flowing endlessly like chocolate 💋
        </p>

        <div className="border-t border-secondary/30 pt-6 mt-6">
          <p className="text-foreground/60 text-sm">
            © 2026. Built with <Heart className="inline w-4 h-4 fill-accent text-accent" /> using{' '}
            <a
              href="https://caffeine.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="text-secondary hover:text-secondary/80 transition-colors underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
