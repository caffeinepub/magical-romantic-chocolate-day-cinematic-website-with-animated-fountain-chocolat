import { useEffect, useRef } from 'react';

interface HeartBurstProps {
  x: number;
  y: number;
}

export default function HeartBurst({ x, y }: HeartBurstProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      size: number;
      rotation: number;
      rotationSpeed: number;
    }> = [];

    // Create burst particles
    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12;
      const speed = Math.random() * 3 + 2;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        size: Math.random() * 15 + 10,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2
      });
    }

    const drawHeart = (x: number, y: number, size: number, rotation: number, alpha: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.scale(size / 20, size / 20);

      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 20);
      gradient.addColorStop(0, `rgba(255, 182, 193, ${alpha})`);
      gradient.addColorStop(1, `rgba(255, 105, 180, ${alpha * 0.5})`);

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.moveTo(0, 5);
      ctx.bezierCurveTo(-10, -5, -20, 0, 0, 20);
      ctx.bezierCurveTo(20, 0, 10, -5, 0, 5);
      ctx.fill();

      ctx.restore();
    };

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let allDead = true;
      particles.forEach(p => {
        if (p.life > 0) {
          allDead = false;
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.2;
          p.life -= 0.02;
          p.rotation += p.rotationSpeed;

          drawHeart(p.x, p.y, p.size, p.rotation, p.life);
        }
      });

      if (!allDead) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [x, y]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
    />
  );
}
