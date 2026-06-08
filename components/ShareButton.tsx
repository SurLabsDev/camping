"use client";

import { useState } from "react";
import { Icon } from "./Icon";

export default function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function share() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // el usuario canceló; seguimos al fallback
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // sin clipboard: abrimos WhatsApp directamente
      window.open(
        `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
        "_blank",
      );
    }
  }

  return (
    <button
      onClick={share}
      className="inline-flex items-center gap-1.5 rounded-full border border-bosque-300 text-bosque-700 hover:bg-bosque-50 px-4 py-1.5 text-sm font-medium transition-colors"
    >
      <Icon name="share-2" size={14} />
      {copied ? "¡Link copiado!" : "Compartir"}
    </button>
  );
}
