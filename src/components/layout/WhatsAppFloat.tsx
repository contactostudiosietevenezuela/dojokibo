import { MessageCircle } from "lucide-react";
import { getWhatsappUrl } from "@/config/site";

export function WhatsAppFloat() {
  return (
    <a
      href={getWhatsappUrl("Hola, quiero información sobre DojoKibō")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-success shadow-lg transition-transform duration-150 hover:scale-105 active:scale-95"
    >
      <MessageCircle className="size-7 text-white" aria-hidden fill="currentColor" strokeWidth={0} />
    </a>
  );
}
