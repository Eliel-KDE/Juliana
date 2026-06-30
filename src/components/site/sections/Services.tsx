import { motion } from "framer-motion";
import {
  Sparkles,
  HandHeart,
  ShieldCheck,
  Flower2,
  Footprints,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site-config";

const icons: Record<string, LucideIcon> = {
  Sparkles,
  HandHeart,
  ShieldCheck,
  Flower2,
  Footprints,
};

export function Services() {
  return (
    <section id="servicos" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-secondary">Serviços</p>
          <h2 className="mt-3 font-display text-4xl text-foreground md:text-5xl">
            Tratamentos que cuidam de verdade
          </h2>
          <p className="mt-4 text-muted-foreground">
            Protocolos personalizados para cada necessidade, com produtos de qualidade clínica e
            ambiente totalmente higienizado.
          </p>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((svc, i) => {
            const Icon = icons[svc.icon] ?? Sparkles;
            return (
              <motion.div
                key={svc.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-soft"
              >
                <div className="absolute -top-12 -right-12 h-32 w-32 rounded-full bg-secondary/10 transition-transform group-hover:scale-150" />
                <div className="relative">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl text-foreground">{svc.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {svc.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
