"use client";
import { useEffect, useState } from "react";
import {
  allowedFeatures,
  type Definition,
  definitions,
  type Entry,
  type Feature,
  initialEntries,
  normalizeFeatures,
  project,
} from "./catalog";
import type fr from "./fr.json";

type Labels = typeof fr;
const choices: Definition[] = ["spaces", "equipment", "services"];
const featureNames: Record<Feature, keyof Labels> = {
  category: "category",
  image: "image",
  capacity: "capacity",
  properties: "properties",
};
const discovery: Definition[] = ["spaces", "equipment", "services", "spaces"];

export function Catalog({ labels: t }: { labels: Labels }) {
  const [definition, setDefinition] = useState<Definition>("spaces");
  const [enabled, setEnabled] = useState<Feature[]>([...definitions.spaces]);
  const [entries, setEntries] = useState<Entry[]>(() => initialEntries("spaces"));
  const [discoveryActive, setDiscoveryActive] = useState(true);
  const rows = project(definition, enabled, entries);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setDiscoveryActive(false);
      return;
    }
    let step = 0;
    const timer = window.setInterval(() => {
      step += 1;
      if (step >= discovery.length) {
        window.clearInterval(timer);
        setDiscoveryActive(false);
        return;
      }
      applyDefinition(discovery[step]);
    }, 1650);
    return () => window.clearInterval(timer);
  }, []);

  function applyDefinition(next: Definition) {
    setDefinition(next);
    setEnabled([...allowedFeatures(next)]);
    setEntries(initialEntries(next));
  }
  function chooseDefinition(next: Definition) {
    setDiscoveryActive(false);
    applyDefinition(next);
  }
  function toggleFeature(feature: Feature) {
    setDiscoveryActive(false);
    setEnabled((current) =>
      normalizeFeatures(
        definition,
        current.includes(feature)
          ? current.filter((item) => item !== feature)
          : [...current, feature],
      ),
    );
  }
  function changeEntry(index: number, patch: Partial<Entry>) {
    setDiscoveryActive(false);
    setEntries((current) =>
      current.map((entry, i) => (index === i ? { ...entry, ...patch } : entry)),
    );
  }
  function reset() {
    setDiscoveryActive(false);
    applyDefinition("spaces");
  }

  return (
    <div className="lab catalog reference-engine" data-definition={definition}>
      <div className="engine-heading">
        <div>
          <small>{t.demo}</small>
          <h3>{t.title}</h3>
          <p>{t.help}</p>
        </div>
        {discoveryActive && (
          <span className="engine-signal" aria-hidden="true">
            {t.discovery}
          </span>
        )}
      </div>

      <section className="engine-scene" aria-label={t.scene}>
        <section className="engine-definition" aria-labelledby="engine-definition-title">
          <div className="engine-zone-label">
            <span>01</span>
            <h4 id="engine-definition-title">{t.definition}</h4>
          </div>
          <fieldset className="definition-orbit">
            <legend className="visually-hidden">{t.chooseDefinition}</legend>
            {choices.map((item, index) => (
              <button
                className={`definition-node node-${item}`}
                data-selected={definition === item}
                key={item}
                onClick={() => chooseDefinition(item)}
                type="button"
                aria-pressed={definition === item}
              >
                <span className="node-index">0{index + 1}</span>
                <strong>{t[item]}</strong>
              </button>
            ))}
          </fieldset>
          <div className="capability-list">
            <div className="engine-zone-label">
              <span>02</span>
              <h4>{t.capabilities}</h4>
            </div>
            {allowedFeatures(definition).map((feature) => (
              <label className="capability" key={feature}>
                <input
                  checked={enabled.includes(feature)}
                  onChange={() => toggleFeature(feature)}
                  type="checkbox"
                />
                <span>{t[featureNames[feature]]}</span>
                <i aria-hidden="true" />
              </label>
            ))}
            <p className="capability-note">{t.boundary}</p>
          </div>
        </section>

        <div className="engine-bridge" aria-hidden="true">
          <svg viewBox="0 0 170 320" preserveAspectRatio="none">
            <title>{t.scene}</title>
            <path d="M0 64 C70 64 68 160 170 160" />
            <path d="M0 160 C70 160 90 160 170 160" />
            <path d="M0 256 C70 256 68 160 170 160" />
            <circle cx="86" cy="160" r="7" />
          </svg>
        </div>

        <section className="engine-core" aria-label={t.sharedEngine}>
          <div className="engine-zone-label">
            <span>03</span>
            <h4>{t.engine}</h4>
          </div>
          <div className="core-mark" aria-hidden="true">
            <span className="core-ring ring-one" />
            <span className="core-ring ring-two" />
            <span className="core-square" />
            <span className="core-dot" />
          </div>
          <strong>{t.shared}</strong>
          <small>{t.stable}</small>
          <div className="core-slots" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </section>

        <div className="engine-bridge bridge-result" aria-hidden="true">
          <svg viewBox="0 0 170 320" preserveAspectRatio="none">
            <title>{t.scene}</title>
            <path d="M0 160 C72 160 98 72 170 72" />
            <path d="M0 160 C72 160 98 160 170 160" />
            <path d="M0 160 C72 160 98 248 170 248" />
            <circle cx="84" cy="160" r="7" />
          </svg>
        </div>

        <section className="engine-result" aria-labelledby="engine-result-title">
          <div className="engine-zone-label">
            <span>04</span>
            <h4 id="engine-result-title">
              {t.result} / {t[definition]}
            </h4>
          </div>
          <div className="result-schema">
            <span>{t.nameField}</span>
            {enabled.includes("category") && <span>{t.category}</span>}
            {enabled.includes("image") && <span>{t.image}</span>}
            {enabled.includes("capacity") && <span>{t.capacity}</span>}
            {enabled.includes("properties") && <span>{t.properties}</span>}
          </div>
          <div
            className={`entry-stack ${rows.length === 0 ? "is-empty" : ""}`}
            aria-live="polite"
            aria-relevant="additions text"
          >
            {rows.length === 0 ? (
              <p>{t.empty}</p>
            ) : (
              rows.map((row) => {
                const entry = entries[row.index];
                return (
                  <article
                    className="entry-object"
                    data-tone={row.image ?? "plain"}
                    key={`${definition}-${row.index}`}
                  >
                    {row.image && (
                      <span className="entry-image" aria-hidden="true">
                        <i />
                      </span>
                    )}
                    <label className="entry-name">
                      <span className="visually-hidden">
                        {t.nameField} {row.index + 1}
                      </span>
                      <input
                        maxLength={32}
                        value={entry.name}
                        onChange={(event) => changeEntry(row.index, { name: event.target.value })}
                      />
                    </label>
                    <div className="entry-meta">
                      {row.category && <span>{t[row.category]}</span>}
                      {row.capacity !== null && (
                        <label>
                          <span>{t.capacity}</span>
                          <input
                            aria-label={`${t.capacity} ${row.index + 1}`}
                            max={80}
                            min={0}
                            onChange={(event) =>
                              changeEntry(row.index, { capacity: Number(event.target.value) })
                            }
                            type="number"
                            value={entry.capacity}
                          />
                        </label>
                      )}
                      {row.properties !== null && (
                        <label>
                          <span>{t.properties}</span>
                          <input
                            aria-label={`${t.properties} ${row.index + 1}`}
                            maxLength={36}
                            onChange={(event) =>
                              changeEntry(row.index, { properties: event.target.value })
                            }
                            value={entry.properties}
                          />
                        </label>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>
          <div className="result-foot">
            <span>
              {rows.length} {t.entries}
            </span>
            <span>{t.dataSeparate}</span>
          </div>
        </section>
      </section>

      <div className="engine-footer">
        <p>{t.explainer}</p>
        <button className="reset" onClick={reset} type="button">
          {t.reset}
        </button>
      </div>
    </div>
  );
}
