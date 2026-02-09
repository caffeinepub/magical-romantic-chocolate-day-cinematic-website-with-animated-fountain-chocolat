import { useEffect, useRef } from 'react';
import { usePerformanceMode } from '../../hooks/usePerformanceMode';
import ChocolateSplashFX from './ChocolateSplashFX';

const CHOCOLATE_TYPES = [
  { name: 'dark', color: { r: 74, g: 47, b: 24 }, glossy: { r: 139, g: 90, b: 43 } },
  { name: 'milk', color: { r: 139, g: 90, b: 43 }, glossy: { r: 210, g: 180, b: 140 } },
  { name: 'white', color: { r: 245, g: 235, b: 220 }, glossy: { r: 255, g: 250, b: 240 } },
  { name: 'caramel', color: { r: 193, g: 154, b: 107 }, glossy: { r: 222, g: 184, b: 135 } },
  { name: 'hazelnut', color: { r: 160, g: 120, b: 80 }, glossy: { r: 205, g: 170, b: 125 } }
];

export default function ChocolateRainLayer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const splashesRef = useRef<Array<{ x: number; y: number; type: typeof CHOCOLATE_TYPES[0] }>>([]);
  const animationRef = useRef<number | undefined>(undefined);
  const { isLowPerformance } = usePerformanceMode();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Rain drops
    const drops: Array<{
      x: number;
      y: number;
      speed: number;
      size: number;
      type: typeof CHOCOLATE_TYPES[0];
    }> = [];

    const maxDrops = isLowPerformance ? 30 : 80;

    // Create initial drops
    for (let i = 0; i < maxDrops / 2; i++) {
      drops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: Math.random() * 1 + 0.5,
        size: Math.random() * 4 + 2,
        type: CHOCOLATE_TYPES[Math.floor(Math.random() * CHOCOLATE_TYPES.length)]
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Add new drops
      if (drops.length < maxDrops && Math.random() < 0.3) {
        drops.push({
          x: Math.random() * canvas.width,
          y: -10,
          speed: Math.random() * 1 + 0.5,
          size: Math.random() * 4 + 2,
          type: CHOCOLATE_TYPES[Math.floor(Math.random() * CHOCOLATE_TYPES.length)]
        });
      }

      // Update and draw drops
      for (let i = drops.length - 1; i >= 0; i--) {
        const drop = drops[i];
        drop.y += drop.speed;

        // Draw drop with glossy effect
        const gradient = ctx.createRadialGradient(
          drop.x,
          drop.y,
          0,
          drop.x,
          drop.y,
          drop.size
        );
        gradient.addColorStop(0, `rgba(${drop.type.glossy.r}, ${drop.type.glossy.g}, ${drop.type.glossy.b}, 0.9)`);
        gradient.addColorStop(0.7, `rgba(${drop.type.color.r}, ${drop.type.color.g}, ${drop.type.color.b}, 0.8)`);
        gradient.addColorStop(1, `rgba(${drop.type.color.r}, ${drop.type.color.g}, ${drop.type.color.b}, 0.3)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(drop.x, drop.y, drop.size, drop.size * 1.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Highlight
        ctx.fillStyle = `rgba(255, 255, 255, 0.4)`;
        ctx.beginPath();
        ctx.arc(drop.x - drop.size * 0.3, drop.y - drop.size * 0.5, drop.size * 0.3, 0, Math.PI * 2);
        ctx.fill();

        // Remove if off screen and create splash
        if (drop.y > canvas.height) {
          splashesRef.current.push({ x: drop.x, y: canvas.height - 50, type: drop.type });
          drops.splice(i, 1);
        }
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current !== undefined) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [isLowPerformance]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-20"
        style={{ mixBlendMode: 'screen' }}
      />
      <ChocolateSplashFX splashes={splashesRef.current} />
    </>
  );
}
