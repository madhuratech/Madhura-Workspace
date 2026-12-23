import React, { useId } from 'react';

/**
 * Organic, sculpted snow drift cap that sits naturally along the top edge
 * of a card or container, with subtle ice-crystal glints.
 */
const SnowCap = ({
  variant = 'wide', // 'wide' | 'card' | 'compact'
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');

  const paths = {
    wide: {
      viewBox: '0 0 600 44',
      main: 'M 4,42 C 2,26 16,14 44,12 C 74,10 92,22 118,22 C 146,22 162,10 212,9 C 266,8 292,13 338,11 C 384,9 418,4 468,7 C 514,10 546,6 574,12 C 592,16 598,28 596,42 C 562,40 520,42 470,41 C 412,40 358,42 300,41 C 242,40 184,42 128,41 C 74,40 32,42 4,42 Z',
      rim: 'M 14,24 C 34,14 68,13 94,20 C 118,26 142,21 174,14 C 218,8 278,12 326,12 C 378,12 422,6 472,9 C 516,12 552,8 584,18',
      glints: [
        { x: 185, y: 15, r: 1.6 },
        { x: 446, y: 11, r: 1.8 },
      ],
    },
    card: {
      viewBox: '0 0 400 36',
      main: 'M 4,34 C 2,21 14,11 38,10 C 68,9 84,19 112,18 C 142,17 166,7 210,8 C 254,9 282,15 318,10 C 350,5 382,10 396,24 C 398,29 397,32 395,34 C 348,32 292,34 234,33 C 176,32 114,34 58,33 C 32,33 16,34 4,34 Z',
      rim: 'M 12,20 C 30,11 58,10 86,16 C 116,22 146,12 204,10 C 256,8 286,16 322,12 C 352,8 378,12 390,22',
      glints: [
        { x: 192, y: 13, r: 1.5 },
        { x: 342, y: 12, r: 1.4 },
      ],
    },
    compact: {
      viewBox: '0 0 280 28',
      main: 'M 4,26 C 2,16 14,8 34,8 C 58,8 74,15 98,14 C 124,13 144,5 182,6 C 216,7 248,6 270,14 C 277,17 278,22 276,26 C 232,24 176,26 122,25 C 72,24 30,26 4,26 Z',
      rim: 'M 12,15 C 28,9 52,9 74,13 C 102,17 134,8 178,8 C 214,8 244,8 268,15',
      glints: [{ x: 176, y: 10, r: 1.3 }],
    },
  };

  const shape = paths[variant] || paths.wide;

  return (
    <div
      className={`pointer-events-none select-none w-full overflow-visible leading-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox={shape.viewBox}
        preserveAspectRatio="none"
        className="w-full h-full block overflow-visible drop-shadow-[0_3px_6px_rgba(30,64,120,0.18)] dark:drop-shadow-[0_4px_10px_rgba(0,0,0,0.48)]"
      >
        <defs>
          <linearGradient id={`snowGrad-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#eff5fc" />
            <stop offset="100%" stopColor="#cee0f4" />
          </linearGradient>
          <filter id={`snowGrain-${uid}`} x="-2%" y="-5%" width="104%" height="115%">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="2" result="noise" />
            <feColorMatrix
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.045 0"
              in="noise"
              result="softNoise"
            />
            <feComposite in="softNoise" in2="SourceGraphic" operator="atop" />
          </filter>
        </defs>

        <path
          d={shape.main}
          fill={`url(#snowGrad-${uid})`}
          filter={`url(#snowGrain-${uid})`}
        />
        <path
          d={shape.rim}
          fill="none"
          stroke="rgba(255,255,255,0.92)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {shape.glints.map((g, idx) => (
          <circle
            key={idx}
            cx={g.x}
            cy={g.y}
            r={g.r}
            fill="rgba(255,255,255,0.95)"
          />
        ))}
      </svg>
    </div>
  );
};

export default SnowCap;
