import { MessageCircle } from "lucide-react";

export default function WhatsAppFAB() {
  const phone = "393520606062";
  const message = encodeURIComponent("Ciao! Vorrei avere informazioni sul Bougary Barber Shop.");
  
  return (
    <a
      href={`https://wa.me/${phone}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
      aria-label="Contattaci su WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
    </a>
  );
}