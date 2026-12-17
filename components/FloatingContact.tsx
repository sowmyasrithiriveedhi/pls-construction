"use client";

import { Phone } from "lucide-react";
import { useLanguage } from "../src/context/LanguageContext";
import { translations } from "../src/translations";

export default function FloatingContact() {
  const { lang } = useLanguage();
  const t = translations[lang];

  // Pre-filled WhatsApp message based on language
  const messageText =
    lang === "te"
      ? "నమస్కారం, నాకు నిర్మాణ సామగ్రి వివరాలు కావాలి"
      : "Hello, I want to know about construction materials";

  const message = encodeURIComponent(messageText);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">

      {/* Call Button */}
      <a
        href="tel:+918885577399"
        aria-label={t.call}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-blue-600 text-white shadow-xl hover:scale-110 transition duration-300 animate-bounce"
      >
        <Phone size={22} />

        {/* Tooltip */}
        <span className="absolute right-16 whitespace-nowrap bg-white text-slate-800 text-sm px-3 py-1 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition font-medium">
          {t.call}
        </span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={`https://wa.me/918885577399?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.whatsapp}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full hover:scale-110 transition duration-300 animate-pulse"
      >
        <img
          src="/images/whatsapp-icon.png"
          alt={t.whatsapp}
          className="w-14 h-14 object-contain drop-shadow-xl"
        />

        {/* Tooltip */}
        <span className="absolute right-16 whitespace-nowrap bg-white text-slate-800 text-sm px-3 py-1 rounded-lg shadow-md opacity-0 group-hover:opacity-100 transition font-medium">
          {t.whatsapp}
        </span>
      </a>

    </div>
  );
}