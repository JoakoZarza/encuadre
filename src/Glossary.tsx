import { ANGLES, FOCUS, LENSES, LIGHTS, MOVES, SHOTS } from "./data.ts";

const BASICS = [
  { es: "Distancia focal", en: "Focal length", hint: "Los milímetros del lente. Pocos mm = entra mucho (angular). Muchos mm = entra poco y el fondo se agranda (tele)." },
  { es: "Apertura", en: "Aperture (f-stop)", hint: "Qué tan abierto está el lente. Número chico (f/1.8) = fondo borroso. Número grande (f/11) = todo nítido." },
  { es: "Profundidad de campo", en: "Depth of field", hint: "La franja que queda nítida, de adelante hacia atrás. Poca = solo la persona; mucha = todo." },
  { es: "Bokeh", en: "Bokeh", hint: "Las bolitas de luz suaves que aparecen cuando las luces del fondo están desenfocadas." },
  { es: "Compresión", en: "Lens compression", hint: "Con tele, el fondo parece más grande y más pegado a la persona." },
  { es: "Regla de tercios", en: "Rule of thirds", hint: "Dividir el cuadro en 3×3 y poner los ojos o el sujeto sobre una de las líneas." },
];

function Block({ title, rows }: { title: string; rows: { es: string; en: string; hint: string }[] }) {
  return (
    <section className="gl-block">
      <h2>{title}</h2>
      <dl>
        {rows.map((r) => (
          <div key={r.en} className="gl-row">
            <dt>
              {r.es} <span lang="en">{r.en}</span>
            </dt>
            <dd>{r.hint}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Glossary() {
  return (
    <div className="glossary">
      <Block title="Lo básico" rows={BASICS} />
      <Block title="Tamaños de plano" rows={SHOTS} />
      <Block title="Ángulos" rows={ANGLES} />
      <Block title="Lentes" rows={LENSES.map((l) => ({ es: `${l.mm} mm · ${l.es}`, en: `${l.mm}mm`, hint: l.hint }))} />
      <Block title="Foco" rows={FOCUS} />
      <Block title="Movimientos" rows={MOVES} />
      <Block title="Luz" rows={LIGHTS} />
    </div>
  );
}
