import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  tint: string;
}

export const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize, { passive: true });

    const count = Math.min(48, Math.max(24, Math.floor((width * height) / 36000)));
    const palette = [
      '244, 114, 182', // soft rose pink
      '167, 139, 250', // muted lavender
      '226, 232, 240', // soft white-grey
    ];

    const particles: Particle[] = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.6 + 0.55,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.38 + 0.12,
      tint: palette[i % palette.length],
    }));

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.tint}, ${p.alpha})`;
        ctx.fill();
      }
    };

    if (prefersReduced) {
      drawStatic();
      return () => window.removeEventListener('resize', handleResize);
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.tint}, ${p.alpha})`;
        ctx.fill();
      }

      // Faint constellation links between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(244, 114, 182, ${(1 - dist / 120) * 0.055})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animationId = window.requestAnimationFrame(animate);
    };

    animationId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Slowly drifting subtle rose pink & lavender ambient orbs */}
      <div
        className="orb-one absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(244, 114, 182, 0.14) 0%, transparent 70%)' }}
      />
      <div
        className="orb-two absolute top-[28%] -right-40 h-[36rem] w-[36rem] rounded-full blur-[130px]"
        style={{ background: 'radial-gradient(circle, rgba(167, 139, 250, 0.12) 0%, transparent 70%)' }}
      />
      <div
        className="orb-three absolute bottom-[-10rem] left-[28%] h-[30rem] w-[30rem] rounded-full blur-[125px]"
        style={{ background: 'radial-gradient(circle, rgba(244, 114, 182, 0.09) 0%, rgba(167, 139, 250, 0.06) 45%, transparent 72%)' }}
      />

      {/* Fine grid & delicate noise texture */}
      <div className="ambient-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_80%)]" />
      <div className="ambient-noise absolute inset-0" />

      {/* Lightweight floating particles */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
};
