import { motion } from "framer-motion";
import { MessageCircle, ArrowDown, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { whatsappUrl, defaultBookingMessage } from "@/lib/whatsapp";
import { siteConfig } from "@/lib/site-config";
import heroImg from "@/assets/hero.jpg";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-accent/40 via-background to-secondary/20" />
      <div className="absolute -top-32 -right-32 -z-10 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center md:py-28">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-secondary" />
            Podologia clínica e estética
          </div>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] text-foreground md:text-6xl">
            Pés saudáveis, <span className="italic text-secondary">passos leves</span>.
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            {siteConfig.tagline}. Atendimento da podologista{" "}
            <span className="font-medium text-foreground">{siteConfig.name}</span> com técnica,
            higiene e acolhimento.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              asChild
              size="lg"
              className="rounded-full bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
            >
              <a
                href={whatsappUrl(defaultBookingMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                Agendar pelo WhatsApp
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <a href="#servicos">
                Ver serviços
                <ArrowDown className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>

          <div className="mt-10 flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-secondary" />
              Material esterilizado
            </div>
            <div className="hidden h-4 w-px bg-border sm:block" />
            <div className="hidden items-center gap-2 sm:flex">
              <Sparkles className="h-4 w-4 text-secondary" />
              Atendimento humanizado
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-secondary/40 to-nude/60 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border shadow-elegant">
            <img
              src={heroImg}
              alt="Atendimento profissional de podologia em clínica moderna"
              width={1280}
              height={1280}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-border bg-card p-4 shadow-soft sm:block">
            <p className="text-xs text-muted-foreground">Atendimento</p>
            <p className="font-display text-lg text-foreground">{siteConfig.hours.range}</p>
            <p className="text-xs text-muted-foreground">{siteConfig.hours.weekdays}</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
