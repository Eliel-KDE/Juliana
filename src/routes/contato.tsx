import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { BookingForm } from "@/components/site/sections/BookingForm";

export const Route = createFileRoute("/contato")({
  head: () => ({
    meta: [
      { title: "Contato e Agendamento — Juliana Corrêa Podologia" },
      {
        name: "description",
        content: "Agende sua consulta pelo WhatsApp com a clínica de podologia da Juliana Corrêa.",
      },
      { property: "og:title", content: "Contato — Juliana Corrêa Podologia" },
      {
        property: "og:description",
        content: "Agende sua consulta pelo WhatsApp com a clínica de podologia.",
      },
      { property: "og:url", content: "/contato" },
    ],
    links: [{ rel: "canonical", href: "/contato" }],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <SiteLayout>
      <div className="bg-gradient-to-b from-accent/40 to-background pt-16 pb-4 md:pt-24">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-secondary">Contato</p>
          <h1 className="mt-3 font-display text-5xl text-foreground md:text-6xl">
            Vamos conversar
          </h1>
          <p className="mt-4 text-muted-foreground">
            Estamos prontos para receber você. Agende seu horário pelo WhatsApp.
          </p>
        </div>
      </div>
      <BookingForm />
    </SiteLayout>
  );
}
