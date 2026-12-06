# Encuadre

Armador de planos de cámara para escribir prompts de video e imagen con IA (Google Flow, Veo y similares).

Elegís tamaño de plano, ángulo, lente, apertura, foco, movimiento, luz y formato. La vista muestra cómo quedaría el plano y la app arma el prompt en inglés (con la traducción al español abajo) y un JSON con la configuración de cámara, listos para copiar.

**Usala acá:** https://joakozarza.github.io/encuadre/

## Qué tiene

- Vista del plano con encuadre, compresión del lente y desenfoque calculados con óptica de lente fino (sensor full frame), no a ojo.
- Regla de la zona nítida: dónde empieza y termina lo que queda enfocado.
- Modo **Manual pro**: perillas para altura de cámara, distancia a la persona, distancia del fondo, lente libre (12–300 mm) y apertura en tercios (f/1.2–f/22). La app te dice qué plano y ángulo resultan, y el prompt suma las medidas exactas.
- Presets: retrato de cine, entrevista, vlog, paisaje épico, tensión, revelación, poder, vértigo.
- Exportar en texto o JSON con un toque.
- Glosario en criollo de todos los términos.
- La configuración queda en la URL: guardala o compartila como link.

## Correr en tu compu

```bash
npm install
npm run dev
npm test
```

## Créditos

La parte de óptica sigue el modelo de [depth-of-field](https://github.com/jherr/depth-of-field) de Jack Herrington (MIT).
