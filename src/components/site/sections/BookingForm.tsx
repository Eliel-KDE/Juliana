import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { services } from "@/lib/site-config";
import { whatsappUrl, buildBookingMessage } from "@/lib/whatsapp";

export function BookingForm() {
  const [name, setName] = useState("");
  const [service, setService] = useState<string>(services[0].title);
  const [preferredDate, setPreferredDate] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = buildBookingMessage({ name, service, preferredDate, notes });
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="agendar" className="bg-background py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-secondary">Agendamento</p>
          <h2 className="mt-3 font-display text-4xl text-foreground md:text-5xl">
            Marque sua consulta
          </h2>
          <p className="mt-4 text-muted-foreground">
            Preencha o formulário e envie diretamente pelo WhatsApp com a sua mensagem já preparada.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 grid gap-5 rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="name">Nome completo</Label>
              <Input
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Como devemos chamá-lo(a)?"
              />
            </div>
            <div className="grid gap-2">
              <Label>Serviço desejado</Label>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {services.map((s) => (
                    <SelectItem key={s.slug} value={s.title}>
                      {s.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="date">Preferência de data e horário</Label>
            <Input
              id="date"
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              placeholder="Ex.: terça à tarde, ou 15/07 às 10h"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="notes">Observações (opcional)</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Conte brevemente o que está sentindo ou o que procura."
              rows={4}
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="mt-2 rounded-full bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Enviar pelo WhatsApp
          </Button>

          <p className="text-center text-xs text-muted-foreground">
            Ao enviar, você será redirecionado para o WhatsApp com a mensagem já pronta.
          </p>
        </form>
      </div>
    </section>
  );
}
