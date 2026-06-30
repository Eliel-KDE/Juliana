import { siteConfig } from "./site-config";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsapp.raw}?text=${encodeURIComponent(message)}`;
}

export const defaultBookingMessage = `Olá Juliana! Gostaria de agendar uma consulta de podologia. Pode me indicar os horários disponíveis?`;

export function buildBookingMessage(opts: {
  name?: string;
  service?: string;
  preferredDate?: string;
  notes?: string;
}): string {
  const lines = [`Olá Juliana! Gostaria de agendar uma consulta de podologia.`, ""];
  if (opts.name) lines.push(`• Nome: ${opts.name}`);
  if (opts.service) lines.push(`• Serviço desejado: ${opts.service}`);
  if (opts.preferredDate) lines.push(`• Preferência de data/horário: ${opts.preferredDate}`);
  if (opts.notes) lines.push(`• Observações: ${opts.notes}`);
  lines.push("", "Aguardo o seu retorno, obrigado(a)!");
  return lines.join("\n");
}
