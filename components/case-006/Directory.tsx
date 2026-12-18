"use client";

import { useEffect, useRef, useState } from "react";
import { allowedFeatures, type Definition, type Feature } from "./catalog";
import type fr from "./fr.json";

type Labels = typeof fr;
const definitions: Definition[] = ["equipment", "spaces", "services"];
const features: Feature[] = ["category", "image", "capacity", "properties"];
const scenes = ["before", "overlap", "decision", "variants", "result"] as const;

export function Catalog({ labels: t }: { labels: Labels }) {
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [visited, setVisited] = useState(false);
  const [variant, setVariant] = useState<Definition>("equipment");
  const [reducedMotion, setReducedMotion] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion || visited) return;
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisited(true);
          setPlaying(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion, visited]);

  useEffect(() => {
    if (!playing || reducedMotion) return;
    const timer = window.setTimeout(() => {
      setScene((current) => {
        if (current >= scenes.length - 1) {
          setPlaying(false);
          return current;
        }
        return current + 1;
      });
    }, 5200);
    return () => window.clearTimeout(timer);
  }, [playing, reducedMotion, scene]);

  function goTo(next: number) {
    setScene(Math.max(0, Math.min(scenes.length - 1, next)));
    setVisited(true);
    setPlaying(false);
  }

  function replay() {
    setScene(0);
    setVisited(true);
    setPlaying(!reducedMotion);
  }

  const sceneName = scenes[scene];
  const complete = scene === scenes.length - 1 && !playing;

  return (
    <div className="case006" data-scene={sceneName} data-reduced-motion={reducedMotion} ref={root}>
      <header className="case006-heading">
        <div>
          <small>{t.demo}</small>
          <h2>{t.title}</h2>
          <p>{t.help}</p>
        </div>
        <span className="case006-counter" aria-live="polite">
          0{scene + 1} <i>/</i> 0{scenes.length}
        </span>
      </header>

      <section className={`case006-stage stage-${sceneName}`} aria-labelledby="case006-scene-title">
        <div className="case006-copy" aria-live="polite" aria-atomic="true">
          <small>{t[`sceneLabel${scene + 1}` as keyof Labels]}</small>
          <h3 id="case006-scene-title">{t[`sceneTitle${scene + 1}` as keyof Labels]}</h3>
          <p>{t[`sceneCopy${scene + 1}` as keyof Labels]}</p>
        </div>
        <div className="case006-visual" aria-hidden="true">
          {(scene < 2 || scene === 2) && (
            <div className="case006-engines">
              <div className="mini-engine engine-one">
                <span>{t.equipment}</span>
                <i className="engine-block block-name" />
                <i className="engine-block block-group" />
                <i className="engine-block block-extra" />
              </div>
              <div className="mini-engine engine-two">
                <span>{t.spaces}</span>
                <i className="engine-block block-name" />
                <i className="engine-block block-group" />
                <i className="engine-block block-extra" />
              </div>
              <div className="shared-lines">
                <i />
                <i />
                <i />
              </div>
              <div className="shared-core">
                <span>{t.engine}</span>
                <strong>+</strong>
                <small>{t.commonFunctions}</small>
              </div>
            </div>
          )}
          {scene >= 3 && (
            <div className="variant-engine">
              <div className="variant-core">
                <span>{t.engine}</span>
                <strong>+</strong>
              </div>
              <div className="variant-outputs">
                {definitions.map((item, index) => (
                  <div key={item} data-active={variant === item}>
                    <i className={`variant-glyph glyph-${index}`} />
                    <span>{t[item]}</span>
                    <small>
                      {allowedFeatures(item).length} {t.enabledFunctions}
                    </small>
                  </div>
                ))}
              </div>
            </div>
          )}
          {scene === 4 && (
            <div className="case006-counts">
              <div>
                <strong>4</strong>
                <span>{t.initialCount}</span>
              </div>
              <b aria-hidden="true">→</b>
              <div>
                <strong>11</strong>
                <span>{t.finalCount}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      <nav className="case006-controls" aria-label={t.controls}>
        <button type="button" onClick={() => goTo(scene - 1)} disabled={scene === 0}>
          {t.previous}
        </button>
        <fieldset className="scene-dots">
          <legend className="visually-hidden">{t.progress}</legend>
          {scenes.map((item, index) => (
            <button
              key={item}
              type="button"
              aria-label={`${t.sceneLabelNumber} ${index + 1}`}
              aria-current={scene === index ? "step" : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </fieldset>
        {playing ? (
          <button type="button" onClick={() => setPlaying(false)}>
            {t.pause}
          </button>
        ) : complete ? (
          <button type="button" onClick={replay}>
            {t.replay}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              setVisited(true);
              setPlaying(!reducedMotion);
            }}
          >
            {t.play}
          </button>
        )}
        <button
          type="button"
          onClick={() => goTo(scene + 1)}
          disabled={scene === scenes.length - 1}
        >
          {t.nextScene}
        </button>
      </nav>

      {complete && (
        <section className="variant-explorer" aria-labelledby="variant-heading">
          <div>
            <small>{t.explore}</small>
            <h3 id="variant-heading">{t.exploreTitle}</h3>
            <p>{t.exploreHelp}</p>
          </div>
          <fieldset className="variant-picker">
            <legend className="visually-hidden">{t.chooseNeed}</legend>
            {definitions.map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={variant === item}
                onClick={() => setVariant(item)}
              >
                {t[`need${item}` as keyof Labels]}
              </button>
            ))}
          </fieldset>
          <div className="variant-detail" aria-live="polite">
            <strong>{t[variant]}</strong>
            <p>{t[`description${variant}` as keyof Labels]}</p>
            <span>{t.availableFunctions}</span>
            <ul>
              {features
                .filter((feature) => allowedFeatures(variant).includes(feature))
                .map((feature) => (
                  <li key={feature}>{t[feature]}</li>
                ))}
            </ul>
            <small>{t.fictionalData}</small>
          </div>
        </section>
      )}
      <p className="case006-boundary">{t.boundary}</p>
    </div>
  );
}
