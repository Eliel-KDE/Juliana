import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Quanto tempo dura uma sessão?",
    a: "Em média, entre 45 e 60 minutos. Tratamentos específicos como unha encravada podem ser mais rápidos.",
  },
  {
    q: "É um procedimento doloroso?",
    a: "Não. Trabalhamos com técnicas indolores e materiais adequados para garantir conforto durante toda a sessão.",
  },
  {
    q: "Com que frequência devo ir?",
    a: "Recomendamos manutenção a cada 4 a 6 semanas, mas o intervalo ideal é definido na sua avaliação inicial.",
  },
  {
    q: "Como funcionam a higiene e a esterilização?",
    a: "Todo o instrumental é esterilizado em autoclave e os descartáveis são individuais para cada cliente.",
  },
  {
    q: "Posso ir mesmo sem queixas específicas?",
    a: "Sim! A podologia também é preventiva e estética. O spa dos pés, por exemplo, é uma ótima escolha.",
  },
];

export function FAQ() {
  return (
    <section className="bg-accent/30 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-5">
        <div className="text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-secondary">Dúvidas frequentes</p>
          <h2 className="mt-3 font-display text-4xl text-foreground md:text-5xl">
            Perguntas comuns
          </h2>
        </div>

        <Accordion type="single" collapsible className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="overflow-hidden rounded-2xl border border-border bg-card px-5"
            >
              <AccordionTrigger className="text-left font-medium text-foreground">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
