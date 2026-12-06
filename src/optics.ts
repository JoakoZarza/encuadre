// Thin-lens depth of field for a full-frame (36 x 24 mm) sensor.
// Formulas follow the standard hyperfocal model, as in jherr/depth-of-field (MIT).
// All distances in metres, focal length in millimetres.

export const COC_MM = 0.03;

export type Dof = {
  hyperfocal: number;
  near: number;
  far: number; // Infinity when focused at or beyond the hyperfocal distance
};

export function depthOfField(focalMm: number, aperture: number, focusM: number): Dof {
  const f = focalMm;
  const s = focusM * 1000;
  const h = (f * f) / (aperture * COC_MM) + f;
  const near = (s * (h - f)) / (h + s - 2 * f);
  const far = s < h ? (s * (h - f)) / (h - s) : Infinity;
  return { hyperfocal: h / 1000, near: near / 1000, far: far / 1000 };
}

// Diameter (mm, on the sensor) of the blur disk of a point at distance
// objectM when the lens is focused at focusM.
export function blurDiskMm(focalMm: number, aperture: number, focusM: number, objectM: number): number {
  const f = focalMm;
  const s = focusM * 1000;
  const d = objectM * 1000;
  if (s <= f) return 0;
  return ((f * f) / (aperture * (s - f))) * (Math.abs(d - s) / d);
}

// Camera-to-subject distance that makes a frame of heightM metres tall
// at the subject plane, for a sensor side of sensorMm along the frame height.
export function distanceForFraming(focalMm: number, heightM: number, sensorMm: number): number {
  return (heightM * focalMm) / sensorMm;
}

// Horizontal angle of view in degrees for a sensor side.
export function angleOfView(focalMm: number, sensorMm: number): number {
  return (2 * Math.atan(sensorMm / (2 * focalMm)) * 180) / Math.PI;
}
