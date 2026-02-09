import { useEffect, useRef } from 'react';
import { usePerformanceMode } from '../../hooks/usePerformanceMode';

interface AmbientOverlayProps {
  isRainActive: boolean;
}

export default function AmbientOverlay({ isRainActive }: AmbientOverlayProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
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

    // Floating particles
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      type: 'heart' | 'sparkle';
      rotation: number;
      rotationSpeed: number;
    }> = [];

    const maxParticles = isLowPerformance ? 15 : 40;
    const intensity = isRainActive ? 1.5 : 1;

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 15 + 10,
        type: Math.random() > 0.5 ? 'heart' : 'sparkle',
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02
      });
    }

    const drawHeart = (x: number, y: number, size: number, rotation: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.scale(size / 20, size / 20);

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 20);
      gradient.addColorStop(0, `rgba(255, 182, 193, ${alpha})`);
      gradient.addColorStop(1, `rgba(255, 105, 180, ${alpha * 0.3})`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(0, 5);
      ctx.bezierCurveTo(-10, -5, -20, 0, 0, 20);
      ctx.bezierCurveTo(20, 0, 10, -5, 0, 5);
      ctx.fill();

      ctx.restore();
    };

    const drawSparkle = (x: number, y: number, size: number, rotation: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
      gradient.addColorStop(0, `rgba(255, 215, 0, ${alpha})`);
      gradient.addColorStop(0.5, `rgba(255, 223, 128, ${alpha * 0.6})`);
      gradient.addColorStop(1, `rgba(255, 215, 0, 0)`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const angle = (Math.PI / 2) * i;
        const x1 = Math.cos(angle) * size;
        const y1 = Math.sin(angle) * size;
        const x2 = Math.cos(angle + Math.PI / 4) * (size * 0.3);
        const y2 = Math.sin(angle + Math.PI / 4) * (size * 0.3);
        
        if (i === 0) ctx.moveTo(x1, y1);
        else ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
      }
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        p.x += p.vx * intensity;
        p.y += p.vy * intensity;
        p.rotation += p.rotationSpeed;

        // Wrap around screen
        if (p.x < -50) p.x = canvas.width + 50;
        if (p.x > canvas.width + 50) p.x = -50;
        if (p.y < -50) p.y = canvas.height + 50;
        if (p.y > canvas.height + 50) p.y = -50;

        const alpha = 0.3 + Math.sin(Date.now() * 0.001 + p.x) * 0.2;

        if (p.type === 'heart') {
          drawHeart(p.x, p.y, p.size, p.rotation, alpha);
        } else {
          drawSparkle(p.x, p.y, p.size, p.rotation, alpha);
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      if (animationRef.current !== undefined) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, [isRainActive, isLowPerformance]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-5"
      style={{ opacity: 0.6 }}
    />
  );
}
