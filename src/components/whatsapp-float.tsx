import { site } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsapp}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-40 rounded-full bg-[#128C7E] px-4 py-3 text-sm font-semibold text-white shadow-lg"
    >
      WhatsApp
    </a>
  );
}
