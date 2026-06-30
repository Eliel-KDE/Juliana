import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Services } from "@/components/site/sections/Services";
import { BookingForm } from "@/components/site/sections/BookingForm";
import { FAQ } from "@/components/site/sections/FAQ";

export const Route = createFileRoute("/servicos")({
  head: () => ({
    meta: [
      { title: "Serviços de Podologia — Juliana Corrêa" },
      {
        name: "description",
        content:
          "Conheça os tratamentos de podologia: unha encravada, calosidades, micose, spa dos pés e reflexologia.",
      },
      { property: "og:title", content: "Serviços de Podologia — Juliana Corrêa" },
      {
        property: "og:description",
        content:
          "Tratamentos clínicos e estéticos para a saúde dos seus pés, com técnica, higiene e acolhimento.",
      },
      { property: "og:url", content: "/servicos" },
    ],
    links: [{ rel: "canonical", href: "/servicos" }],
  }),
  component: ServicosPage,
});

function ServicosPage() {
  return (
    <SiteLayout>
      <div className="bg-gradient-to-b from-accent/40 to-background pt-16 pb-4 md:pt-24">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-secondary">Serviços</p>
          <h1 className="mt-3 font-display text-5xl text-foreground md:text-6xl">
            Tratamentos que cuidam
          </h1>
          <p className="mt-4 text-muted-foreground">
            Cada protocolo é planejado de acordo com a sua necessidade — sempre com material
            esterilizado e produtos de qualidade clínica.
          </p>
        </div>
      </div>
      <Services />
      <BookingForm />
      <FAQ />
    </SiteLayout>
  );
}
