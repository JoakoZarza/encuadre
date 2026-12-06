import { useEffect, useMemo, useState } from "react";
import { Pause, Play } from "lucide-react";
import {
  ANGLES,
  APERTURES,
  ASPECTS,
  DEFAULT_CONFIG,
  FOCUS,
  LENSES,
  LIGHTS,
  MOVES,
  PRESETS,
  SHOTS,
  apertureHint,
  byId,
  lensFor,
  type Config,
} from "./data.ts";
import { Seg, StepSlider } from "./controls.tsx";
import { Frame } from "./Frame.tsx";
import { Ruler, fmtM } from "./Ruler.tsx";
import { PromptPanel } from "./PromptPanel.tsx";
import { Glossary } from "./Glossary.tsx";
import { geometry } from "./scene.ts";
import { buildPrompt } from "./prompt.ts";

function readHash(): Config {
  try {
    const raw = decodeURIComponent(location.hash.slice(1));
    if (!raw) return DEFAULT_CONFIG;
    return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CONFIG;
  }
}

function BigNum({ value, unit, label, pre }: { value: string; unit?: string; label: string; pre?: string }) {
  return (
    <div className="big">
      <span className="big-value" key={value}>
        {pre && <small>{pre}</small>}
        {value}
        {unit && <small>{unit}</small>}
      </span>
      <span className="big-label">{label}</span>
    </div>
  );
}

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function App() {
  const [config, setConfig] = useState<Config>(readHash);
  const [view, setView] = useState<"build" | "glossary">("build");
  const [playing, setPlaying] = useState(() => !reducedMotion());
  const [preset, setPreset] = useState<string | null>(null);

  const set = <K extends keyof Config>(k: K, v: Config[K]) => {
    setPreset(null);
    setConfig((c) => ({ ...c, [k]: v }));
  };

  useEffect(() => {
    history.replaceState(null, "", `#${encodeURIComponent(JSON.stringify(config))}`);
  }, [config]);

  const g = useMemo(() => geometry(config), [config]);
  const out = useMemo(() => buildPrompt(config), [config]);
  const lens = lensFor(config.lens);
  const shot = byId(SHOTS, config.shot);

  return (
    <div className="app">
      <header className="top">
        <h1 className="wordmark">Encuadre</h1>
        <nav className="views" aria-label="Secciones">
          <button type="button" aria-current={view === "build" ? "page" : undefined} onClick={() => setView("build")}>
            Armar plano
          </button>
          <button type="button" aria-current={view === "glossary" ? "page" : undefined} onClick={() => setView("glossary")}>
            Glosario
          </button>
        </nav>
      </header>

      {view === "glossary" ? (
        <main className="page-glossary">
          <Glossary />
        </main>
      ) : (
        <main className="layout">
          <aside className="col controls" aria-label="Ajustes de cámara">
            <div className="field">
              <span className="field-label" id="presets">Arrancar desde un look</span>
              <div className="presets" role="list" aria-labelledby="presets">
                {PRESETS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    role="listitem"
                    className="preset"
                    aria-pressed={preset === p.id}
                    onClick={() => {
                      setPreset(p.id);
                      setConfig((c) => ({ ...DEFAULT_CONFIG, ...p.config, scene: c.scene }));
                    }}
                  >
                    <b>{p.name}</b>
                    <span>{p.note}</span>
                  </button>
                ))}
              </div>
            </div>

            <Seg
              label="Tamaño de plano"
              term="Shot size"
              value={config.shot}
              options={SHOTS.map((s) => ({ value: s.id, label: s.es, title: s.en }))}
              onChange={(v) => set("shot", v)}
              hint={shot.hint}
            />
            <Seg
              label="Ángulo"
              term="Camera angle"
              value={config.angle}
              options={ANGLES.map((a) => ({ value: a.id, label: a.es, title: a.en }))}
              onChange={(v) => set("angle", v)}
              hint={byId(ANGLES, config.angle).hint}
            />
            <Seg
              label="Lente"
              term="Focal length"
              dense
              value={config.lens}
              options={LENSES.map((l) => ({ value: l.mm, label: `${l.mm}`, title: `${l.mm} mm · ${l.es}` }))}
              onChange={(v) => set("lens", v)}
              hint={`${lens.mm} mm · ${lens.es}. ${lens.hint}`}
            />
            <StepSlider
              label="Apertura"
              term="Aperture"
              values={APERTURES}
              value={config.aperture}
              format={(v) => `f/${v}`}
              onChange={(v) => set("aperture", v)}
              left="Fondo borroso"
              right="Todo nítido"
              hint={apertureHint(config.aperture)}
            />
            <Seg
              label="Foco"
              term="Focus"
              value={config.focus}
              options={FOCUS.map((f) => ({ value: f.id, label: f.es, title: f.en }))}
              onChange={(v) => {
                setPreset(null);
                setConfig((c) => ({ ...c, focus: v, foreground: v === "foreground" ? true : c.foreground }));
              }}
              hint={byId(FOCUS, config.focus).hint}
            />
            <label className="check">
              <input
                type="checkbox"
                checked={config.foreground || config.focus === "foreground"}
                disabled={config.focus === "foreground"}
                onChange={(e) => set("foreground", e.target.checked)}
              />
              <span>
                Algo cerca de la cámara <span className="field-term" lang="en">Foreground element</span>
              </span>
            </label>
            <Seg
              label="Movimiento"
              term="Camera movement"
              value={config.move}
              options={MOVES.map((m) => ({ value: m.id, label: m.es, title: m.en }))}
              onChange={(v) => set("move", v)}
              hint={byId(MOVES, config.move).hint}
            />
            <Seg
              label="Luz"
              term="Lighting"
              value={config.light}
              options={LIGHTS.map((l) => ({ value: l.id, label: l.es, title: l.en }))}
              onChange={(v) => set("light", v)}
              hint={byId(LIGHTS, config.light).hint}
            />
            <Seg
              label="Formato"
              term="Aspect ratio"
              value={config.aspect}
              options={ASPECTS.map((a) => ({ value: a.id, label: a.id, title: a.es }))}
              onChange={(v) => set("aspect", v)}
            />
          </aside>

          <section className="col view" aria-label="Vista del plano">
            <Frame config={config} playing={playing} />
            <div className="view-bar">
              <p className="view-caption">
                {shot.es} · {lens.mm} mm · f/{config.aperture} · cámara a {fmtM(g.subjectDistance)} de la persona
              </p>
              <button type="button" className="btn btn-quiet" onClick={() => setPlaying((p) => !p)} disabled={config.move === "static"}>
                {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
                {playing ? "Pausar movimiento" : "Ver movimiento"}
              </button>
            </div>
            <div className="bigs">
              <BigNum value={String(config.lens)} unit="mm" label="lente" />
              <BigNum value={String(config.aperture)} pre="f/" label="apertura" />
              <BigNum value={fmtM(g.subjectDistance).replace(/ (m|cm)$/, "")} unit={g.subjectDistance < 1 ? "cm" : "m"} label="distancia" />
            </div>
            <Ruler g={g} />
          </section>

          <div className="col output">
            <PromptPanel out={out} scene={config.scene} onScene={(s) => set("scene", s)} />
          </div>
        </main>
      )}

      <footer className="foot">
        <p>
          Óptica de lente fino, sensor full frame. Basado en{" "}
          <a href="https://github.com/jherr/depth-of-field" target="_blank" rel="noreferrer">
            depth-of-field de Jack Herrington
          </a>{" "}
          (MIT).
        </p>
      </footer>
    </div>
  );
}
