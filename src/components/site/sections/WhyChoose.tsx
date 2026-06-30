import { Award, ShieldCheck, HeartHandshake, Stethoscope } from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "Higiene rigorosa",
    text: "Materiais esterilizados em autoclave a cada atendimento.",
  },
  {
    icon: Award,
    title: "Formação especializada",
    text: "Anos de experiência em podologia clínica e estética.",
  },
  {
    icon: HeartHandshake,
    title: "Atendimento humano",
    text: "Escuta atenta e plano de tratamento personalizado para você.",
  },
  {
    icon: Stethoscope,
    title: "Técnica atualizada",
    text: "Equipamentos modernos e protocolos baseados em evidência.",
  },
];

export function WhyChoose() {
  return (
    <section className="bg-primary py-20 text-primary-foreground md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 md:grid-cols-[1fr_2fr] md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-secondary">Diferenciais</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl">
              Por que escolher
              <br />
              <span className="italic text-secondary">a nossa clínica</span>
            </h2>
          </div>
          <p className="text-primary-foreground/80">
            Acreditamos que cuidar dos pés é cuidar do corpo inteiro. Por isso, cada detalhe — da
            recepção ao protocolo técnico — é pensado para o seu conforto e segurança.
          </p>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-primary-foreground/10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div key={it.title} className="bg-primary p-7">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-secondary/20 text-secondary">
                <it.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-xl">{it.title}</h3>
              <p className="mt-2 text-sm text-primary-foreground/75">{it.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
