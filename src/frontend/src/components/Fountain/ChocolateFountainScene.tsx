import { useEffect, useRef } from 'react';
import { usePerformanceMode } from '../../hooks/usePerformanceMode';

export default function ChocolateFountainScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | undefined>(undefined);
  const { isLowPerformance } = usePerformanceMode();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const updateSize = () => {
      const container = canvas.parentElement;
      if (container) {
        canvas.width = Math.min(container.clientWidth, 800);
        canvas.height = Math.min(600, window.innerHeight * 0.6);
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    // Fountain particles
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      life: number;
    }> = [];

    const maxParticles = isLowPerformance ? 50 : 150;
    const fountainX = canvas.width / 2;
    const fountainY = canvas.height * 0.7;

    // Animation loop
    const animate = () => {
      ctx.fillStyle = 'rgba(37, 25, 20, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Create new particles
      if (particles.length < maxParticles) {
        for (let i = 0; i < (isLowPerformance ? 1 : 3); i++) {
          particles.push({
            x: fountainX + (Math.random() - 0.5) * 40,
            y: fountainY,
            vx: (Math.random() - 0.5) * 2,
            vy: -Math.random() * 8 - 4,
            size: Math.random() * 6 + 3,
            life: 1
          });
        }
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        // Physics
        p.vy += 0.2; // gravity
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.01;

        // Draw particle with glossy effect
        if (p.life > 0) {
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          gradient.addColorStop(0, `rgba(139, 90, 43, ${p.life})`);
          gradient.addColorStop(0.5, `rgba(101, 67, 33, ${p.life * 0.8})`);
          gradient.addColorStop(1, `rgba(74, 47, 24, ${p.life * 0.3})`);
          
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();

          // Glossy highlight
          ctx.fillStyle = `rgba(210, 180, 140, ${p.life * 0.6})`;
          ctx.beginPath();
          ctx.arc(p.x - p.size * 0.3, p.y - p.size * 0.3, p.size * 0.4, 0, Math.PI * 2);
          ctx.fill();
        } else {
          particles.splice(i, 1);
        }
      }

      // Draw fountain base
      const baseGradient = ctx.createLinearGradient(
        fountainX - 60,
        fountainY,
        fountainX + 60,
        fountainY + 40
      );
      baseGradient.addColorStop(0, 'rgba(139, 90, 43, 0.8)');
      baseGradient.addColorStop(0.5, 'rgba(101, 67, 33, 0.9)');
      baseGradient.addColorStop(1, 'rgba(139, 90, 43, 0.8)');
      
      ctx.fillStyle = baseGradient;
      ctx.beginPath();
      ctx.ellipse(fountainX, fountainY + 20, 60, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // Ripple effect
      const time = Date.now() * 0.003;
      for (let i = 0; i < 3; i++) {
        const rippleRadius = 40 + Math.sin(time + i) * 10;
        ctx.strokeStyle = `rgba(210, 180, 140, ${0.3 - i * 0.1})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(fountainX, fountainY + 20, rippleRadius, rippleRadius * 0.3, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current !== undefined) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', updateSize);
    };
  }, [isLowPerformance]);

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl md:text-5xl font-cursive text-center mb-8 glow-gold">
        The Grand Chocolate Fountain
      </h2>
      <div className="relative rounded-3xl overflow-hidden glow-box-gold bg-gradient-to-b from-primary/20 to-primary/40 p-4">
        <canvas
          ref={canvasRef}
          className="w-full h-auto rounded-2xl"
          style={{ maxHeight: '600px' }}
        />
        <p className="text-center mt-4 text-foreground/80 italic">
          Watch the chocolate flow endlessly, just like my love for you
        </p>
      </div>
    </div>
  );
}
