import { ANGLES, ASPECTS, FOCUS, LIGHTS, MOVES, SHOTS, byId, lensFor, type Config } from "./data.ts";
import { backgroundBlurFrac, geometry } from "./scene.ts";

export type DofLevel = { en: string; es: string };

export function dofLevel(c: Config): DofLevel {
  const b = backgroundBlurFrac(c);
  if (b > 0.03) return { en: "very shallow depth of field, creamy bokeh background", es: "muy poca profundidad de campo, fondo derretido con bokeh" };
  if (b > 0.012) return { en: "shallow depth of field, softly blurred background", es: "poca profundidad de campo, fondo suave" };
  if (b > 0.004) return { en: "moderate depth of field, background slightly soft", es: "profundidad de campo media, fondo apenas suave" };
  return { en: "deep focus, sharp from foreground to background", es: "todo nítido, de adelante hasta el fondo" };
}

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
const round = (n: number, d = 2) => (Number.isFinite(n) ? Math.round(n * 10 ** d) / 10 ** d : null);

export type PromptOut = { en: string; es: string; json: string };

export function buildPrompt(c: Config): PromptOut {
  const shot = byId(SHOTS, c.shot);
  const angle = byId(ANGLES, c.angle);
  const lens = lensFor(c.lens);
  const focus = byId(FOCUS, c.focus);
  const move = byId(MOVES, c.move);
  const light = byId(LIGHTS, c.light);
  const aspect = byId(ASPECTS, c.aspect);
  const dof = dofLevel(c);
  const g = geometry(c);
  const scene = c.scene.trim().replace(/\.$/, "");
  const showFg = c.foreground && c.focus !== "foreground";

  const en = [
    scene ? `${cap(scene)}.` : "",
    `${cap(shot.promptEn)}, ${angle.promptEn}, shot on a ${lens.promptEn} at f/${c.aperture}, ${dof.en}, ${focus.promptEn}`,
    showFg ? ", with an out-of-focus foreground element framing the shot" : "",
    `. ${cap(move.promptEn)}. ${cap(light.promptEn)}. Cinematic, photorealistic, ${aspect.promptEn}.`,
  ].join("").replace(/^\s+/, "");

  const es = [
    scene ? `${cap(scene)}. ` : "",
    `${cap(shot.promptEs)}, ${angle.promptEs}, ${lens.promptEs} a f/${c.aperture}, ${dof.es}, ${focus.promptEs}`,
    showFg ? ", con un elemento desenfocado adelante que enmarca" : "",
    `. ${cap(move.promptEs)}. ${cap(light.promptEs)}. Cinematográfico, fotorrealista, ${aspect.es}.`,
  ].join("");

  const json = {
    scene: scene || null,
    camera: {
      shot_size: shot.en,
      angle: angle.en,
      lens: { focal_length_mm: c.lens, type: lens.promptEn },
      aperture: `f/${c.aperture}`,
      focus: { target: focus.en, distance_m: round(g.focusDistance) },
      depth_of_field: {
        description: dof.en,
        near_limit_m: round(g.dof.near),
        far_limit_m: g.dof.far === Infinity ? "infinity" : round(g.dof.far),
      },
      subject_distance_m: round(g.subjectDistance),
      movement: move.en,
      foreground_element: c.foreground || c.focus === "foreground",
    },
    lighting: light.en,
    aspect_ratio: aspect.id,
    style: "cinematic, photorealistic",
    prompt: en,
  };

  return { en, es, json: JSON.stringify(json, null, 2) };
}
