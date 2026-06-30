import { useState } from "react";
import { ReactCompareSlider, ReactCompareSliderImage } from "react-compare-slider";
import { ChevronLeft, ChevronRight, MoveHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

import before1 from "@/assets/before-1.jpeg";
import after1 from "@/assets/after-1.jpeg";
import before2 from "@/assets/before-2.jpeg";
import after2 from "@/assets/after-2.jpeg";
import before3 from "@/assets/before-3.jpeg";
import after3 from "@/assets/after-3.jpeg";

const cases = [
  {
    title: "Unha encravada",
    description: "Correção indolor da curvatura da unha com alívio imediato.",
    before: before1,
    after: after1,
  },
  {
    title: "Calosidades & fissuras",
    description: "Remoção segura e hidratação profunda das regiões afetadas.",
    before: before2,
    after: after2,
  },
  {
    title: "Cuidado integral",
    description: "Tratamento estético e clínico para devolver a saúde dos pés.",
    before: before3,
    after: after3,
  },
];

export function BeforeAfter() {
  const [i, setI] = useState(0);
  const current = cases[i];

  const next = () => setI((v) => (v + 1) % cases.length);
  const prev = () => setI((v) => (v - 1 + cases.length) % cases.length);

  return (
    <section
      id="antes-depois"
      className="bg-gradient-to-b from-accent/30 to-background py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-secondary">Resultados reais</p>
          <h2 className="mt-3 font-display text-4xl text-foreground md:text-5xl">
            Antes &amp; depois
          </h2>
          <p className="mt-4 text-muted-foreground">
            Arraste o controle para revelar a transformação. Cada tratamento é planejado de acordo
            com a necessidade de cada cliente.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_320px] lg:items-center">
          <div className="relative overflow-hidden rounded-3xl border border-border shadow-elegant">
            <ReactCompareSlider
              itemOne={
                <ReactCompareSliderImage
                  src={current.before}
                  alt={`${current.title} — antes`}
                  style={{ objectFit: "cover" }}
                />
              }
              itemTwo={
                <ReactCompareSliderImage
                  src={current.after}
                  alt={`${current.title} — depois`}
                  style={{ objectFit: "cover" }}
                />
              }
              style={{ height: "min(70vh, 560px)" }}
            />
            <div className="pointer-events-none absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">
              Antes
            </div>
            <div className="pointer-events-none absolute right-4 top-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur">
              Depois
            </div>
            <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-background/85 px-3 py-1.5 text-xs text-muted-foreground backdrop-blur">
              <MoveHorizontal className="h-3.5 w-3.5" />
              Arraste para comparar
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">
                Caso {i + 1} de {cases.length}
              </p>
              <h3 className="mt-2 font-display text-3xl text-foreground">{current.title}</h3>
              <p className="mt-3 text-muted-foreground">{current.description}</p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={prev}
                aria-label="Caso anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={next}
                aria-label="Próximo caso"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
              <div className="ml-3 flex gap-1.5">
                {cases.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setI(idx)}
                    aria-label={`Ver caso ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === i ? "w-8 bg-primary" : "w-4 bg-border"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
