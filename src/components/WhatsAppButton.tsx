"use client";

import { MessageCircle } from "lucide-react";
import { SITE_INFO, whatsappLink } from "@/lib/site-info";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(`Hi ${SITE_INFO.name}, I'd like to know more about your sarees.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="hidden md:flex fixed bottom-6 left-6 z-40 bg-[#25D366] text-white rounded-full p-3.5 shadow-lg hover:opacity-90 transition-opacity"
    >
      <MessageCircle size={22} />
    </a>
  );
}
