import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import type { PromptOut } from "./prompt.ts";

type Tab = "text" | "json";

export function PromptPanel({ out, scene, onScene }: { out: PromptOut; scene: string; onScene: (s: string) => void }) {
  const [tab, setTab] = useState<Tab>("text");
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(null), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async (what: "en" | "json") => {
    const text = what === "en" ? out.en : out.json;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(what);
  };

  return (
    <section className="prompt" aria-label="Prompt">
      <div className="field">
        <label className="field-label" htmlFor="scene">
          ¿Qué pasa en la escena?
        </label>
        <textarea
          id="scene"
          rows={2}
          value={scene}
          placeholder="Ej: a woman drinking mate on a balcony"
          onChange={(e) => onScene(e.target.value)}
        />
        <p className="hint">Opcional. En inglés funciona mejor, pero Flow entiende español.</p>
      </div>

      <div className="tabs" role="tablist" aria-label="Formato">
        <button role="tab" type="button" aria-selected={tab === "text"} onClick={() => setTab("text")}>
          Texto
        </button>
        <button role="tab" type="button" aria-selected={tab === "json"} onClick={() => setTab("json")}>
          JSON
        </button>
      </div>

      {tab === "text" ? (
        <div className="prompt-body" role="tabpanel">
          <p className="prompt-en" lang="en">
            {out.en}
          </p>
          <p className="prompt-es">{out.es}</p>
        </div>
      ) : (
        <div className="prompt-body" role="tabpanel">
          <pre className="prompt-json" lang="en">
            {out.json}
          </pre>
        </div>
      )}

      <div className="prompt-actions">
        <button type="button" className="btn btn-primary" onClick={() => copy("en")}>
          {copied === "en" ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
          {copied === "en" ? "Copiado" : "Copiar texto"}
        </button>
        <button type="button" className="btn" onClick={() => copy("json")}>
          {copied === "json" ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
          {copied === "json" ? "Copiado" : "Copiar JSON"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        {copied ? "Copiado al portapapeles" : ""}
      </p>
    </section>
  );
}
