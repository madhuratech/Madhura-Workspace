import React, { useEffect, useRef, useState, useContext } from 'react';
import { Snowflake } from 'lucide-react';
import { ThemeContext } from '../context/ThemeContext';
import SnowfallCanvas from './winter/SnowfallCanvas';

const LogoIntro = ({ onClose, autoDismissAfter = 5000 }) => {
  const [fadeState, setFadeState] = useState('in'); // 'in' | 'visible' | 'out'
  const logoRef = useRef(null);
  const containerRef = useRef(null);
  const { winterMode } = useContext(ThemeContext) || { winterMode: true };

  const isNewYearWindow = (() => {
    const now = new Date();
    return now.getMonth() === 0 && now.getDate() <= 15;
  })();

  useEffect(() => {
    // Fade in quickly
    const fInTimer = setTimeout(() => setFadeState('visible'), 50);

    let dismissTimer;
    if (autoDismissAfter) {
      dismissTimer = setTimeout(() => {
        handleDismiss();
      }, autoDismissAfter);
    }

    return () => {
      clearTimeout(fInTimer);
      if (dismissTimer) clearTimeout(dismissTimer);
    };
  }, [autoDismissAfter]);

  const handleDismiss = () => {
    setFadeState('out');
    setTimeout(() => {
      if (onClose) onClose();
    }, 450);
  };

  const handlePointerMove = (e) => {
    if (!logoRef.current) return;
    const { clientX, clientY } = e;
    const w = window.innerWidth;
    const h = window.innerHeight;
    const rotY = ((clientX / w) - 0.5) * 16;
    const rotX = ((clientY / h) - 0.5) * -12;
    logoRef.current.style.transform = `rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
  };

  const handlePointerLeave = () => {
    if (!logoRef.current) return;
    logoRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
  };

  return (
    <div
      ref={containerRef}
      onClick={handleDismiss}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-500 cursor-pointer ${
        fadeState === 'out' ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
      }`}
      style={{
        background: winterMode
          ? 'radial-gradient(ellipse at 50% 38%, var(--intro-winter-bg1, var(--intro-bg1, #ffffff)), var(--intro-winter-bg2, var(--intro-bg2, #e9edf6)))'
          : 'radial-gradient(ellipse at 50% 42%, var(--intro-bg1, #ffffff), var(--intro-bg2, #e9edf6))',
        fontFamily: "'Quicksand', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
      }}
    >
      {/* Scope styles for 3D Logo intro */}
      <style>{`
        :root {
          --intro-bg1: #ffffff;
          --intro-bg2: #e9edf6;
          --intro-winter-bg1: #f5f9ff;
          --intro-winter-bg2: #dbe8f8;
          --intro-navy: #212d52;
          --intro-gold: #ffc61c;
          --intro-tag: #5b6075;
          --intro-sh: rgba(33,45,82,0.22);
        }
        .dark {
          --intro-bg1: #171f3b;
          --intro-bg2: #080b16;
          --intro-winter-bg1: #131d36;
          --intro-winter-bg2: #070b14;
          --intro-navy: #f2f5ff;
          --intro-tag: #a9b0cc;
          --intro-sh: rgba(0,0,0,0.55);
        }
        @media (prefers-color-scheme: dark) {
          :root:not(.light) {
            --intro-bg1: #171f3b;
            --intro-bg2: #080b16;
            --intro-winter-bg1: #131d36;
            --intro-winter-bg2: #070b14;
            --intro-navy: #f2f5ff;
            --intro-tag: #a9b0cc;
            --intro-sh: rgba(0,0,0,0.55);
          }
        }

        /* Scaled down to elegant, compact proportions */
        .intro-stage {
          perspective: 1400px;
          width: min(82vw, 420px);
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .intro-logo {
          position: relative;
          width: 100%;
          aspect-ratio: 400 / 105;
          transform-style: preserve-3d;
          container-type: inline-size;
          transition: transform 0.15s ease-out;
        }

        .intro-ly, .intro-emb {
          position: absolute;
          inset: 0;
          transform-style: preserve-3d;
          opacity: 0;
        }

        .intro-ly svg {
          width: 100%;
          height: 100%;
          display: block;
          overflow: visible;
        }

        .intro-nv { fill: var(--intro-navy); }
        .intro-gd { fill: var(--intro-gold); }

        .intro-emb {
          transform-origin: 13% 52%;
        }
        .intro-emb .intro-ly {
          opacity: 1;
        }

        .intro-disc svg {
          filter: drop-shadow(0 1.2cqw 1.6cqw rgba(255,198,28,0.38));
        }

        .intro-wave {
          transform: translateZ(14px);
        }
        .intro-wave path {
          fill: none;
          stroke: #212d52;
          stroke-width: 4.6;
          stroke-linecap: round;
          stroke-linejoin: round;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
        }
        .intro-wave circle {
          fill: #212d52;
          transform-box: fill-box;
          transform-origin: center;
          transform: scale(0);
        }

        .intro-sw {
          transform-origin: 0 50%;
        }
        .intro-sw line {
          stroke: var(--intro-gold);
          stroke-width: 3;
          stroke-linecap: round;
        }

        .intro-l0 { transform-origin: 36% 50%; }
        .intro-l1 { transform-origin: 47% 50%; }
        .intro-hook { transform-origin: 60% 50%; }
        .intro-l3 { transform-origin: 69% 50%; }
        .intro-l4 { transform-origin: 83% 50%; }
        .intro-l6 { transform-origin: 97% 50%; }

        .intro-tag {
          position: absolute;
          right: 1%;
          top: 68%;
          font-weight: 600;
          font-size: 2.55cqw;
          letter-spacing: 0.07em;
          color: var(--intro-tag);
          white-space: nowrap;
          opacity: 0;
        }

        .intro-ring {
          position: absolute;
          left: 13%;
          top: 52%;
          width: 24%;
          aspect-ratio: 1;
          margin: -12% 0 0 -12%;
          border-radius: 50%;
          border: 2px solid var(--intro-gold);
          opacity: 0;
        }

        .intro-floor {
          position: absolute;
          left: 8%;
          right: 8%;
          bottom: -14%;
          height: 8%;
          border-radius: 50%;
          background: radial-gradient(ellipse, var(--intro-sh), transparent 70%);
          opacity: 0;
          transform: scale(0.6);
        }

        .intro-logo.play .intro-floor { animation: introFloor 1.6s ease-out 2.6s forwards; }
        .intro-logo.play .intro-ring { animation: introRing 1.3s ease-out 2.05s forwards; }
        .intro-logo.play .intro-emb {
          animation: introEmb 2.1s cubic-bezier(0.16, 0.84, 0.24, 1) 0.2s forwards, introFloat 5s ease-in-out 3.2s infinite;
        }
        .intro-logo.play .intro-wave path { animation: introDraw 1.2s cubic-bezier(0.5, 0, 0.3, 1) 1.5s forwards; }
        .intro-logo.play .intro-wave circle { animation: introPop 0.6s cubic-bezier(0.3, 1.9, 0.5, 1) 2.55s forwards; }
        .intro-logo.play .intro-l0,
        .intro-logo.play .intro-l1,
        .intro-logo.play .intro-hook,
        .intro-logo.play .intro-l3,
        .intro-logo.play .intro-l4,
        .intro-logo.play .intro-l6 {
          animation: introLetter 1.1s cubic-bezier(0.2, 0.9, 0.25, 1.08) forwards;
        }
        .intro-logo.play .intro-l0 { animation-delay: 2.2s; }
        .intro-logo.play .intro-l1 { animation-delay: 2.33s; }
        .intro-logo.play .intro-hook { animation-delay: 2.46s; }
        .intro-logo.play .intro-l3 { animation-delay: 2.59s; }
        .intro-logo.play .intro-l4 { animation-delay: 2.72s; }
        .intro-logo.play .intro-l6 { animation-delay: 2.85s; }
        .intro-logo.play .intro-sw { animation: introWipe 1s cubic-bezier(0.3, 0.7, 0.2, 1) 3.3s forwards; }
        .intro-logo.play .intro-tag { animation: introTag 1.1s ease-out 3.75s forwards; }

        @keyframes introEmb {
          0% { opacity: 0; transform: translateZ(-1400px) translateX(-25%) rotateY(-720deg) rotateX(30deg) scale(0.3); }
          45% { opacity: 1; }
          100% { opacity: 1; transform: none; }
        }
        @keyframes introFloat {
          0%, 100% { transform: translateY(0) rotateY(-6deg); }
          50% { transform: translateY(-1.6%) rotateY(6deg); }
        }
        @keyframes introDraw { to { stroke-dashoffset: 0; } }
        @keyframes introPop { to { transform: scale(1); } }
        @keyframes introRing {
          0% { opacity: 0.8; transform: scale(0.7); }
          100% { opacity: 0; transform: scale(1.6); }
        }
        @keyframes introLetter {
          0% { opacity: 0; transform: translate3d(0, 35%, -800px) rotateX(-95deg); }
          100% { opacity: 1; transform: none; }
        }
        @keyframes introWipe {
          from { opacity: 1; clip-path: inset(-10% 100% -10% 0); }
          to { opacity: 1; clip-path: inset(-10% -2% -10% 0); }
        }
        @keyframes introTag {
          from { opacity: 0; transform: translateY(40%); filter: blur(4px); }
          to { opacity: 1; transform: none; filter: none; }
        }
        @keyframes introFloor { to { opacity: 1; transform: scale(1); } }

        @media (prefers-reduced-motion: reduce) {
          .intro-logo.play * {
            animation-duration: 0.01s !important;
            animation-delay: 0s !important;
          }
        }

        .intro-holiday-pill {
          opacity: 0;
          animation: introTag 1.1s ease-out 3.85s forwards;
        }
      `}</style>

      {winterMode && (
        <>
          <SnowfallCanvas
            enabled={true}
            density="festive"
            className="absolute inset-0 pointer-events-none z-0"
          />
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full blur-3xl opacity-45 dark:opacity-30"
            style={{
              background:
                'radial-gradient(circle, rgba(147,197,253,0.45) 0%, rgba(255,202,34,0.18) 55%, transparent 75%)',
            }}
          />
        </>
      )}

      {/* 3D Stage */}
      <div className="intro-stage">
        <div ref={logoRef} className="intro-logo play" id="logo">
          <div className="intro-floor"></div>
          <div className="intro-ring"></div>
          
          {/* 3D Emblem with Gold Disc and Wave */}
          <div className="intro-emb">
            <div className="intro-ly intro-disc">
              <svg viewBox="0 0 400 105">
                <circle cx="53.5" cy="54" r="47.7" fill="#ffc61c" />
              </svg>
            </div>
            <div className="intro-ly intro-wave">
              <svg viewBox="0 0 400 105">
                <path
                  pathLength="1"
                  d="M15.50 63.84 L16.50 62.84 L17.50 61.43 L18.50 59.71 L19.50 57.74 L20.50 55.60 L21.50 53.30 L22.50 51.10 L23.50 49.18 L24.50 47.79 L25.50 46.83 L26.50 46.28 L27.50 46.17 L28.50 46.57 L29.50 47.42 L30.50 48.76 L31.50 50.39 L32.50 52.31 L33.50 54.44 L34.50 56.67 L35.50 59.01 L36.50 61.29 L37.50 63.49 L38.50 65.54 L39.50 67.37 L40.50 68.98 L41.50 70.39 L42.50 71.51 L43.50 72.37 L44.50 72.89 L45.50 73.07 L46.50 72.81 L47.50 72.20 L48.50 71.25 L49.50 69.92 L50.50 68.35 L51.50 66.41 L52.50 64.24 L53.50 61.83 L54.50 59.18 L55.50 56.46 L56.50 53.73 L57.50 50.96 L58.50 48.36 L59.50 45.73 L60.50 43.27 L61.50 40.95 L62.50 38.93 L63.50 37.35 L64.50 36.26 L65.50 35.63 L66.50 35.58 L67.50 36.12 L68.50 37.23 L69.50 38.86 L70.50 41.07 L71.50 43.78 L72.50 46.72 L73.50 49.73 L74.50 52.71 L75.50 55.64 L76.50 58.43 L77.50 61.04 L78.50 63.45 L79.50 65.54 L80.50 67.25 L81.50 68.48"
                />
                <circle cx="85.5" cy="52" r="3.1" />
              </svg>
            </div>
          </div>

          {/* Letter 'M' */}
          <div className="intro-ly intro-l0">
            <svg viewBox="0 0 400 105">
              <path
                className="intro-nv"
                d="M117.66 66.10C116.98 65.95 115.65 65.06 115.28 64.51C114.53 63.38 114.57 64.17 114.52 48.44C114.50 40.53 114.52 33.76 114.57 33.38C114.69 32.38 115.07 32.05 116.20 31.95C118.08 31.79 119.88 31.09 121.58 29.86C123.26 28.65 123.50 29.03 123.50 32.92C123.50 36.34 123.60 36.46 125.33 35.01C125.80 34.62 126.64 33.97 127.19 33.57C127.74 33.17 128.38 32.69 128.62 32.50C130.22 31.29 132.36 30.13 133.58 29.82C134.01 29.71 134.70 29.46 135.12 29.26C136.47 28.62 140.80 28.39 142.12 28.88C143.85 29.53 145.46 31.19 146.45 33.34C147.27 35.13 147.30 35.18 147.54 35.23C147.66 35.25 148.05 35.04 148.41 34.76C148.77 34.48 149.39 34.00 149.78 33.69C151.79 32.11 155.11 30.13 156.21 29.86C156.54 29.78 157.23 29.53 157.75 29.30C159.78 28.42 164.28 28.36 165.71 29.20C167.03 29.97 168.56 31.79 169.18 33.34C169.34 33.74 169.59 34.33 169.74 34.65C170.02 35.27 170.32 37.14 170.52 39.56C170.59 40.39 170.68 45.96 170.73 51.94C170.81 62.81 170.81 62.81 171.19 63.56C171.47 64.12 171.75 64.45 172.28 64.85C173.07 65.44 173.13 65.59 172.74 65.95C172.37 66.28 165.90 66.38 164.83 66.07C164.01 65.83 162.92 65.13 162.46 64.53C161.66 63.48 161.69 64.05 161.69 49.44C161.69 36.19 161.69 36.19 161.33 35.16C160.48 32.73 158.89 32.09 155.75 32.93C153.66 33.49 151.78 34.40 149.42 35.97C148.17 36.81 147.81 37.25 147.84 37.94C147.86 38.21 147.90 43.81 147.93 50.38C147.97 56.94 148.03 62.55 148.07 62.83C148.16 63.50 148.76 64.40 149.45 64.90C150.16 65.41 150.20 65.81 149.57 66.07C148.96 66.32 142.69 66.33 141.86 66.08C140.55 65.69 139.41 64.62 138.97 63.36C138.86 63.05 138.80 59.28 138.75 49.19C138.68 33.83 138.74 34.90 137.81 33.68C136.20 31.56 131.54 32.59 126.38 36.19C125.89 36.53 125.28 36.94 125.03 37.09C124.32 37.51 123.53 38.54 123.44 39.16C123.40 39.45 123.38 44.78 123.40 51.00L123.44 62.31 L123.88 63.25C124.17 63.85 124.51 64.34 124.82 64.60C125.09 64.83 125.44 65.12 125.60 65.25C125.96 65.56 125.81 65.91 125.23 66.11C124.74 66.28 118.43 66.28 117.66 66.10Z"
              />
            </svg>
          </div>

          {/* Letter 'a' */}
          <div className="intro-ly intro-l1">
            <svg viewBox="0 0 400 105">
              <path
                className="intro-nv"
                d="M183.96 66.13C182.89 65.99 180.60 65.31 179.93 64.93C178.81 64.29 176.88 62.07 176.88 61.42C176.88 61.33 176.69 60.70 176.47 60.03C175.93 58.38 175.90 56.71 176.40 55.19C176.58 54.64 176.77 53.99 176.82 53.75C177.01 52.73 178.14 50.99 179.44 49.69C180.60 48.52 182.42 47.17 183.23 46.86C183.41 46.79 183.82 46.57 184.14 46.37C184.45 46.17 185.02 45.90 185.39 45.77C185.77 45.64 186.30 45.42 186.57 45.28C186.84 45.14 187.54 44.94 188.13 44.83C188.72 44.72 189.55 44.49 189.97 44.32C190.53 44.09 191.24 43.95 192.65 43.81C193.70 43.70 194.67 43.58 194.80 43.54C195.13 43.44 196.29 42.70 196.49 42.45C196.73 42.16 196.60 37.92 196.32 36.62C196.20 36.11 196.01 35.09 195.88 34.36C195.56 32.46 194.64 30.84 193.66 30.42C193.08 30.17 191.67 30.21 191.06 30.48C189.62 31.14 188.37 33.19 187.68 36.06C186.92 39.22 187.16 38.83 185.47 39.69C184.67 40.10 183.80 40.61 183.53 40.83C182.64 41.56 182.11 41.49 181.87 40.61C181.66 39.83 181.89 37.45 182.25 36.75C182.41 36.45 182.63 35.90 182.76 35.53C183.39 33.71 186.09 30.63 187.62 29.97C187.80 29.90 188.42 29.62 189.00 29.36C190.31 28.77 191.24 28.63 193.69 28.63C195.84 28.63 197.28 28.85 198.03 29.28C198.33 29.45 198.83 29.68 199.15 29.80C201.59 30.70 204.63 34.35 205.26 37.12C205.38 37.63 205.44 41.03 205.49 50.25C205.56 62.69 205.56 62.69 205.86 63.25C206.30 64.08 206.70 64.55 207.26 64.94C207.61 65.19 207.75 65.37 207.72 65.55C207.65 66.09 207.29 66.13 203.31 66.10C199.06 66.06 199.07 66.06 197.64 64.83C196.68 64.02 196.00 63.99 194.59 64.70C194.19 64.91 193.45 65.11 192.57 65.25C191.81 65.37 190.88 65.56 190.50 65.67C189.11 66.07 185.51 66.32 183.96 66.13ZM192.05 63.81C192.91 63.69 193.60 63.52 193.98 63.32C194.31 63.16 194.91 62.93 195.31 62.83C196.68 62.47 196.56 63.37 196.60 53.60C196.64 43.38 196.77 44.10 195.00 44.95C190.12 47.29 187.94 49.52 186.79 53.38C185.67 57.14 186.47 61.27 188.69 63.23C189.60 64.02 190.02 64.10 192.05 63.81Z"
              />
            </svg>
          </div>

          {/* Letter 'd' (Golden Hook) */}
          <div className="intro-ly intro-hook">
            <svg viewBox="0 0 400 105">
              <path
                className="intro-gd"
                d="M232.94 77.36C232.46 77.31 231.42 77.20 230.64 77.13C229.52 77.03 229.06 76.93 228.39 76.63C227.94 76.43 227.31 76.20 227.00 76.12C226.69 76.04 226.16 75.82 225.81 75.63C225.47 75.44 225.05 75.24 224.88 75.19C224.39 75.05 221.65 73.27 220.22 72.17C215.23 68.33 211.88 60.43 212.32 53.56C212.44 51.72 213.07 48.13 213.42 47.28C213.59 46.89 213.81 46.28 213.91 45.94C214.86 42.76 217.05 39.21 219.74 36.48C221.20 35.00 221.56 34.77 222.19 34.93C222.61 35.03 222.68 35.42 222.50 36.70C222.33 37.91 222.39 38.88 222.75 40.50C222.88 41.08 223.04 42.01 223.12 42.55C223.20 43.17 223.41 43.89 223.69 44.50C223.93 45.03 224.12 45.55 224.12 45.66C224.12 46.16 225.64 48.70 227.16 50.77C229.12 53.42 229.11 53.42 228.82 53.82C228.57 54.16 227.82 54.10 226.44 53.63C225.18 53.20 222.40 52.62 221.59 52.63C219.18 52.64 218.50 55.16 219.82 59.19C221.77 65.14 225.86 68.96 231.54 70.14C237.11 71.30 242.14 69.66 246.39 65.29C248.54 63.09 250.49 59.23 250.76 56.65C251.04 53.99 250.81 49.65 250.31 48.22C250.15 47.76 249.93 46.93 249.81 46.38C249.70 45.82 249.45 45.02 249.26 44.59C249.06 44.16 248.84 43.51 248.76 43.13C248.68 42.76 248.51 42.27 248.37 42.05C248.23 41.83 247.98 41.24 247.81 40.75C247.65 40.26 247.40 39.68 247.27 39.46C247.14 39.24 246.94 38.78 246.82 38.42C246.71 38.07 246.45 37.52 246.25 37.20C246.04 36.88 245.88 36.58 245.88 36.53C245.88 36.42 244.69 33.95 244.42 33.50C244.32 33.33 244.10 32.88 243.93 32.50C243.76 32.12 243.53 31.67 243.43 31.50C243.32 31.33 243.12 30.93 242.98 30.62C242.73 30.07 242.57 29.71 241.47 27.38C241.16 26.72 240.61 25.54 240.24 24.75C239.88 23.96 239.43 23.03 239.24 22.69C239.05 22.34 238.86 21.92 238.81 21.75C238.76 21.58 238.51 20.99 238.25 20.44C238.00 19.89 237.55 18.90 237.25 18.25C236.96 17.60 236.31 16.16 235.81 15.06C233.99 11.11 233.75 10.12 234.59 10.12C234.85 10.13 235.75 11.17 236.20 11.98C237.04 13.51 237.58 14.46 237.83 14.81C238.31 15.52 238.96 16.56 239.19 17.00C239.31 17.24 240.17 18.59 241.10 20.00C242.04 21.41 242.91 22.76 243.05 23.00C243.20 23.24 243.73 24.00 244.24 24.69C244.75 25.38 245.74 26.70 246.43 27.62C247.61 29.22 248.05 29.78 250.00 32.26C250.45 32.83 251.39 34.06 252.10 34.99C252.81 35.92 253.96 37.44 254.66 38.36C258.79 43.79 260.64 46.51 261.82 48.91C262.19 49.65 262.60 50.41 262.73 50.60C262.86 50.78 263.07 51.22 263.19 51.56C263.32 51.91 263.54 52.41 263.70 52.69C263.85 52.96 264.06 53.47 264.16 53.82C264.26 54.17 264.49 54.73 264.67 55.07C264.85 55.41 265.08 56.08 265.19 56.55C265.30 57.02 265.50 57.64 265.64 57.91C265.79 58.19 266.01 59.01 266.14 59.74C266.27 60.47 266.49 61.43 266.63 61.88C267.03 63.17 267.10 64.77 266.77 65.11C266.41 65.47 266.05 65.44 265.24 65.01C262.17 63.38 261.85 63.25 260.61 63.17C258.00 63.00 256.63 63.83 254.05 67.12C251.83 69.98 250.88 70.97 248.98 72.46C247.25 73.82 245.59 74.89 244.74 75.19C244.44 75.30 243.97 75.52 243.69 75.68C243.41 75.85 242.82 76.07 242.38 76.19C241.94 76.30 241.37 76.50 241.11 76.64C239.95 77.23 235.29 77.64 232.94 77.36Z"
              />
            </svg>
          </div>

          {/* Letter 'h' */}
          <div className="intro-ly intro-l3">
            <svg viewBox="0 0 400 105">
              <path
                className="intro-nv"
                d="M287.36 65.95C286.04 65.48 285.03 64.55 284.67 63.48C284.46 62.86 284.44 61.84 284.38 49.25C284.31 35.69 284.31 35.69 284.02 34.83C283.28 32.62 281.34 31.92 278.44 32.80C277.19 33.18 274.94 34.20 273.50 35.03C272.66 35.51 272.24 35.79 270.49 37.04C270.22 37.23 269.80 37.65 269.56 37.96L269.12 38.54 L269.12 45.67C269.12 53.35 269.11 53.44 268.50 53.44C268.30 53.44 268.14 53.33 268.04 53.12C267.70 52.44 267.20 51.41 267.01 51.00C266.78 50.51 265.40 47.79 264.82 46.69C264.60 46.27 264.28 45.73 264.12 45.48C263.95 45.23 263.71 44.87 263.59 44.67C263.47 44.47 263.16 43.99 262.90 43.60C260.02 39.20 260.23 39.59 260.10 38.40C259.86 36.24 260.03 11.48 260.28 11.09C260.61 10.59 261.02 10.44 262.81 10.13C264.71 9.80 265.92 9.29 267.25 8.25C268.20 7.51 268.65 7.44 268.93 7.99C269.10 8.32 269.12 10.01 269.12 21.88C269.12 30.95 269.17 35.47 269.25 35.63C269.47 36.04 269.83 35.91 270.78 35.05C272.97 33.06 277.28 30.30 278.87 29.88C279.18 29.79 279.74 29.57 280.12 29.38C282.02 28.42 285.14 28.19 287.57 28.82C289.56 29.34 291.56 31.61 292.27 34.16C292.40 34.64 292.60 35.20 292.71 35.41C293.25 36.47 293.28 37.05 293.36 50.26L293.44 62.82 L293.99 63.67C294.29 64.13 294.78 64.69 295.09 64.91C295.71 65.35 295.76 65.71 295.25 65.96C294.80 66.19 288.00 66.18 287.36 65.95Z"
              />
            </svg>
          </div>

          {/* Letter 'u' */}
          <div className="intro-ly intro-l4">
            <svg viewBox="0 0 400 105">
              <path
                className="intro-nv"
                d="M307.81 66.17C304.13 65.61 301.87 63.07 300.73 58.23C300.33 56.56 300.33 56.56 300.28 44.94C300.25 36.88 300.27 33.17 300.37 32.86C300.56 32.20 300.96 32.00 302.35 31.86C303.94 31.70 305.67 31.03 307.15 30.00C308.37 29.16 308.65 29.10 308.97 29.59C309.17 29.91 309.19 30.82 309.25 44.62L309.31 59.31 L309.89 60.31C310.60 61.56 311.14 61.89 312.61 61.97C314.38 62.07 316.27 61.58 318.31 60.48C318.59 60.33 319.15 60.03 319.56 59.81C320.54 59.29 321.73 58.56 322.05 58.28C322.20 58.15 322.55 57.89 322.85 57.71C323.67 57.19 324.39 56.48 324.58 56.04C324.72 55.71 324.75 53.54 324.75 44.41C324.75 37.23 324.80 33.02 324.88 32.73C325.06 32.07 325.25 31.97 326.55 31.86C328.09 31.73 329.75 31.10 331.34 30.04C332.62 29.19 333.05 29.08 333.45 29.51C333.68 29.77 333.69 30.12 333.71 38.72C333.73 43.64 333.77 47.74 333.80 47.83C333.88 48.04 334.47 48.04 334.82 47.84C334.97 47.76 336.00 46.87 337.12 45.88C338.23 44.88 339.36 43.92 339.62 43.75C341.78 42.29 341.68 42.60 341.75 37.31C341.83 31.73 341.69 32.08 343.88 31.87C345.37 31.73 346.94 31.11 348.51 30.05C350.48 28.72 350.83 28.99 350.86 31.88C350.88 34.07 351.07 34.19 352.61 33.03C353.46 32.39 354.76 31.51 356.46 30.44C357.01 30.09 357.68 29.81 359.75 29.05C361.24 28.51 362.01 28.71 362.19 29.68C362.41 30.85 361.85 31.71 360.96 31.55C359.45 31.27 356.82 31.80 355.72 32.61C355.43 32.82 354.57 33.46 353.81 34.01C352.29 35.13 351.32 36.01 351.05 36.53C350.90 36.81 350.88 38.83 350.88 49.60C350.88 64.48 350.76 63.18 352.21 64.59C353.77 66.11 353.29 66.31 348.32 66.22C344.33 66.14 343.54 65.87 342.43 64.20C341.79 63.24 341.75 62.56 341.76 53.02C341.77 44.49 341.76 44.38 341.29 44.38C341.06 44.38 340.48 44.85 336.10 48.59C335.12 49.44 333.91 50.45 333.43 50.84C332.16 51.87 328.25 55.15 327.05 56.19C326.50 56.67 325.74 57.29 325.38 57.56C325.01 57.84 324.45 58.29 324.12 58.56C322.86 59.62 322.20 60.13 320.38 61.46C320.07 61.69 319.53 62.05 319.19 62.26C318.84 62.47 318.23 62.87 317.81 63.13C314.77 65.11 310.11 66.52 307.81 66.17ZM327.49 65.95C325.62 65.29 324.87 64.16 324.78 61.88C324.68 59.39 324.67 59.41 327.81 56.81C328.56 56.19 329.85 55.11 330.68 54.40C332.21 53.09 332.52 52.91 333.06 53.05C333.66 53.20 333.68 53.38 333.75 58.31C333.82 63.66 333.77 63.43 335.09 64.70C335.93 65.51 335.98 65.73 335.42 65.98C334.96 66.19 328.09 66.17 327.49 65.95Z"
              />
            </svg>
          </div>

          {/* Letter 'r' and 'a' */}
          <div className="intro-ly intro-l6">
            <svg viewBox="0 0 400 105">
              <path
                className="intro-nv"
                d="M371.21 66.11C368.21 65.75 365.30 64.02 364.74 62.28C364.66 62.02 364.49 61.64 364.36 61.43C363.49 59.98 363.44 55.35 364.28 53.69C364.42 53.42 364.63 52.90 364.76 52.54C365.22 51.18 367.47 48.69 369.09 47.73C371.01 46.58 372.13 45.99 372.75 45.81C373.13 45.69 373.67 45.46 373.95 45.30C374.24 45.13 374.91 44.91 375.45 44.82C375.99 44.72 376.80 44.50 377.25 44.33C378.00 44.05 379.00 43.89 381.33 43.68C382.33 43.59 383.43 43.04 383.72 42.49C383.90 42.15 383.84 38.57 383.62 36.11C383.37 33.42 382.34 31.08 381.12 30.47C380.48 30.15 379.02 30.17 378.34 30.52C376.76 31.32 375.48 33.58 374.93 36.53C374.47 38.95 374.51 38.89 372.81 39.70C372.03 40.07 371.24 40.51 371.04 40.67C370.19 41.38 369.56 41.53 369.18 41.11C368.84 40.74 368.88 38.94 369.25 37.92C369.40 37.52 369.63 36.80 369.77 36.34C370.47 33.96 373.33 30.59 375.27 29.86C375.61 29.73 376.22 29.46 376.61 29.26C378.29 28.41 383.45 28.34 385.05 29.15C385.32 29.29 385.97 29.58 386.51 29.81C388.11 30.48 390.37 32.51 391.22 34.03C391.99 35.40 392.13 35.73 392.58 37.16L393.03 38.64 L393.05 50.73C393.06 64.64 392.94 63.37 394.39 64.75C395.75 66.05 395.48 66.15 390.63 66.10C386.46 66.06 386.13 65.98 384.91 64.78C384.21 64.09 383.39 64.04 382.17 64.61C381.38 64.99 380.62 65.18 379.31 65.32C378.90 65.37 378.34 65.49 378.06 65.59C376.79 66.04 372.98 66.33 371.21 66.11ZM379.39 63.81C380.14 63.70 381.00 63.47 381.48 63.26C381.94 63.07 382.53 62.87 382.79 62.82C383.87 62.63 383.88 62.50 383.87 52.14C383.86 44.24 383.82 43.99 382.76 44.74C382.56 44.89 382.16 45.09 381.88 45.19C379.16 46.14 376.04 48.95 374.85 51.50C372.76 56.00 373.78 62.36 376.81 63.76C377.42 64.05 377.78 64.05 379.39 63.81ZM362.75 32.27C361.99 31.86 361.82 31.50 361.81 30.31C361.81 28.87 361.99 28.68 363.35 28.70C365.54 28.74 367.54 29.97 367.14 31.03C366.98 31.46 366.82 31.54 365.97 31.64C365.58 31.68 364.89 31.90 364.45 32.11C363.51 32.56 363.33 32.58 362.75 32.27Z"
              />
            </svg>
          </div>

          {/* Underline Sweep */}
          <div className="intro-ly intro-sw">
            <svg viewBox="0 0 400 105">
              <line x1="116" y1="79.5" x2="213" y2="79.5" />
            </svg>
          </div>

          {/* Tagline */}
          <div className="intro-tag">Technologies Pvt. Ltd.</div>
        </div>
      </div>

      {winterMode && (
        <div className="intro-holiday-pill relative z-10 mt-8 sm:mt-10 mx-4 max-w-[90vw] flex items-center justify-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full border border-sky-300/40 dark:border-sky-400/20 bg-white/70 dark:bg-white/5 backdrop-blur-md shadow-sm">
          <Snowflake size={13} className="text-sky-500 dark:text-sky-300 shrink-0 animate-spin" style={{ animationDuration: '9s' }} />
          <span className="text-[11px] sm:text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-200 truncate">
            {isNewYearWindow
              ? "Happy New Year • Season's Greetings"
              : 'Happy Holidays • Warm New Year Wishes'}
          </span>
        </div>
      )}
    </div>
  );
};

export default LogoIntro;
