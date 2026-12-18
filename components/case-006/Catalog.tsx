"use client";
import { useState } from "react";
import { type Definition, definitions, type Entry, type Feature, project } from "./catalog";
import type fr from "./fr.json";

type Labels = typeof fr;
export function Catalog({ labels: t }: { labels: Labels }) {
  const [def, select] = useState<Definition>("rooms");
  const [version, reset] = useState(0);
  return (
    <div className="lab catalog">
      <div>
        <small>{t.demo}</small>
        <h3>{t.title}</h3>
        <p>{t.help}</p>
        <label>
          {t.definition}
          <select value={def} onChange={(e) => select(e.target.value as Definition)}>
            <option value="rooms">{t.rooms}</option>
            <option value="tools">{t.tools}</option>
          </select>
        </label>
        <Editor key={def + version} def={def} t={t} reset={() => reset(version + 1)} />
      </div>
    </div>
  );
}
function Editor({ def, t, reset }: { def: Definition; t: Labels; reset: () => void }) {
  const [enabled, toggle] = useState<Feature[]>(["group"]);
  const [entries, update] = useState<Entry[]>([
    { name: t[`${def}A` as "roomsA" | "toolsA"], group: "b", color: "pink", capacity: 6 },
    { name: t[`${def}B` as "roomsB" | "toolsB"], group: "a", color: "yellow", capacity: 12 },
  ]);
  const rows = project(def, enabled, entries);
  function change(index: number, patch: Partial<Entry>) {
    update(entries.map((e, i) => (i === index ? { ...e, ...patch } : e)));
  }
  return (
    <>
      <fieldset>
        <legend>{t.features}</legend>
        {definitions[def].map((key) => (
          <label key={key}>
            <input
              type="checkbox"
              checked={enabled.includes(key)}
              onChange={(e) =>
                toggle(e.target.checked ? [...enabled, key] : enabled.filter((k) => k !== key))
              }
            />
            {t[key]}
          </label>
        ))}
      </fieldset>
      {entries.map((entry, i) => (
        <fieldset key={String(i)}>
          <legend>
            {t.entry} 0{i + 1}
          </legend>
          <label>
            {t.name}
            <input
              maxLength={26}
              value={entry.name}
              onChange={(e) => change(i, { name: e.target.value })}
            />
          </label>
          {enabled.includes("group") && (
            <label>
              {t.group}
              <select
                value={entry.group}
                onChange={(e) => change(i, { group: e.target.value as Entry["group"] })}
              >
                <option value="a">{t.a}</option>
                <option value="b">{t.b}</option>
              </select>
            </label>
          )}
          {enabled.includes("color") && (
            <label>
              {t.color}
              <select
                value={entry.color}
                onChange={(e) => change(i, { color: e.target.value as Entry["color"] })}
              >
                <option value="pink">{t.pink}</option>
                <option value="yellow">{t.yellow}</option>
              </select>
            </label>
          )}
          {enabled.includes("capacity") && (
            <label>
              {t.capacity}
              <select
                value={entry.capacity}
                onChange={(e) => change(i, { capacity: Number(e.target.value) })}
              >
                {[4, 6, 12, 24].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          )}
        </fieldset>
      ))}
      <button className="contact reset" type="button" onClick={reset}>
        {t.reset}
      </button>
      <div className="preview" aria-live="polite" aria-atomic="true">
        <small>
          {t.preview} / {t[def]}
        </small>
        {rows.length === 0 && <p>{t.empty}</p>}
        {rows.map((row) => (
          <div
            key={row.index}
            style={{ background: row.color ? `var(--${row.color})` : "var(--paper)" }}
          >
            <small>
              0{row.index + 1} {row.group && t[row.group]} {row.color && ` / ${t[row.color]}`}
            </small>
            <strong>{row.name}</strong>
            {row.capacity && (
              <p>
                {row.capacity} {t.places}
              </p>
            )}
          </div>
        ))}
      </div>
    </>
  );
}
