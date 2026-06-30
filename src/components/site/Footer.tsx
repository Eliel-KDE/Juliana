import { Link } from "@tanstack/react-router";
import { Clock, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="border-t border-border bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <h3 className="font-display text-2xl">{siteConfig.name}</h3>
          <p className="mt-1 text-sm uppercase tracking-[0.18em] text-primary-foreground/70">
            {siteConfig.role}
          </p>
          <p className="mt-4 max-w-xs text-sm text-primary-foreground/80">
            {siteConfig.tagline}. Atendimento humanizado em ambiente totalmente higienizado.
          </p>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
            <span>
              {siteConfig.hours.weekdays}
              <br />
              {siteConfig.hours.range}
            </span>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
            <a href={`tel:+${siteConfig.whatsapp.raw}`} className="hover:underline">
              {siteConfig.whatsapp.display}
            </a>
          </div>
        </div>

        <div className="text-sm">
          <h4 className="mb-3 font-display text-lg">Navegação</h4>
          <ul className="space-y-2">
            <li>
              <Link to="/" className="text-primary-foreground/80 hover:text-primary-foreground">
                Início
              </Link>
            </li>
            <li>
              <Link
                to="/servicos"
                className="text-primary-foreground/80 hover:text-primary-foreground"
              >
                Serviços
              </Link>
            </li>
            <li>
              <Link
                to="/sobre"
                className="text-primary-foreground/80 hover:text-primary-foreground"
              >
                Sobre
              </Link>
            </li>
            <li>
              <Link
                to="/contato"
                className="text-primary-foreground/80 hover:text-primary-foreground"
              >
                Contato
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10">
        <div className="mx-auto max-w-6xl px-5 py-5 text-xs text-primary-foreground/60">
          © {new Date().getFullYear()} {siteConfig.name} — Podologia. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
