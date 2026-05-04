import { MessageCircle } from "lucide-react";
import { BUSINESS_INFO } from "../constants";

export function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.phone.replace(/[^0-9]/g, '')}?text=Hi! I would like to know more about your services.`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 animate-bounce-slow"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={30} />
      {/* Optional Ping Effect */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-20 animate-ping"></span>
    </a>
  );
}
