import React, { useEffect, useRef, useContext } from 'react';
import { ThemeContext } from '../../context/ThemeContext';

/**
 * Builds an offscreen 6-branch crystalline snowflake sprite (matching the
 * crisp geometric crystal structure) for fast 60fps canvas rendering.
 */
const createCrystalSprite = (strokeColor, glowColor) => {
  const size = 64;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const octx = off.getContext('2d');
  if (!octx) return off;

  const cx = size / 2;
  const cy = size / 2;
  const armLen = 22;

  octx.translate(cx, cy);
  octx.strokeStyle = strokeColor;
  octx.lineCap = 'round';
  octx.lineJoin = 'round';
  octx.shadowColor = glowColor;
  octx.shadowBlur = 4;

  // Inner hexagon ring
  octx.beginPath();
  octx.lineWidth = 2.1;
  for (let i = 0; i < 6; i += 1) {
    const a = (i * Math.PI) / 3;
    const hx = Math.cos(a) * 5.2;
    const hy = Math.sin(a) * 5.2;
    if (i === 0) octx.moveTo(hx, hy);
    else octx.lineTo(hx, hy);
  }
  octx.closePath();
  octx.stroke();

  // 6 crystalline arms with V-shaped side branches
  for (let i = 0; i < 6; i += 1) {
    octx.save();
    octx.rotate((i * Math.PI) / 3);

    // Main stem
    octx.beginPath();
    octx.lineWidth = 2.3;
    octx.moveTo(5, 0);
    octx.lineTo(armLen, 0);
    octx.stroke();

    // Inner branch pair
    octx.beginPath();
    octx.lineWidth = 1.9;
    octx.moveTo(11.5, 0);
    octx.lineTo(15.5, -4.5);
    octx.moveTo(11.5, 0);
    octx.lineTo(15.5, 4.5);
    octx.stroke();

    // Outer branch pair
    octx.beginPath();
    octx.lineWidth = 1.7;
    octx.moveTo(16.5, 0);
    octx.lineTo(20.2, -3.6);
    octx.moveTo(16.5, 0);
    octx.lineTo(20.2, 3.6);
    octx.stroke();

    octx.restore();
  }

  return off;
};

/**
 * Smooth, hardware-accelerated canvas snowfall combining real rotating
 * 6-branch crystalline snowflakes, fine snow powder, and soft bokeh flakes.
 */
const SnowfallCanvas = ({
  enabled = true,
  density = 'normal', // 'subtle' | 'normal' | 'festive'
  className = 'fixed inset-0 pointer-events-none z-[40]',
}) => {
  const canvasRef = useRef(null);
  const { theme } = useContext(ThemeContext) || { theme: 'light' };

  useEffect(() => {
    if (!enabled) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const darkCrystal = createCrystalSprite(
      'rgba(236, 246, 255, 0.96)',
      'rgba(125, 211, 252, 0.55)'
    );
    const lightCrystal = createCrystalSprite(
      'rgba(56, 125, 206, 0.9)',
      'rgba(30, 64, 175, 0.25)'
    );

    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const isMobile = width < 640;
    const densityFactor =
      density === 'subtle' ? 0.55 : density === 'festive' ? 1.3 : 1;
    const baseCount = isMobile
      ? Math.min(54, Math.max(28, Math.floor((width * height) / 14000)))
      : Math.min(115, Math.max(48, Math.floor((width * height) / 15500)));
    const count = Math.floor(baseCount * densityFactor);

    const createFlake = (randomY = false) => {
      const roll = Math.random();
      // 'powder' (small crisp dot), 'crystal' (real 6-branch snowflake), 'bokeh' (soft glow)
      const kind = roll < 0.48 ? 'powder' : roll < 0.86 ? 'crystal' : 'bokeh';

      if (kind === 'crystal') {
        const size = isMobile
          ? 10 + Math.random() * 8
          : 12 + Math.random() * 11;
        return {
          kind,
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -20 - Math.random() * 40,
          size,
          vy: 0.55 + Math.random() * 0.65,
          vx: (Math.random() - 0.5) * 0.25,
          swayAmp: 0.45 + Math.random() * 0.45,
          swayFreq: 0.008 + Math.random() * 0.01,
          phase: Math.random() * Math.PI * 2,
          angle: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 0.016,
          alpha: 0.5 + Math.random() * 0.4,
        };
      }

      if (kind === 'bokeh') {
        return {
          kind,
          x: Math.random() * width,
          y: randomY ? Math.random() * height : -16 - Math.random() * 30,
          r: 2.6 + Math.random() * 2.0,
          vy: 0.8 + Math.random() * 0.75,
          vx: (Math.random() - 0.5) * 0.25,
          swayAmp: 0.7,
          swayFreq: 0.01 + Math.random() * 0.01,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.22 + Math.random() * 0.25,
        };
      }

      return {
        kind: 'powder',
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -10 - Math.random() * 30,
        r: 1.0 + Math.random() * 1.4,
        vy: 0.4 + Math.random() * 0.55,
        vx: (Math.random() - 0.5) * 0.2,
        swayAmp: 0.3,
        swayFreq: 0.009 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.4,
      };
    };

    const flakes = Array.from({ length: count }, () => createFlake(true));

    let tick = 0;
    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const isDark =
        theme === 'dark' ||
        document.documentElement.classList.contains('dark');
      const crystalSprite = isDark ? darkCrystal : lightCrystal;

      for (let i = 0; i < flakes.length; i += 1) {
        const f = flakes[i];
        f.y += f.vy;
        f.x += f.vx + Math.sin(tick * f.swayFreq + f.phase) * f.swayAmp;

        if (f.y > height + 24) {
          flakes[i] = createFlake(false);
          continue;
        }
        if (f.x > width + 24) f.x = -20;
        if (f.x < -24) f.x = width + 20;

        if (f.kind === 'crystal') {
          f.angle += f.spin;
          ctx.save();
          ctx.globalAlpha = isDark ? f.alpha : Math.min(0.95, f.alpha + 0.25);
          ctx.translate(f.x, f.y);
          ctx.rotate(f.angle);
          ctx.drawImage(crystalSprite, -f.size / 2, -f.size / 2, f.size, f.size);
          ctx.restore();
        } else if (f.kind === 'bokeh') {
          ctx.beginPath();
          const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.7);
          if (isDark) {
            grad.addColorStop(0, `rgba(255, 255, 255, ${f.alpha})`);
            grad.addColorStop(1, 'rgba(255, 255, 255, 0)');
          } else {
            grad.addColorStop(0, `rgba(96, 165, 250, ${Math.min(0.75, f.alpha + 0.3)})`);
            grad.addColorStop(0.65, `rgba(147, 197, 253, ${Math.min(0.4, f.alpha)})`);
            grad.addColorStop(1, 'rgba(147, 197, 253, 0)');
          }
          ctx.fillStyle = grad;
          ctx.arc(f.x, f.y, f.r * 1.7, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.fillStyle = isDark
            ? `rgba(245, 249, 255, ${f.alpha})`
            : `rgba(79, 143, 219, ${Math.min(0.8, f.alpha + 0.2)})`;
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      if (animationFrameId) window.cancelAnimationFrame(animationFrameId);
    };
  }, [enabled, density, theme]);

  if (!enabled) return null;

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

export default SnowfallCanvas;
