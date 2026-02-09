import { useEffect, useRef } from 'react';

interface Splash {
  x: number;
  y: number;
  type: {
    color: { r: number; g: number; b: number };
    glossy: { r: number; g: number; b: number };
  };
}

interface ChocolateSplashFXProps {
  splashes: Splash[];
}

export default function ChocolateSplashFX({ splashes }: ChocolateSplashFXProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeSplashesRef = useRef<Array<Splash & { life: number; particles: Array<{ x: number; y: number; vx: number; vy: number }> }>>([]);
  const animationRef = useRef<number | undefined>(undefined);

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

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Add new splashes
      while (splashes.length > 0) {
        const splash = splashes.shift()!;
        const particles: Array<{ x: number; y: number; vx: number; vy: number }> = [];
        for (let i = 0; i < 8; i++) {
          const angle = (Math.PI * 2 * i) / 8;
          particles.push({
            x: splash.x,
            y: splash.y,
            vx: Math.cos(angle) * (Math.random() * 2 + 1),
            vy: Math.sin(angle) * (Math.random() * 2 + 1) - 2
          });
        }
        activeSplashesRef.current.push({ ...splash, life: 1, particles });
      }

      // Update and draw active splashes
      for (let i = activeSplashesRef.current.length - 1; i >= 0; i--) {
        const splash = activeSplashesRef.current[i];
        splash.life -= 0.02;

        if (splash.life <= 0) {
          activeSplashesRef.current.splice(i, 1);
          continue;
        }

        splash.particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.2;

          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 3);
          gradient.addColorStop(0, `rgba(${splash.type.glossy.r}, ${splash.type.glossy.g}, ${splash.type.glossy.b}, ${splash.life})`);
          gradient.addColorStop(1, `rgba(${splash.type.color.r}, ${splash.type.color.g}, ${splash.type.color.b}, ${splash.life * 0.5})`);

          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
          ctx.fill();
        });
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
  }, [splashes]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-21"
    />
  );
}
