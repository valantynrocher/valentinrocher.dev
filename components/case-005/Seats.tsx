"use client";
import { motion, useReducedMotion } from "motion/react";
import { useRef, useState } from "react";
import { allocation, initial, transition } from "./access";
import type fr from "./fr.json";

type Labels = typeof fr;
const face =
  "M-183 -10 -18 -99 Q0 -109 18 -99 L183 -10 Q201 0 183 10 L18 99 Q0 109 -18 99 L-183 10 Q-201 0 -183 -10Z";
function Plate({ color }: { color: string }) {
  return (
    <>
      <path d="M-192 0v19q0 6 9 10l165 89q18 10 36 0l165-89q9-4 9-10V0" fill={color} />
      <path d="M0 104v19q9 0 18-5l165-89q9-4 9-10V0Z" fill="url(#hatch)" />
      <path d={face} fill={color} />
      {[-158, 158].map((x) => (
        <ellipse key={x} cx={x} rx="5" ry="3" fill="currentColor" />
      ))}
    </>
  );
}
function Person({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse rx="39" ry="19" cx="7" cy="3" fill="currentColor" />
      <path d="M-33 0v-12a33 33 0 0 1 66 0V0C28 19-28 19-33 0Z" fill="var(--paper)" />
      <path d="M11 -41Q32 -36 32 -10V0Q29 8 17 10Q25 -20 11 -41" fill="url(#hatch)" stroke="none" />
      <circle cy="-56" cx="3" r="23" fill="currentColor" />
      <circle cy="-60" r="23" fill="var(--paper)" />
    </g>
  );
}
export function Seats({ labels }: { labels: Labels }) {
  const [state, setState] = useState(initial);
  const primary = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotion();
  const { active, invited, free, paid } = allocation(state);
  const step =
    active === 3 ? "full" : invited ? (free ? "pending" : "blocked") : free ? "ready" : "initial";
  const action = invited ? (free ? "accept" : "expand") : "invite";
  return (
    <figure className="lab seats">
      <svg
        viewBox="0 0 600 510"
        aria-hidden="true"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      >
        <defs>
          <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M0 5 5 0M-1 1 1-1M4 6 6 4" strokeWidth="1.5" />
          </pattern>
        </defs>
        <g strokeWidth="1.5">
          <path d="M50 54h18m-9-9v18M50 452h18m-9-9v18M524 452h18m-9-9v18" />
          <path
            strokeDasharray="5 6"
            d="M108 132V370M492 132V370M300 24V493M70 245 530 493M530 245 70 493"
          />
        </g>
        <g transform="translate(300 360)">
          <path d={face} transform="translate(0 34)" fill="currentColor" />
          <Plate color="var(--yellow)" />
          {[-1, 0, 1].slice(0, paid).map((n) => (
            <g
              key={n}
              transform={`translate(${n * 54 - 32} ${n * 29 + 23}) matrix(1 .54 -1 .54 0 0)`}
            >
              <rect
                x="-20"
                y="-20"
                width="40"
                height="40"
                rx="6"
                fill={n + 2 <= active ? "currentColor" : "none"}
                strokeDasharray={n + 2 <= active ? undefined : "5 4"}
              />
              {n + 2 <= active && <path d="M-10 0 -3 8 11 -9" stroke="white" strokeWidth="4" />}
            </g>
          ))}
        </g>
        <g transform="translate(300 246)">
          <Plate color="var(--coral)" />
          <path
            d="M-134 5 -51 50 42 0 123 44M-93 -17 -51 6 22 6 72 33 0 72 -29 56M78 -15 134 15M-94 32 -120 46"
            strokeWidth="4"
          />
          {[
            [-134, 5],
            [-51, 50],
            [0, 72],
            [123, 44],
            [134, 15],
          ].map(([x, y]) => (
            <ellipse key={x} cx={x} cy={y} rx="10" ry="6" fill="var(--paper)" />
          ))}
        </g>
        <g transform="translate(300 132)">
          <Plate color="var(--pink)" />
          <Person x={0} y={-28} />
          <Person x={-78} y={11} />
          <motion.g
            key={step}
            initial={step === "initial" || reduced ? false : { opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.32 }}
          >
            {active === 3 ? (
              <Person x={78} y={11} />
            ) : (
              <g transform="translate(78 11)">
                <ellipse
                  rx="40"
                  ry="21"
                  strokeDasharray="6 4"
                  fill={invited ? "var(--yellow)" : "none"}
                />
                {invited ? (
                  <path d="M-18 10V-13H18V10ZM-18-13 0 1 18-13" fill="var(--paper)" />
                ) : (
                  <path strokeWidth="4" d="M-13 0H13M0-10V10" />
                )}
              </g>
            )}
          </motion.g>
        </g>
        <g strokeWidth="1.5">
          <path d="M433 97 488 65H564M152 255 93 222H29M429 388 493 354H564" />
          {[
            [433, 97],
            [152, 255],
            [429, 388],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="5" fill="currentColor" />
          ))}
        </g>
        <g fill="currentColor" stroke="none" fontSize="18">
          <text x="488" y="55">
            {labels.people}
          </text>
          <text x="29" y="212">
            {labels.rules}
          </text>
          <text x="493" y="344">
            {labels.seats}
          </text>
        </g>
      </svg>
      <figcaption>
        <small>{labels.demo}</small>
        <h3>{labels.title}</h3>
        <p>{labels.rule}</p>
        <div aria-live="polite" aria-atomic="true">
          <dl>
            {Object.entries({ paid, active, invited, free }).map(([key, value]) => (
              <div key={key}>
                <dt>{labels[key as keyof Labels]}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <p className="notice">{labels[step]}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            ref={primary}
            onClick={() => setState(active === 3 ? initial : transition(state, action))}
          >
            {active === 3 ? labels.reset : labels[action]}
          </button>
          {!invited && !free && active === 2 && (
            <button
              type="button"
              onClick={() => {
                setState(transition(state, "expand"));
                primary.current?.focus();
              }}
            >
              {labels.expand}
            </button>
          )}
          {active < 3 && (
            <button type="button" onClick={() => setState(initial)}>
              {labels.reset}
            </button>
          )}
        </div>
      </figcaption>
    </figure>
  );
}
