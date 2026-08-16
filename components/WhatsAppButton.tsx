"use client";

import { MessageCircle } from "lucide-react";
import { company } from "@/content/site";

export default function WhatsAppButton({ message }: { message?: string }) {
  const text = message ?? "Hi SavorScope, I'd like to enquire about your services.";
  const href = `${company.contact.whatsappHref}?text=${encodeURIComponent(text)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with SavorScope on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-pill bg-[#25D366] px-4 py-3 font-body text-sm font-semibold text-white shadow-lift transition-transform hover:scale-105 sm:bottom-6 sm:right-6"
    >
      <MessageCircle size={18} strokeWidth={2} aria-hidden="true" />
      <span className="hidden sm:inline">Chat with SavorScope</span>
    </a>
  );
}
