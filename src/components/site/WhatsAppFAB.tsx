import { MessageCircle } from "lucide-react";
import { whatsappUrl, defaultBookingMessage } from "@/lib/whatsapp";

export function WhatsAppFAB() {
  return (
    <a
      href={whatsappUrl(defaultBookingMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar pelo WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3.5 text-whatsapp-foreground shadow-elegant transition-all hover:scale-105 hover:shadow-2xl active:scale-95"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden text-sm font-medium sm:inline">Agendar agora</span>
    </a>
  );
}
