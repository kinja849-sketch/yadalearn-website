import React, { useState } from 'react';

interface BrandMarkProps {
  className?: string;
  size?: 'header' | 'footer';
  accentColor?: string;
}

interface BalloonPieceSpec {
  index: number;
  label: string;
  src: string;
  x: number;
  y: number;
  w: number;
  h: number;
  tiltDir: 1 | -1;
  hitPath: string;
}

const LOCKUP_W = 1280;
const LOCKUP_H = 319;

const FOOTER_BALLOON_PIECES: BalloonPieceSpec[] = [
  {
    index: 0,
    label: 'Logo',
    src: '/assets/img/balloon-pieces/piece-0-emblem.webp',
    x: 4,
    y: 4,
    w: 399,
    h: 299,
    tiltDir: -1,
    hitPath:
      'M 2,279 L 15,271 L 23,245 L 31,237 L 39,232 L 47,194 L 55,188 L 63,185 L 71,184 L 79,99 L 87,63 L 95,50 L 103,43 L 111,41 L 119,31 L 127,26 L 135,22 L 143,20 L 151,17 L 159,14 L 167,9 L 175,5 L 183,2 L 191,0 L 199,0 L 207,0 L 215,1 L 223,3 L 231,6 L 239,11 L 247,15 L 255,19 L 263,21 L 271,24 L 279,28 L 287,34 L 295,41 L 303,44 L 311,52 L 319,69 L 327,183 L 335,184 L 343,185 L 351,188 L 359,196 L 367,232 L 375,237 L 383,247 L 391,273 L 404,282 L 404,301 L 391,302 L 383,303 L 375,303 L 367,302 L 359,301 L 351,300 L 343,299 L 335,297 L 327,296 L 319,294 L 311,293 L 303,292 L 295,290 L 287,289 L 279,288 L 271,287 L 263,285 L 255,284 L 247,283 L 239,287 L 231,296 L 223,301 L 215,304 L 207,306 L 199,306 L 191,305 L 183,302 L 175,298 L 167,290 L 159,283 L 151,284 L 143,285 L 135,286 L 127,288 L 119,289 L 111,290 L 103,292 L 95,293 L 87,294 L 79,296 L 71,297 L 63,298 L 55,300 L 47,301 L 39,302 L 31,303 L 23,303 L 15,302 L 2,300 Z',
  },
  {
    index: 1,
    label: 'Y',
    src: '/assets/img/balloon-pieces/piece-1-y.webp',
    x: 348,
    y: 19,
    w: 181,
    h: 292,
    tiltDir: 1,
    hitPath:
      'M 346,22 L 359,20 L 367,25 L 375,31 L 383,41 L 391,42 L 399,46 L 407,56 L 415,68 L 423,82 L 431,86 L 439,86 L 447,85 L 455,71 L 463,57 L 471,47 L 479,41 L 487,38 L 495,18 L 503,18 L 511,16 L 519,15 L 530,15 L 530,53 L 519,61 L 511,71 L 503,88 L 495,101 L 487,114 L 479,125 L 471,158 L 463,161 L 455,243 L 447,302 L 439,313 L 431,274 L 423,247 L 415,237 L 407,173 L 399,169 L 391,124 L 383,110 L 375,98 L 367,84 L 359,61 L 346,54 Z',
  },
  {
    index: 2,
    label: 'a',
    src: '/assets/img/balloon-pieces/piece-2-a1.webp',
    x: 469,
    y: 109,
    w: 102,
    h: 191,
    tiltDir: -1,
    hitPath:
      'M 467,128 L 480,118 L 488,112 L 496,109 L 504,106 L 512,106 L 520,106 L 528,106 L 536,108 L 544,111 L 552,117 L 560,126 L 572,145 L 572,250 L 560,278 L 552,293 L 544,296 L 536,303 L 528,301 L 520,251 L 512,252 L 504,252 L 496,251 L 488,248 L 480,244 L 467,235 Z',
  },
  {
    index: 3,
    label: 'd',
    src: '/assets/img/balloon-pieces/piece-3-d.webp',
    x: 569,
    y: 45,
    w: 129,
    h: 212,
    tiltDir: 1,
    hitPath:
      'M 567,138 L 580,124 L 588,116 L 596,111 L 604,109 L 612,109 L 620,109 L 628,45 L 636,41 L 644,41 L 652,42 L 660,48 L 668,55 L 676,53 L 684,53 L 692,52 L 699,56 L 699,68 L 692,76 L 684,83 L 676,86 L 668,242 L 660,259 L 652,260 L 644,260 L 636,247 L 628,252 L 620,254 L 612,254 L 604,254 L 596,251 L 588,247 L 580,241 L 567,229 Z',
  },
  {
    index: 4,
    label: 'a',
    src: '/assets/img/balloon-pieces/piece-4-a2.webp',
    x: 673,
    y: 105,
    w: 102,
    h: 145,
    tiltDir: -1,
    hitPath:
      'M 671,120 L 684,112 L 692,107 L 700,104 L 708,102 L 716,101 L 724,101 L 732,102 L 740,103 L 748,107 L 756,112 L 764,121 L 776,136 L 776,247 L 764,253 L 756,251 L 748,250 L 740,245 L 732,248 L 724,251 L 716,253 L 708,253 L 700,252 L 692,250 L 684,246 L 671,239 Z',
  },
  {
    index: 5,
    label: 'L',
    src: '/assets/img/balloon-pieces/piece-5-l.webp',
    x: 764,
    y: 5,
    w: 134,
    h: 298,
    tiltDir: 1,
    hitPath:
      'M 762,1 L 775,1 L 783,5 L 791,6 L 799,10 L 807,19 L 815,32 L 823,35 L 831,211 L 839,212 L 847,212 L 855,213 L 863,215 L 871,231 L 879,233 L 887,236 L 899,244 L 899,304 L 887,306 L 879,301 L 871,293 L 863,273 L 855,271 L 847,261 L 839,260 L 831,260 L 823,259 L 815,258 L 807,257 L 799,256 L 791,261 L 783,258 L 775,58 L 762,38 Z',
  },
  {
    index: 6,
    label: 'e',
    src: '/assets/img/balloon-pieces/piece-6-e.webp',
    x: 849,
    y: 106,
    w: 112,
    h: 141,
    tiltDir: -1,
    hitPath:
      'M 847,148 L 860,141 L 868,123 L 876,115 L 884,109 L 892,105 L 900,103 L 908,102 L 916,102 L 924,103 L 932,105 L 940,109 L 948,116 L 962,130 L 962,229 L 948,238 L 940,243 L 932,247 L 924,249 L 916,250 L 908,250 L 900,249 L 892,247 L 884,248 L 876,239 L 868,237 L 860,215 L 847,189 Z',
  },
  {
    index: 7,
    label: 'a',
    src: '/assets/img/balloon-pieces/piece-7-a3.webp',
    x: 961,
    y: 107,
    w: 100,
    h: 193,
    tiltDir: 1,
    hitPath:
      'M 959,127 L 972,116 L 980,110 L 988,106 L 996,104 L 1004,103 L 1012,103 L 1020,104 L 1028,106 L 1036,110 L 1044,115 L 1052,125 L 1062,148 L 1062,252 L 1052,257 L 1044,303 L 1036,284 L 1028,241 L 1020,245 L 1012,276 L 1004,276 L 996,273 L 988,271 L 980,270 L 972,241 L 959,232 Z',
  },
  {
    index: 8,
    label: 'r',
    src: '/assets/img/balloon-pieces/piece-8-r.webp',
    x: 1067,
    y: 99,
    w: 91,
    h: 215,
    tiltDir: -1,
    hitPath:
      'M 1065,110 L 1078,95 L 1086,95 L 1094,102 L 1102,99 L 1110,99 L 1118,104 L 1126,102 L 1134,102 L 1142,102 L 1150,105 L 1159,105 L 1159,152 L 1150,143 L 1142,148 L 1134,149 L 1126,162 L 1118,165 L 1110,169 L 1102,246 L 1094,312 L 1086,317 L 1078,286 L 1065,248 Z',
  },
  {
    index: 9,
    label: 'n',
    src: '/assets/img/balloon-pieces/piece-9-n.webp',
    x: 1158,
    y: 97,
    w: 118,
    h: 218,
    tiltDir: 1,
    hitPath:
      'M 1156,96 L 1169,93 L 1177,93 L 1185,105 L 1193,110 L 1201,108 L 1209,104 L 1217,102 L 1225,102 L 1233,102 L 1241,104 L 1249,107 L 1257,112 L 1265,122 L 1277,146 L 1277,249 L 1265,286 L 1257,318 L 1249,318 L 1241,307 L 1233,254 L 1225,160 L 1217,148 L 1209,151 L 1201,243 L 1193,253 L 1185,266 L 1177,266 L 1169,266 L 1156,249 Z',
  },
];

/**
 * Official 3D twisted-balloon YadaLearn emblem & wordmark lockup
 * (`/assets/img/yadalearn-balloon-lockup.webp`), placed unboxed on the page.
 * Footer variant splits into independent emblem + letter pieces so each floats individually on hover.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  size = 'header',
}) => {
  const [hoveredPiece, setHoveredPiece] = useState<number | null>(null);

  if (size === 'footer') {
    return (
      <div
        role="img"
        aria-label="YadaLearn"
        onMouseLeave={() => setHoveredPiece(null)}
        className={`relative select-none w-full max-w-[21rem] sm:max-w-[29rem] lg:max-w-[40rem] xl:max-w-[46rem] aspect-[1280/319] shrink-0 overflow-visible ${className}`}
      >
        {FOOTER_BALLOON_PIECES.map((piece) => {
          const isFloating = hoveredPiece === piece.index;
          return (
            <div
              key={piece.index}
              data-floating={isFloating ? 'true' : 'false'}
              data-tilt={piece.tiltDir}
              style={{
                left: `${(piece.x / LOCKUP_W) * 100}%`,
                top: `${(piece.y / LOCKUP_H) * 100}%`,
                width: `${(piece.w / LOCKUP_W) * 100}%`,
                height: `${(piece.h / LOCKUP_H) * 100}%`,
              }}
              className={`absolute pointer-events-none footer-balloon-piece ${
                isFloating ? 'z-20' : 'z-10'
              }`}
            >
              <img
                src={piece.src}
                alt=""
                draggable={false}
                className="w-full h-full block object-contain footer-balloon-letter-img"
              />
            </div>
          );
        })}

        {/* Stationary pixel-contoured SVG hit areas so hovering moves smoothly letter-by-letter without jitter */}
        <svg
          viewBox={`0 0 ${LOCKUP_W} ${LOCKUP_H}`}
          className="absolute inset-0 w-full h-full z-30 overflow-visible"
          aria-hidden="true"
        >
          {FOOTER_BALLOON_PIECES.map((piece) => (
            <path
              key={piece.index}
              d={piece.hitPath}
              fill="transparent"
              className="cursor-pointer outline-none"
              onMouseEnter={() => setHoveredPiece(piece.index)}
              onMouseLeave={() =>
                setHoveredPiece((cur) => (cur === piece.index ? null : cur))
              }
            />
          ))}
        </svg>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/assets/img/yadalearn-balloon-lockup.webp"
        alt="YadaLearn"
        className="w-auto h-[2.25rem] sm:h-[2.6rem] lg:h-[3.15rem] object-contain shrink-0 drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
      />
    </div>
  );
};
