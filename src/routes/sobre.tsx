import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { WhyChoose } from "@/components/site/sections/WhyChoose";
import { Testimonials } from "@/components/site/sections/Testimonials";
import { siteConfig } from "@/lib/site-config";
import julianaImg from "@/assets/juliana.webp";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: `Sobre ${siteConfig.name} — Podologista` },
      {
        name: "description",
        content: `Conheça ${siteConfig.name}, podologista dedicada à saúde e bem-estar dos seus pés.`,
      },
      { property: "og:title", content: `Sobre ${siteConfig.name} — Podologista` },
      {
        property: "og:description",
        content: `Conheça ${siteConfig.name}, podologista dedicada à saúde e bem-estar dos seus pés.`,
      },
      { property: "og:url", content: "/sobre" },
    ],
    links: [{ rel: "canonical", href: "/sobre" }],
  }),
  component: SobrePage,
});

function SobrePage() {
  return (
    <SiteLayout>
      <section className="bg-gradient-to-b from-accent/40 to-background py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2 md:items-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-secondary/30 to-nude/50 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-border shadow-elegant">
              <img
                src={julianaImg}
                alt={`Retrato de ${siteConfig.name}, podologista`}
                width={800}
                height={1024}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-secondary">Sobre</p>
            <h1 className="mt-3 font-display text-5xl text-foreground md:text-6xl">
              {siteConfig.name}
            </h1>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted-foreground">
              Podologista
            </p>
            <div className="mt-6 space-y-4 text-muted-foreground">
              <p>
                Apaixonada pelo cuidado dos pés, dedico cada atendimento a oferecer conforto, alívio
                e bem-estar. Acredito que a podologia é, antes de tudo, uma forma de cuidar do corpo
                inteiro — afinal, são os pés que nos levam por todos os caminhos.
              </p>
              <p>
                Trabalho com técnica atualizada, higiene rigorosa e escuta atenta para criar um
                plano de tratamento personalizado para cada pessoa.
              </p>
            </div>
          </div>
        </div>
      </section>
      <WhyChoose />
      <Testimonials />
    </SiteLayout>
  );
}
