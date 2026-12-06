// Every option carries: Spanish label, exact English term, a plain-Spanish hint,
// and the English/Spanish fragments that go into the prompt.

export type Opt = {
  id: string;
  es: string;
  en: string;
  hint: string;
  promptEn: string;
  promptEs: string;
};

// Shot size: the frame covers heightM metres at the subject plane,
// starting bottomM metres above the floor (subject is 1.75 m tall, eyes at 1.63 m).
export type Shot = Opt & { heightM: number; bottomM: number; centered?: boolean };

export const SHOTS: Shot[] = [
  { id: "xws", es: "Gran plano general", en: "Extreme wide shot", hint: "La persona es chiquita y manda el lugar. Para ubicar dónde pasa todo.", promptEn: "extreme wide shot, the subject small in a vast environment", promptEs: "gran plano general, la persona chica en un lugar enorme", heightM: 16, bottomM: -1.2 },
  { id: "ws", es: "Plano general", en: "Wide shot", hint: "Se ve el cuerpo entero con bastante lugar alrededor.", promptEn: "wide shot, full body with the surroundings visible", promptEs: "plano general, cuerpo entero con el entorno", heightM: 3.6, bottomM: -0.7 },
  { id: "fs", es: "Plano entero", en: "Full shot", hint: "De la cabeza a los pies, justo. Para mostrar ropa o postura.", promptEn: "full shot, head to toe", promptEs: "plano entero, de la cabeza a los pies", heightM: 2.2, bottomM: -0.15 },
  { id: "cs", es: "Plano americano", en: "Cowboy shot", hint: "Desde las rodillas para arriba. Clásico del western.", promptEn: "cowboy shot, framed from mid-thigh up", promptEs: "plano americano, de las rodillas para arriba", heightM: 1.3, bottomM: 0.62 },
  { id: "ms", es: "Plano medio", en: "Medium shot", hint: "De la cintura para arriba. El de las entrevistas y los vlogs.", promptEn: "medium shot, framed from the waist up", promptEs: "plano medio, de la cintura para arriba", heightM: 0.86, bottomM: 1.03 },
  { id: "mcu", es: "Plano medio corto", en: "Medium close-up", hint: "Pecho y cara. Cercano pero todavía se ven los hombros.", promptEn: "medium close-up, chest and face", promptEs: "plano medio corto, pecho y cara", heightM: 0.56, bottomM: 1.27 },
  { id: "cu", es: "Primer plano", en: "Close-up", hint: "La cara llena el cuadro. Para emoción.", promptEn: "close-up on the face", promptEs: "primer plano de la cara", heightM: 0.34, bottomM: 1.45, centered: true },
  { id: "ecu", es: "Primerísimo primer plano", en: "Extreme close-up", hint: "Solo los ojos o un detalle de la cara. Muy intenso.", promptEn: "extreme close-up on the eyes", promptEs: "primerísimo primer plano de los ojos", heightM: 0.12, bottomM: 1.57, centered: true },
];

export type Angle = Opt & { camOffset: number; dutch?: number };

export const ANGLES: Angle[] = [
  { id: "eye", es: "A la altura de los ojos", en: "Eye-level shot", hint: "Neutral, como mirar a alguien de frente.", promptEn: "eye-level camera", promptEs: "cámara a la altura de los ojos", camOffset: 0 },
  { id: "high", es: "Picado", en: "High-angle shot", hint: "Cámara arriba mirando hacia abajo. Achica a la persona, la hace vulnerable.", promptEn: "high-angle shot looking down on the subject", promptEs: "picado, la cámara mira desde arriba", camOffset: 1 },
  { id: "low", es: "Contrapicado", en: "Low-angle shot", hint: "Cámara abajo mirando hacia arriba. Agranda a la persona, le da poder.", promptEn: "low-angle shot looking up at the subject", promptEs: "contrapicado, la cámara mira desde abajo", camOffset: -1 },
  { id: "dutch", es: "Plano holandés", en: "Dutch angle", hint: "Cámara inclinada de costado. Tensión, algo no está bien.", promptEn: "Dutch angle, the camera tilted sideways", promptEs: "plano holandés, cámara inclinada", camOffset: 0, dutch: -9 },
];

export type Lens = { mm: number; es: string; hint: string; promptEn: string; promptEs: string };

export const LENSES: Lens[] = [
  { mm: 14, es: "Ultra gran angular", hint: "Entra todo. Deforma bordes y caras cerca. Escala épica.", promptEn: "ultra-wide 14mm lens with exaggerated perspective", promptEs: "lente ultra gran angular de 14 mm, perspectiva exagerada" },
  { mm: 24, es: "Gran angular", hint: "Mucho lugar en cuadro, sensación de estar adentro de la escena.", promptEn: "24mm wide-angle lens", promptEs: "lente gran angular de 24 mm" },
  { mm: 35, es: "Angular suave", hint: "El lente del cine de autor y el documental. Natural y cercano.", promptEn: "35mm lens", promptEs: "lente de 35 mm" },
  { mm: 50, es: "Normal", hint: "Parecido a como ve el ojo. Sin deformar.", promptEn: "50mm standard lens", promptEs: "lente normal de 50 mm" },
  { mm: 85, es: "Tele corto", hint: "El de retrato. Favorece caras y acerca el fondo.", promptEn: "85mm portrait lens", promptEs: "lente de retrato de 85 mm" },
  { mm: 135, es: "Tele", hint: "Comprime: el fondo se ve grande y pegado a la persona.", promptEn: "135mm telephoto lens with compressed perspective", promptEs: "teleobjetivo de 135 mm, perspectiva comprimida" },
  { mm: 200, es: "Tele largo", hint: "Fondo enorme y muy borroso. Look de espía o de deporte.", promptEn: "200mm long telephoto lens, strongly compressed background", promptEs: "teleobjetivo largo de 200 mm, fondo muy comprimido" },
];

export const APERTURES = [1.4, 1.8, 2.8, 4, 5.6, 8, 11, 16];

// Manual pro: third stops, a wider range.
export const PRO_APERTURES = [1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.5, 2.8, 3.2, 3.5, 4, 4.5, 5, 5.6, 6.3, 7.1, 8, 9, 10, 11, 13, 14, 16, 18, 20, 22];

export const PRO_LIMITS = {
  lens: [12, 300],
  height: [0.1, 12],
  distance: [0.3, 120],
  background: [0.3, 300],
} as const;

export const apertureHint = (n: number) =>
  n <= 2
    ? "Muy abierto: entra mucha luz y el fondo se derrite."
    : n <= 4
      ? "Abierto: fondo suave, la persona se despega."
      : n <= 8
        ? "Medio: casi todo se entiende, el fondo apenas suave."
        : "Cerrado: todo nítido, de adelante hasta el fondo.";

export type Focus = Opt;

export const FOCUS: Focus[] = [
  { id: "subject", es: "En la persona", en: "Focus on subject", hint: "Lo normal: la persona nítida.", promptEn: "focus locked on the subject's eyes", promptEs: "foco en los ojos de la persona" },
  { id: "background", es: "En el fondo", en: "Focus on background", hint: "La persona queda borrosa y el fondo nítido. Para revelar algo.", promptEn: "focus on the background, the subject out of focus", promptEs: "foco en el fondo, la persona desenfocada" },
  { id: "foreground", es: "En lo de adelante", en: "Foreground focus", hint: "Algo cerca de la cámara nítido y la persona borrosa detrás.", promptEn: "focus on the foreground element, the subject soft behind it", promptEs: "foco en el primer término, la persona suave detrás" },
];

export type Move = Opt;

export const MOVES: Move[] = [
  { id: "static", es: "Fija", en: "Static shot", hint: "La cámara no se mueve. Calma, observación.", promptEn: "static locked-off camera", promptEs: "cámara fija" },
  { id: "dollyin", es: "Travelling hacia adelante", en: "Dolly in", hint: "La cámara se acerca despacio. Sube la intensidad.", promptEn: "slow dolly in toward the subject", promptEs: "travelling lento hacia la persona" },
  { id: "dollyout", es: "Travelling hacia atrás", en: "Dolly out", hint: "La cámara se aleja. Revela el lugar, deja sola a la persona.", promptEn: "slow dolly out revealing the surroundings", promptEs: "travelling hacia atrás que revela el lugar" },
  { id: "truck", es: "Travelling lateral", en: "Tracking shot", hint: "La cámara acompaña de costado. Para caminatas.", promptEn: "lateral tracking shot moving alongside the subject", promptEs: "travelling lateral acompañando a la persona" },
  { id: "pan", es: "Paneo", en: "Pan", hint: "La cámara gira en su lugar, de izquierda a derecha.", promptEn: "slow pan from left to right", promptEs: "paneo lento de izquierda a derecha" },
  { id: "crane", es: "Grúa", en: "Crane up", hint: "La cámara sube. Final de escena, sensación épica.", promptEn: "crane shot rising up", promptEs: "plano de grúa que sube" },
  { id: "orbit", es: "Giro alrededor", en: "Orbit shot", hint: "La cámara da vueltas alrededor de la persona.", promptEn: "orbiting camera circling the subject", promptEs: "cámara que gira alrededor de la persona" },
  { id: "handheld", es: "Cámara en mano", en: "Handheld", hint: "Tiembla un poco. Realismo, urgencia, documental.", promptEn: "handheld camera with subtle natural shake", promptEs: "cámara en mano con leve temblor" },
  { id: "vertigo", es: "Efecto vértigo", en: "Dolly zoom", hint: "La persona queda igual y el fondo se estira. Shock, revelación.", promptEn: "dolly zoom (vertigo effect), background stretching behind the subject", promptEs: "efecto vértigo, el fondo se estira detrás de la persona" },
];

export type Light = Opt & { sky: [string, string]; ground: string; lights: number; key: string; subject: string; rim?: string };

export const LIGHTS: Light[] = [
  { id: "golden", es: "Hora dorada", en: "Golden hour", hint: "Atardecer: luz cálida, baja, de costado. Favorece a todos.", promptEn: "golden hour backlight, warm low sun", promptEs: "luz de hora dorada a contraluz, sol bajo y cálido", sky: ["#f3b36b", "#f7dcae"], ground: "#6b5a44", lights: 0.5, key: "#ffc070", subject: "#3a2c24", rim: "#ffcf8a" },
  { id: "blue", es: "Hora azul", en: "Blue hour", hint: "Justo después del atardecer: cielo azul profundo y luces prendidas.", promptEn: "blue hour, deep blue sky with city lights on", promptEs: "hora azul, cielo azul profundo con luces encendidas", sky: ["#1f3566", "#4f6fa8"], ground: "#232a3a", lights: 1, key: "#9fb6ff", subject: "#1b2030", rim: "#ffb46a" },
  { id: "noon", es: "Mediodía", en: "Midday sun", hint: "Sol arriba, sombras duras. Verano, calor, crudeza.", promptEn: "harsh midday sunlight with hard shadows", promptEs: "sol de mediodía, sombras duras", sky: ["#7fb6ea", "#cfe6f7"], ground: "#8a8270", lights: 0, key: "#ffffff", subject: "#4a4038" },
  { id: "overcast", es: "Nublado", en: "Overcast", hint: "Luz pareja y suave, sin sombras. Melancolía o naturalidad.", promptEn: "soft overcast daylight", promptEs: "luz suave de día nublado", sky: ["#a9adb2", "#d6d8da"], ground: "#6e6f6a", lights: 0.1, key: "#e8eaec", subject: "#3d3d3d" },
  { id: "night", es: "Noche neón", en: "Neon night", hint: "Noche con carteles de colores. Ciudad, misterio, videoclip.", promptEn: "night scene lit by neon signs, magenta and cyan", promptEs: "noche iluminada con neones magenta y cian", sky: ["#0a0b16", "#1a1036"], ground: "#120f1c", lights: 1, key: "#ff3fb4", subject: "#120d1a", rim: "#3fe0ff" },
  { id: "studio", es: "Estudio", en: "Studio lighting", hint: "Fondo liso y luz controlada. Producto, entrevista, retrato limpio.", promptEn: "clean studio lighting, soft key light on a seamless backdrop", promptEs: "luz de estudio limpia sobre fondo liso", sky: ["#3a3d42", "#55595f"], ground: "#3a3d42", lights: 0, key: "#ffffff", subject: "#26282c" },
];

export type Aspect = { id: string; es: string; ratio: number; promptEn: string };

export const ASPECTS: Aspect[] = [
  { id: "16:9", es: "16:9 horizontal", ratio: 16 / 9, promptEn: "16:9" },
  { id: "9:16", es: "9:16 vertical", ratio: 9 / 16, promptEn: "9:16 vertical" },
  { id: "1:1", es: "1:1 cuadrado", ratio: 1, promptEn: "1:1 square" },
  { id: "2.39:1", es: "2.39:1 cine", ratio: 2.39, promptEn: "2.39:1 anamorphic widescreen" },
];

export type Config = {
  shot: string;
  angle: string;
  lens: number;
  aperture: number;
  focus: string;
  move: string;
  light: string;
  aspect: string;
  foreground: boolean;
  scene: string;
  // Manual pro: the camera is placed by hand instead of derived from shot size and angle.
  pro: boolean;
  camHeight: number; // metres above the floor
  distance: number; // camera to subject, metres
  background: number; // subject to background, metres
};

export const DEFAULT_CONFIG: Config = {
  shot: "cu",
  angle: "eye",
  lens: 85,
  aperture: 1.8,
  focus: "subject",
  move: "dollyin",
  light: "golden",
  aspect: "16:9",
  foreground: false,
  scene: "",
  pro: false,
  camHeight: 1.63,
  distance: 1.2,
  background: 6,
};

export type Preset = { id: string; name: string; note: string; config: Partial<Config> };

export const PRESETS: Preset[] = [
  { id: "retrato", name: "Retrato de cine", note: "Cara nítida, fondo derretido, luz de atardecer.", config: { shot: "cu", angle: "eye", lens: 85, aperture: 1.8, focus: "subject", move: "dollyin", light: "golden", foreground: false } },
  { id: "entrevista", name: "Entrevista", note: "Plano medio limpio, fondo suave pero legible.", config: { shot: "ms", angle: "eye", lens: 50, aperture: 2.8, focus: "subject", move: "static", light: "studio", foreground: false } },
  { id: "vlog", name: "Vlog", note: "Angular cerca, cámara en mano, todo se entiende.", config: { shot: "ms", angle: "eye", lens: 24, aperture: 4, focus: "subject", move: "handheld", light: "overcast", aspect: "9:16", foreground: false } },
  { id: "epico", name: "Paisaje épico", note: "Persona mínima, lugar gigante, todo nítido.", config: { shot: "xws", angle: "eye", lens: 24, aperture: 11, focus: "subject", move: "crane", light: "golden", aspect: "2.39:1", foreground: false } },
  { id: "tension", name: "Tensión", note: "Inclinado y en mano, de noche. Algo va a pasar.", config: { shot: "mcu", angle: "dutch", lens: 35, aperture: 2.8, focus: "subject", move: "handheld", light: "night", foreground: false } },
  { id: "revelacion", name: "Revelación", note: "Lo de adelante nítido, la persona esperando detrás.", config: { shot: "ms", angle: "eye", lens: 50, aperture: 1.4, focus: "foreground", move: "static", light: "blue", foreground: true } },
  { id: "poder", name: "Poder", note: "Contrapicado con tele: la persona domina el cuadro.", config: { shot: "cs", angle: "low", lens: 135, aperture: 2.8, focus: "subject", move: "dollyin", light: "noon", foreground: false } },
  { id: "vertigo", name: "Vértigo", note: "La persona quieta y el mundo que se estira detrás.", config: { shot: "mcu", angle: "eye", lens: 50, aperture: 4, focus: "subject", move: "vertigo", light: "night", foreground: false } },
];

export const byId = <T extends { id: string }>(list: T[], id: string): T =>
  list.find((o) => o.id === id) ?? list[0];

// Nearest catalogued lens. Manual pro allows any focal length, so a lens between
// two entries borrows the closer one's description and gets a generic prompt.
export const lensFor = (mm: number): Lens => {
  const exact = LENSES.find((l) => l.mm === mm);
  if (exact) return exact;
  const near = LENSES.reduce((a, b) => (Math.abs(Math.log(b.mm / mm)) < Math.abs(Math.log(a.mm / mm)) ? b : a));
  return { ...near, mm, promptEn: `${mm}mm lens`, promptEs: `lente de ${mm} mm` };
};

// Shot size that matches a frame height at the subject plane (closest on a log scale).
export const shotForHeight = (h: number): Shot =>
  SHOTS.reduce((a, b) => (Math.abs(Math.log(b.heightM / h)) < Math.abs(Math.log(a.heightM / h)) ? b : a));

// Camera tilt (degrees, positive looking down) to the angle it reads as.
export const angleForTilt = (deg: number, dutch: boolean): Angle =>
  dutch ? ANGLES[3] : deg > 8 ? ANGLES[1] : deg < -8 ? ANGLES[2] : ANGLES[0];
