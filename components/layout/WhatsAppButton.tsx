import { MessageCircle } from "lucide-react";
import { clinic, waHref } from "@/data/clinic";

/** Single floating action — WhatsApp, as on the reference site. */
export default function WhatsAppButton() {
  return (
    <a
      href={waHref(clinic.whatsapp, "Hi, I'd like to book an appointment.")}
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-ink text-white shadow-lg transition-transform hover:scale-105 hover:bg-pink pb-[env(safe-area-inset-bottom)] sm:bottom-7 sm:right-7"
    >
      <MessageCircle size={24} />
    </a>
  );
}
