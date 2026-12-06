import type { Geometry } from "./scene.ts";

const MIN = 0.1;
const MAX = 400;
const pos = (d: number) =>
  Math.max(0, Math.min(1000, ((Math.log10(Math.max(d, MIN)) - Math.log10(MIN)) / (Math.log10(MAX) - Math.log10(MIN))) * 1000));

const TICKS = [0.3, 1, 3, 10, 30, 100];

export const fmtM = (m: number, digits?: number) =>
  !Number.isFinite(m)
    ? "∞"
    : m < 1
      ? `${(m * 100).toLocaleString("es-AR", { maximumFractionDigits: digits ?? 0 })} cm`
      : `${m.toLocaleString("es-AR", { maximumFractionDigits: digits ?? (m < 10 ? 1 : 0) })} m`;

// Enough decimals that the two limits of a thin focus band never read the same.
export const fmtRange = (near: number, far: number) => {
  for (let d = 0; d <= 3; d++) {
    const a = fmtM(near, near < 1 ? d : d + (near < 10 ? 1 : 0));
    const b = fmtM(far, far < 1 ? d : d + (far < 10 ? 1 : 0));
    if (a !== b) return `de ${a} a ${b}`;
  }
  return `de ${fmtM(near, 3)} a ${fmtM(far, 3)}`;
};

export function Ruler({ g }: { g: Geometry }) {
  const near = pos(g.dof.near);
  const far = Number.isFinite(g.dof.far) ? pos(g.dof.far) : 1000;
  const marks = g.planes
    .filter((p) => p.id !== "far")
    .map((p) => ({ x: pos(p.distance), label: p.id === "subject" ? "persona" : p.id === "mid" ? "fondo" : "adelante" }));
  return (
    <figure className="ruler">
      <figcaption>
        <span>Zona nítida</span>
        <b>
          {fmtRange(g.dof.near, g.dof.far)}
        </b>
      </figcaption>
      <svg viewBox="0 0 1000 64" preserveAspectRatio="none" role="img" aria-label={`Zona nítida ${fmtRange(g.dof.near, g.dof.far)}`}>
        <rect className="ruler-band" x={near} y={8} width={Math.max(3, far - near)} height={28} />
        <line x1={0} y1={36} x2={1000} y2={36} className="ruler-axis" />
        {TICKS.map((t) => (
          <line key={t} x1={pos(t)} y1={30} x2={pos(t)} y2={42} className="ruler-tick" />
        ))}
        {marks.map((m) => (
          <line key={m.label} x1={m.x} y1={4} x2={m.x} y2={40} className="ruler-mark" />
        ))}
      </svg>
      <div className="ruler-labels" aria-hidden="true">
        <span style={{ left: 0 }}>cámara</span>
        {TICKS.map((t) => (
          <span key={t} className="tick" style={{ left: `${pos(t) / 10}%` }}>
            {fmtM(t)}
          </span>
        ))}
        {marks.map((m, i) => (
          <span key={m.label} className="mark" style={{ left: `${m.x / 10}%`, top: `${16 + (i % 2) * 16}px` }}>
            {m.label}
          </span>
        ))}
      </div>
    </figure>
  );
}
