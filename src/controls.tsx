import { useId, type ReactNode } from "react";

type SegProps<T extends string | number> = {
  label: string;
  term: string;
  value: T;
  options: { value: T; label: ReactNode; title?: string }[];
  onChange: (v: T) => void;
  hint?: string;
  dense?: boolean;
};

export function Seg<T extends string | number>({ label, term, value, options, onChange, hint, dense }: SegProps<T>) {
  const id = useId();
  return (
    <div className="field">
      <div className="field-head" id={id}>
        <span className="field-label">{label}</span>
        <span className="field-term" lang="en">{term}</span>
      </div>
      <div className={`seg${dense ? " seg-dense" : ""}`} role="radiogroup" aria-labelledby={id}>
        {options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={o.value === value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </button>
        ))}
      </div>
      {hint && <p className="hint">{hint}</p>}
    </div>
  );
}

type StepSliderProps = {
  label: string;
  term: string;
  values: number[];
  value: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
  left: string;
  right: string;
  hint?: string;
};

export function StepSlider({ label, term, values, value, format, onChange, left, right, hint }: StepSliderProps) {
  const id = useId();
  const i = Math.max(0, values.indexOf(value));
  return (
    <div className="field">
      <div className="field-head">
        <label className="field-label" htmlFor={id}>
          {label}
        </label>
        <span className="field-term" lang="en">
          {term} <b>{format(value)}</b>
        </span>
      </div>
      <input
        id={id}
        className="range"
        type="range"
        min={0}
        max={values.length - 1}
        step={1}
        value={i}
        aria-valuetext={format(value)}
        onChange={(e) => onChange(values[Number(e.target.value)])}
        style={{ ["--p" as string]: `${(i / (values.length - 1)) * 100}%` }}
      />
      <div className="range-ends">
        <span>{left}</span>
        <span>{right}</span>
      </div>
      {hint && <p className="hint">{hint}</p>}
    </div>
  );
}

type ContSliderProps = {
  label: string;
  term: string;
  min: number;
  max: number;
  value: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
  left: string;
  right: string;
  hint?: string;
  log?: boolean; // log scale: equal travel for 0.3→3 m and 3→30 m
  round?: (v: number) => number;
};

const STEPS = 1000;

export function ContSlider({ label, term, min, max, value, format, onChange, left, right, hint, log, round = (v) => v }: ContSliderProps) {
  const id = useId();
  const toT = (v: number) => (log ? Math.log(v / min) / Math.log(max / min) : (v - min) / (max - min));
  const fromT = (t: number) => (log ? min * (max / min) ** t : min + t * (max - min));
  const t = Math.max(0, Math.min(1, toT(value)));
  return (
    <div className="field">
      <div className="field-head">
        <label className="field-label" htmlFor={id}>
          {label}
        </label>
        <span className="field-term" lang="en">
          {term} <b>{format(value)}</b>
        </span>
      </div>
      <input
        id={id}
        className="range"
        type="range"
        min={0}
        max={STEPS}
        step={1}
        value={Math.round(t * STEPS)}
        aria-valuetext={format(value)}
        onChange={(e) => onChange(round(fromT(Number(e.target.value) / STEPS)))}
        style={{ ["--p" as string]: `${t * 100}%` }}
      />
      <div className="range-ends">
        <span>{left}</span>
        <span>{right}</span>
      </div>
      {hint && <p className="hint">{hint}</p>}
    </div>
  );
}
