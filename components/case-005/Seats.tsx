"use client";

import type { CSSProperties } from "react";
import type fr from "./fr.json";
import { Portrait } from "./Portrait";
import styles from "./Seats.module.css";
import { last, scenes, snapshot } from "./story";
import { usePlayback } from "./usePlayback";

type Labels = typeof fr;

const paths = {
  pause: "M8 5v14M16 5v14",
  play: "M7 4v16l12-8Z",
  replay: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
  prev: "M15 5l-7 7 7 7",
  next: "M9 5l7 7-7 7",
  mail: "M2 5h20v14H2zM2 5l10 8L22 5",
  check: "M4 12l5 5L20 6",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3",
  search: "M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
};

function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function Badges({ t, state }: { t: Labels; state: ReturnType<typeof snapshot> }) {
  const { paid, active, free } = state;
  return (
    <div className={styles.system}>
      <div className={styles.rack} data-count={paid}>
        {["Léa", "Noé", "Sam"].slice(0, paid).map((name, i) => (
          <div key={name} className={styles.pass} data-empty={i >= active}>
            <div className={styles.print} key={i >= active ? "empty" : name}>
              {i >= active ? <span aria-hidden="true">+</span> : <Icon name="check" />}
              {i >= active ? t.available : name}
            </div>
          </div>
        ))}
        <div className={styles.glass}>
          <strong>
            {active} / {paid}
          </strong>{" "}
          {t.assigned}
        </div>
      </div>
      <div className={styles.availability}>{free ? t.space : t.full}</div>
    </div>
  );
}

function Exchange({ t, index, acting }: { t: Labels; index: number; acting: boolean }) {
  const id = scenes[index].id;
  const state = snapshot(index, acting);
  const joined = state.active === 3;
  const checking = acting && (id === "blocked" || id === "join");
  const admin = {
    team: t.workspace,
    invite: acting ? t.sending : t.sent,
    blocked: t.sent,
    expand: acting ? t.adding : t.added,
    join: joined ? t.complete : t.added,
    summary: t.complete,
  }[id];
  const sam = joined
    ? t.granted
    : checking
      ? t.checking
      : state.invited
        ? id === "blocked"
          ? t.waiting
          : t.pending
        : t.noAccess;
  const signal = joined ? "check" : id === "blocked" ? "lock" : "mail";
  return (
    <div className={styles.exchange}>
      <div className={styles.route} aria-hidden="true">
        {acting && id !== "expand" ? (
          <div className={styles.travel}>
            <Icon name={id === "invite" ? "mail" : "search"} />
          </div>
        ) : (
          id !== "team" && (
            <div className={styles.signal} key={signal}>
              <Icon name={signal} />
            </div>
          )
        )}
      </div>
      <div className={styles.actor}>
        <Portrait admin />
        <strong>Léa</strong>
        <span>{t.admin}</span>
        <b>{admin}</b>
      </div>
      <Badges t={t} state={state} />
      <div className={styles.actor}>
        <Portrait />
        <strong>Sam</strong>
        <span>{t.guest}</span>
        <b>{sam}</b>
      </div>
    </div>
  );
}

const metrics = ["paid", "active", "invited", "free"] as const;
function Counts({ t, index }: { t: Labels; index: number }) {
  const state = snapshot(index, false);
  return (
    <dl>
      {metrics.map((key) => (
        <div key={key}>
          <dt>{t[key]}</dt>
          <dd>{state[key]}</dd>
        </div>
      ))}
    </dl>
  );
}
function Summary({ t }: { t: Labels }) {
  return (
    <div className={styles.conclusion}>
      <div className={styles.equation}>
        <span>{t.capacity}</span>
        <b>≠</b>
        <span>{t.membership}</span>
        <b>≠</b>
        <span>{t.invitation}</span>
      </div>
      <Counts t={t} index={last} />
    </div>
  );
}

function Controls({ t, player }: { t: Labels; player: ReturnType<typeof usePlayback> }) {
  const {
    frame: { index, revision },
    playing,
    reduced,
    seek,
    toggle,
    replay,
  } = player;
  const end = index === last;
  const primary = playing ? "pause" : "play";
  return (
    <div className={styles.controls}>
      {!reduced && (
        <button
          type="button"
          onClick={end ? replay : toggle}
          aria-label={t[primary]}
          title={t[primary]}
        >
          <Icon name={primary} />
        </button>
      )}
      <button
        type="button"
        onClick={() => index > 0 && seek(index - 1)}
        aria-disabled={!index}
        aria-label={t.prev}
        title={t.prev}
      >
        <Icon name="prev" />
      </button>
      <div className={styles.steps}>
        {scenes.map(({ id }, i) => (
          <button
            type="button"
            key={id}
            onClick={() => seek(i)}
            aria-current={index === i ? "step" : undefined}
            aria-label={`${t.scene} ${i + 1} · ${t[id]}`}
            title={t[id]}
            data-done={i < index || end}
          >
            <i key={index === i ? revision : "other"} />
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => !end && seek(index + 1)}
        aria-disabled={end}
        aria-label={t.next}
        title={t.next}
      >
        <Icon name="next" />
      </button>
      <button
        type="button"
        onClick={replay}
        aria-label={reduced ? t.reset : t.replay}
        title={reduced ? t.reset : t.replay}
      >
        <Icon name="replay" />
      </button>
    </div>
  );
}

function Transcript({ t }: { t: Labels }) {
  return (
    <details className={styles.transcript}>
      <summary>{t.transcript}</summary>
      <ol>
        {scenes.map(({ id }, i) => (
          <li key={id}>
            <strong>{t[id]}</strong> {t[`${id}Text`]}
            {i === last && <Counts t={t} index={last} />}
          </li>
        ))}
      </ol>
    </details>
  );
}

export function Seats({ labels: t }: { labels: Labels }) {
  const player = usePlayback();
  const {
    stage,
    frame: { index, acting, manual },
    running,
    reduced,
  } = player;
  const { id, actionMs, readMs } = scenes[index];
  const timing = { "--action": `${actionMs}ms`, "--read": `${readMs}ms` } as CSSProperties;
  return (
    <div className={styles.story}>
      <div className={styles.intro}>
        <h3 id="story-title">{t.title}</h3>
        <small>{t.demo}</small>
      </div>
      <section
        className={styles.theatre}
        ref={stage}
        aria-labelledby="story-title"
        data-scene={id}
        data-running={running}
        data-acting={acting}
        data-manual={manual}
        style={timing}
      >
        <div className={styles.caption} key={id}>
          <div>
            <span>
              {t.scene} 0{index + 1} / 0{scenes.length}
            </span>
            <h4>{t[id]}</h4>
          </div>
          <p>{t[`${id}Text`]}</p>
        </div>
        {id === "summary" ? <Summary t={t} /> : <Exchange t={t} index={index} acting={acting} />}
        {reduced !== undefined ? (
          <Controls player={player} t={t} />
        ) : (
          <div className={styles.reserve} />
        )}
        <div className="sr-only" role="status" aria-atomic="true">
          {manual && `${t[id]} — ${t[`${id}Text`]}`}
        </div>
      </section>
      <Transcript t={t} />
    </div>
  );
}
