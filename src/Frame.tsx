import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { LIGHTS, byId, type Config, type Light } from "./data.ts";
import { geometry, type Plane } from "./scene.ts";

const MARGIN = 0.14; // planes are drawn larger than the frame so camera moves never show an edge

function rand(i: number) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const SKYLINE = Array.from({ length: 90 }, (_, i) => {
  const x = -1600 + i * 36 + rand(i) * 10;
  return { x, w: 16 + rand(i + 9) * 18, h: 6 + rand(i + 40) * 34 };
});

function vbString(p: Plane) {
  const { x, y, w, h } = p.viewBox;
  return `${x - w * MARGIN} ${y - h * MARGIN} ${w * (1 + 2 * MARGIN)} ${h * (1 + 2 * MARGIN)}`;
}

function visibleRange(p: Plane) {
  const { x, w } = p.viewBox;
  return [x - w * (MARGIN + 0.1), x + w * (1 + MARGIN + 0.1)] as const;
}

function FarPlane({ light }: { light: Light }) {
  return (
    <>
      <defs>
        <linearGradient id="sky" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={light.sky[1]} />
          <stop offset="1" stopColor={light.sky[0]} />
        </linearGradient>
      </defs>
      <rect x={-1e5} y={-2000} width={2e5} height={2000} fill="url(#sky)" />
      <rect x={-1e5} y={-1e5} width={2e5} height={1e5 - 2000} fill={light.sky[0]} />
      {light.id !== "studio" &&
        SKYLINE.map((b, i) => <rect key={i} x={b.x} y={-b.h} width={b.w} height={b.h} fill={light.ground} opacity={0.35} />)}
      <rect x={-1e5} y={0} width={2e5} height={1e5} fill={light.ground} />
    </>
  );
}

function MidPlane({ p, light }: { p: Plane; light: Light }) {
  const [lo, hi] = visibleRange(p);
  const posts: number[] = [];
  for (let x = Math.floor(lo / 5) * 5; x <= hi; x += 5) posts.push(x);
  if (light.id === "studio") return null;
  return (
    <g fill={light.ground}>
      <rect x={lo} y={-0.9} width={hi - lo} height={0.9} opacity={0.9} />
      {posts.map((x) => (
        <g key={x}>
          <rect x={x - 0.05} y={-4.2} width={0.1} height={4.2} />
          <rect x={x - 0.35} y={-4.25} width={0.7} height={0.08} />
        </g>
      ))}
    </g>
  );
}

function Lights({ p, light }: { p: Plane; light: Light }) {
  const [lo, hi] = visibleRange(p);
  // blur disk radius in this plane's metres
  const discR = (p.blurFrac * p.viewBox.h) / 2;
  const bulb = 0.035;
  const r = Math.max(bulb, discR);
  const intensity = light.lights;
  if (intensity <= 0 || light.id === "studio") return null;
  const dots: { x: number; y: number; c: string }[] = [];
  const step = 0.55;
  for (let x = Math.floor(lo / step) * step; x <= hi; x += step) {
    const t = (((x % 5) + 5) % 5) / 5;
    const sag = 0.3 * 4 * t * (1 - t);
    const c = light.id === "night" ? (Math.round(x / step) % 3 === 0 ? "#3fe0ff" : "#ff5cc6") : "#ffd38a";
    dots.push({ x, y: -(2.55 - sag), c });
  }
  // keep the number of discs bounded on very wide frames
  const every = Math.max(1, Math.ceil(dots.length / 600));
  const opacity = Math.min(1, 0.3 + 0.7 * (bulb / r) ** 0.8) * intensity;
  return (
    <g style={{ mixBlendMode: "screen" }} opacity={opacity}>
      {dots
        .filter((_, i) => i % every === 0)
        .map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={r} fill={d.c} />
        ))}
    </g>
  );
}

function Person({ x, light }: { x: number; light: Light }) {
  const body = light.subject;
  const skin = "#b88466";
  const rim = light.rim;
  return (
    <g transform={`translate(${x} 0)`}>
      <defs>
        <linearGradient id="key" x1="0" x2="1">
          <stop offset="0" stopColor={light.key} stopOpacity="0.35" />
          <stop offset="0.6" stopColor={light.key} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* legs */}
      <path d="M-0.17 0 L-0.15 -0.88 L-0.02 -0.88 L-0.04 0 Z M0.04 0 L0.02 -0.88 L0.15 -0.88 L0.17 0 Z" fill={body} />
      {/* torso and arms */}
      <path
        d="M-0.17 -0.86 C-0.19 -1.05 -0.2 -1.25 -0.23 -1.42 C-0.21 -1.47 -0.12 -1.5 -0.05 -1.5 L0.05 -1.5 C0.12 -1.5 0.21 -1.47 0.23 -1.42 C0.2 -1.25 0.19 -1.05 0.17 -0.86 Z"
        fill={body}
      />
      <path d="M-0.23 -1.42 C-0.27 -1.2 -0.27 -1 -0.25 -0.8 L-0.19 -0.8 C-0.2 -1 -0.19 -1.2 -0.18 -1.3 Z" fill={body} />
      <path d="M0.23 -1.42 C0.27 -1.2 0.27 -1 0.25 -0.8 L0.19 -0.8 C0.2 -1 0.19 -1.2 0.18 -1.3 Z" fill={body} />
      {/* neck and head */}
      <rect x={-0.035} y={-1.56} width={0.07} height={0.08} fill={skin} />
      <ellipse cx={0} cy={-1.63} rx={0.082} ry={0.11} fill={skin} />
      <ellipse cx={0} cy={-1.63} rx={0.082} ry={0.11} fill="url(#key)" />
      <path d="M-0.088 -1.62 C-0.095 -1.74 -0.04 -1.765 0 -1.765 C0.05 -1.765 0.098 -1.73 0.088 -1.62 C0.07 -1.69 0.02 -1.71 -0.02 -1.7 C-0.06 -1.69 -0.08 -1.66 -0.088 -1.62 Z" fill={body} />
      {/* eyes, brows, mouth */}
      {[-0.031, 0.031].map((ex) => (
        <g key={ex}>
          <ellipse cx={ex} cy={-1.638} rx={0.013} ry={0.0065} fill="#f1e9e2" />
          <circle cx={ex} cy={-1.638} r={0.0055} fill="#2a1c14" />
          <path d={`M${ex - 0.016} -1.654 Q${ex} -1.662 ${ex + 0.016} -1.654`} stroke="#3a2a20" strokeWidth={0.004} fill="none" />
        </g>
      ))}
      <path d="M0 -1.635 L-0.008 -1.6 L0.006 -1.598" stroke="#8a5e46" strokeWidth={0.003} fill="none" />
      <path d="M-0.02 -1.575 Q0 -1.568 0.02 -1.575" stroke="#7a4636" strokeWidth={0.005} fill="none" />
      {rim && (
        <g stroke={rim} fill="none" opacity={0.85} strokeLinecap="round">
          <ellipse cx={0} cy={-1.63} rx={0.082} ry={0.11} pathLength={100} strokeWidth={0.006} strokeDasharray="24 76" strokeDashoffset={18} />
        </g>
      )}
    </g>
  );
}

function Foreground({ p }: { p: Plane }) {
  const { x, y, w, h } = p.viewBox;
  const bx = x + w * 0.94;
  const by = y + h * 1.05;
  const leaves = [
    [-150, 0.55],
    [-125, 0.62],
    [-100, 0.5],
    [-165, 0.4],
    [-80, 0.38],
  ];
  return (
    <g fill="#24402a">
      {leaves.map(([deg, len], i) => {
        const L = h * len;
        return (
          <path
            key={i}
            transform={`translate(${bx} ${by}) rotate(${deg})`}
            d={`M0 0 C${L * 0.3} ${-L * 0.16} ${L * 0.75} ${-L * 0.12} ${L} 0 C${L * 0.75} ${L * 0.12} ${L * 0.3} ${L * 0.16} 0 0 Z`}
            opacity={0.95}
          />
        );
      })}
    </g>
  );
}

export function Frame({ config, playing }: { config: Config; playing: boolean }) {
  const g = useMemo(() => geometry(config), [config]);
  const light = byId(LIGHTS, config.light);
  const box = useRef<HTMLDivElement>(null);
  const [px, setPx] = useState(400);

  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setPx(e.contentRect.height));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const blurPx = (p: Plane) => Math.min(48, (p.blurFrac * px) / 2.6);
  const style = (p: Plane): CSSProperties =>
    ({
      left: `${-MARGIN * 100}%`, top: `${-MARGIN * 100}%`,
      filter: blurPx(p) > 0.3 ? `blur(${blurPx(p).toFixed(2)}px)` : undefined,
      "--k": (g.subjectDistance / p.distance).toFixed(4),
    }) as CSSProperties;

  const pulseKey = `${config.shot}-${config.lens}-${config.aperture}-${config.angle}-${config.focus}-${config.aspect}`;

  return (
    <div className="frame-wrap">
      <div
        ref={box}
        className="frame"
        style={{ aspectRatio: String(g.ratio), ["--r" as string]: g.ratio } as CSSProperties}
        data-move={playing ? config.move : "static"}
      >
        <div className="stage" style={{ transform: g.dutch ? `rotate(${g.dutch}deg) scale(1.2)` : undefined }}>
          {g.planes.map((p) => (
            <svg
              key={p.id}
              className={`plane plane-${p.id}`}
              viewBox={vbString(p)}
              preserveAspectRatio="xMidYMid slice"
              style={style(p)}
              aria-hidden="true"
            >
              {p.id === "far" && <FarPlane light={light} />}
              {p.id === "mid" && <MidPlane p={p} light={light} />}
              {p.id === "subject" && <Person x={g.subjectX} light={light} />}
              {p.id === "fg" && <Foreground p={p} />}
            </svg>
          ))}
          {g.planes
            .filter((p) => p.id === "mid")
            .map((p) => (
              <svg
                key="lights"
                className="plane plane-lights"
                viewBox={vbString(p)}
                preserveAspectRatio="xMidYMid slice"
                style={{ left: `${-MARGIN * 100}%`, top: `${-MARGIN * 100}%`, ["--k" as string]: (g.subjectDistance / p.distance).toFixed(4) }}
                aria-hidden="true"
              >
                <Lights p={p} light={light} />
              </svg>
            ))}
        </div>
        <div className="thirds" key={pulseKey} aria-hidden="true" />
      </div>
    </div>
  );
}
