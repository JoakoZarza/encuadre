import { blurDiskMm, depthOfField, distanceForFraming, type Dof } from "./optics.ts";
import { ANGLES, ASPECTS, SHOTS, byId, type Config } from "./data.ts";

export const SUBJECT_HEIGHT = 1.75;
const BG_GAP = 6; // metres from subject to the row of lamps behind
const FAR_GAP = 250; // skyline

export type Plane = {
  id: "far" | "mid" | "subject" | "fg";
  distance: number;
  blurFrac: number; // blur disk diameter as a fraction of frame height
  viewBox: { x: number; y: number; w: number; h: number }; // metres, y grows downward from -top
};

export type Geometry = {
  ratio: number;
  sensorH: number;
  frameH: number;
  frameW: number;
  subjectDistance: number;
  focusDistance: number;
  dof: Dof;
  planes: Plane[];
  dutch: number;
  subjectX: number;
};

export function sensorHeightFor(ratio: number): number {
  return ratio >= 1 ? Math.min(24, 36 / ratio) : 36;
}

export function geometry(c: Config): Geometry {
  const shot = byId(SHOTS, c.shot);
  const angle = byId(ANGLES, c.angle);
  const ratio = byId(ASPECTS, c.aspect).ratio;
  const sensorH = sensorHeightFor(ratio);

  let frameH = shot.heightM;
  let s = distanceForFraming(c.lens, frameH, sensorH);
  const minFocus = 0.2;
  if (s < minFocus) {
    s = minFocus;
    frameH = (s * sensorH) / c.lens;
  }
  const frameW = frameH * ratio;
  const bottom = shot.bottomM + (shot.heightM - frameH) / 2;
  const centerY = bottom + frameH / 2;

  const lift = Math.max(0.8, frameH);
  const camY = angle.camOffset > 0 ? centerY + lift : angle.camOffset < 0 ? Math.max(0.15, centerY - lift) : centerY;

  const fgDistance = Math.max(0.15, s * 0.45);
  const midDistance = s + BG_GAP;
  const farDistance = s + FAR_GAP;

  const focusDistance = c.focus === "background" ? midDistance : c.focus === "foreground" ? fgDistance : s;
  const dof = depthOfField(c.lens, c.aperture, focusDistance);

  const plane = (id: Plane["id"], d: number): Plane => {
    const k = d / s;
    const h = frameH * k;
    const w = frameW * k;
    const cy = camY + (centerY - camY) * k;
    return {
      id,
      distance: d,
      blurFrac: blurDiskMm(c.lens, c.aperture, focusDistance, d) / sensorH,
      viewBox: { x: -w / 2, y: -(cy + h / 2), w, h },
    };
  };

  const planes: Plane[] = [plane("far", farDistance), plane("mid", midDistance), plane("subject", s)];
  if (c.foreground || c.focus === "foreground") planes.push(plane("fg", fgDistance));

  return {
    ratio,
    sensorH,
    frameH,
    frameW,
    subjectDistance: s,
    focusDistance,
    dof,
    planes,
    dutch: angle.dutch ?? 0,
    subjectX: shot.centered ? 0 : -frameW / 6,
  };
}

// Blur of the lamp row behind the subject while focused on the subject:
// the single number that decides how "cinematic" the background reads.
export function backgroundBlurFrac(c: Config): number {
  const g = geometry({ ...c, focus: "subject" });
  return g.planes.find((p) => p.id === "mid")!.blurFrac;
}
