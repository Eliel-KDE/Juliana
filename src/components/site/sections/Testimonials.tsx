import { Star } from "lucide-react";

const items = [
  {
    name: "Maria F.",
    role: "Cliente desde 2022",
    text: "A Juliana é uma profissional excepcional. Sofri muito com unha encravada e em uma sessão tive alívio total. Recomendo de olhos fechados.",
  },
  {
    name: "Carlos M.",
    role: "Cliente",
    text: "Ambiente impecável e atendimento muito cuidadoso. Sai de cada sessão com os pés renovados.",
  },
  {
    name: "Inês S.",
    role: "Cliente",
    text: "O spa dos pés é uma experiência maravilhosa. Saio relaxada e com a sensação de que estou cuidando da minha saúde.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-secondary">Depoimentos</p>
          <h2 className="mt-3 font-display text-4xl text-foreground md:text-5xl">
            O que dizem os clientes
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <figure
              key={t.name}
              className="flex flex-col rounded-2xl border border-border bg-card p-7 shadow-sm"
            >
              <div className="flex gap-0.5 text-secondary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 text-foreground/90">"{t.text}"</blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="font-medium text-foreground">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
