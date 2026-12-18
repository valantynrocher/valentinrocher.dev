"use client";

import { useState } from "react";

type Labels = Record<
  | "need"
  | "rules"
  | "code"
  | "product"
  | "layers"
  | "assembled"
  | "assemble"
  | "separate"
  | "pauseMotion"
  | "resumeMotion"
  | "illustration",
  string
>;

const face =
  "M-183 -10 -18 -99 Q0 -109 18 -99 L183 -10 Q201 0 183 10 L18 99 Q0 109 -18 99 L-183 10 Q-201 0 -183 -10Z";

function Layer({ color }: { color: string }) {
  return (
    <>
      <path d="M-192 0v19q0 6 9 10l165 89q18 10 36 0l165-89q9-4 9-10V0" fill={color} />
      <path d="M0 104v19q9 0 18-5l165-89q9-4 9-10V0Z" fill="url(#layer-hatch)" />
      <path d={face} fill={color} />
      {[-158, 158].map((x) => (
        <ellipse key={x} cx={x} rx="5" ry="3" fill="currentColor" />
      ))}
    </>
  );
}

function Thread() {
  const crossing = "M-79 19 C-45 48 -24 86 23 54";
  const thread = `M-126 5 C-96 25 -85 48 -47 26 C-14 7 -113 -10 -79 19 ${crossing} C70 22 -14 10 5 46 C24 82 79 24 124 5`;
  return (
    <>
      <path d={thread} strokeWidth="13" />
      <path d={thread} strokeWidth="7" stroke="var(--paper)" />
      <path d={crossing} strokeWidth="13" />
      <path d={crossing} strokeWidth="7" stroke="var(--paper)" strokeLinecap="round" />
      {[-126, 124].map((x) => (
        <ellipse key={x} cx={x} cy="5" rx="10" ry="6" fill="currentColor" />
      ))}
    </>
  );
}

function Rules() {
  return (
    <>
      <path d="M-128 8 -64 43H0M-88 -14 -29 18H0V43H72L124 14M0 43 48 17H81" strokeWidth="4" />
      {[
        [-128, 8],
        [-88, -14],
        [-64, 43],
        [124, 14],
        [81, 17],
      ].map(([x, y]) => (
        <ellipse key={x} cx={x} cy={y} rx="10" ry="6" fill="var(--paper)" />
      ))}
      <path d="M-37 43 0 23 37 43V52L0 72 -37 52Z" fill="currentColor" />
      <path d="M-37 43 0 23 37 43 0 63Z" fill="var(--paper)" />
      <ellipse cy="43" rx="8" ry="4" fill="currentColor" />
    </>
  );
}

function Code() {
  return (
    <g className="source-code">
      <path d="M-110 43 61 -49 121 -17 -50 75Z" fill="url(#layer-hatch)" stroke="none" />
      <g transform="skewY(-16) translate(0 -45)">
        {[-1, 1].map((side) => (
          <g key={side} transform={`scale(${side} 1)`}>
            <path
              d="M52 -46 108 -10V12L52 48 38 26 79 0 38 -26Z"
              fill="currentColor"
              transform={`translate(${side * 9} 7)`}
            />
            <path d="M52 -46 108 -10V12L52 48 38 26 79 0 38 -26Z" fill="var(--paper)" />
          </g>
        ))}
        <path d="M6 -62H31L-6 62H-31Z" fill="currentColor" transform="translate(9 7)" />
        <path d="M6 -62H31L-6 62H-31Z" fill="var(--yellow)" />
      </g>
    </g>
  );
}

function Interface() {
  return (
    <g className="interface">
      <path d="M-117 4 25 -73 133 -15 -9 62Z" fill="url(#layer-hatch)" stroke="none" />
      <g transform="skewY(-14) translate(-137 -222)">
        <rect x="11" y="9" width="274" height="210" rx="14" fill="currentColor" />
        <rect width="274" height="210" rx="14" fill="var(--paper)" />
        <path d="M0 36V14Q0 0 14 0H260Q274 0 274 14V36Z" fill="var(--coral)" />
        {[20, 36, 52].map((x) => (
          <circle key={x} cx={x} cy="18" r="4" fill="currentColor" />
        ))}
        <path d="M232 18H254" strokeWidth="4" />
        <rect x="23" y="61" width="80" height="80" rx="9" fill="var(--yellow)" />
        <path className="product-check" d="M42 100 58 116 85 84" strokeWidth="9" pathLength="1" />
        <path d="M126 78H246M126 100H213M126 122H188" strokeWidth="8" />
        <rect x="23" y="161" width="224" height="27" rx="5" fill="currentColor" />
        <path d="M48 174H126" stroke="var(--paper)" strokeWidth="5" />
      </g>
      <g transform="translate(96 -75) rotate(-12)">
        <path
          d="M0 0 57 42 32 44 45 71 29 79 16 51 0 69Z"
          transform="translate(5 4)"
          fill="currentColor"
        />
        <path d="M0 0 57 42 32 44 45 71 29 79 16 51 0 69Z" fill="var(--paper)" />
        <path d="M-13 3 -32 8M-10 -10 -24 -25M6 -12 12 -32" strokeWidth="4" />
      </g>
    </g>
  );
}

export function ProductLayers({ labels }: { labels: Labels }) {
  const [assembled, setAssembled] = useState(false);
  const [paused, setPaused] = useState(false);
  const motionLabel = paused ? labels.resumeMotion : labels.pauseMotion;
  return (
    <figure className="layers" data-assembled={assembled} data-paused={paused}>
      <svg
        viewBox="0 6 600 540"
        role="img"
        aria-label={labels.illustration}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      >
        <defs>
          <pattern id="layer-hatch" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M0 5 5 0M-1 1 1-1M4 6 6 4" strokeWidth="1.5" />
          </pattern>
        </defs>
        <g strokeWidth="1.5">
          <path d="M50 54h18m-9-9v18M50 493h18m-9-9v18M524 493h18m-9-9v18" />
          <path strokeDasharray="5 6" d="M300 24V534M70 279 530 527M530 279 70 527" />
          <path className="guides" strokeDasharray="5 6" d="M108 150V400M492 150V400" />
        </g>
        <g transform="translate(300 400)">
          <path d={face} transform="translate(0 34)" fill="currentColor" />
          <g className="plane need-layer">
            <Layer color="var(--yellow)" />
            <Thread />
          </g>
        </g>
        <g transform="translate(300 275)">
          <g className="plane model-layer">
            <Layer color="var(--coral)" />
            <Rules />
          </g>
        </g>
        <g transform="translate(300 150)">
          <g className="plane code-layer">
            <Layer color="var(--pink)" />
            <Code />
            <Interface />
          </g>
        </g>
        <g strokeWidth="1.5" fontSize="24" textAnchor="middle">
          <g className="guides">
            <path d="M435 127 495 93H578M155 293 89 256H14M431 420 501 382H586" />
            <g fill="currentColor" stroke="none">
              <circle cx="435" cy="127" r="5" />
              <circle cx="155" cy="293" r="5" />
              <circle cx="431" cy="420" r="5" />
              <text x="535" y="82">
                {labels.code}
              </text>
              <text x="55" y="245">
                {labels.rules}
              </text>
              <text x="544" y="371">
                {labels.need}
              </text>
            </g>
          </g>
          <g className="product-label">
            <path d="M436 170 486 142H580" />
            <g fill="currentColor" stroke="none">
              <circle cx="436" cy="170" r="5" />
              <text x="533" y="130">
                {labels.product}
              </text>
            </g>
          </g>
        </g>
      </svg>
      <figcaption className="flex items-center justify-between gap-2">
        <span role="status" className="mr-auto">
          {assembled ? labels.assembled : labels.layers}
        </span>
        <button type="button" onClick={() => setAssembled(!assembled)}>
          {assembled ? labels.separate : labels.assemble}
          <span aria-hidden="true">{assembled ? "↑" : "↓"}</span>
        </button>
        <button
          type="button"
          className="motion-toggle"
          aria-label={motionLabel}
          title={motionLabel}
          onClick={() => setPaused(!paused)}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M3 1 15 8 3 15Z" : "M3 2H6V14H3ZM10 2H13V14H10Z"} />
          </svg>
        </button>
      </figcaption>
    </figure>
  );
}
