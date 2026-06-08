"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import RatingStars from "./RatingStars";
import { Icon } from "./Icon";

export default function ReviewForm({ placeId }: { placeId: string }) {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (website) return; // bot
    if (rating < 1) {
      setError("Elegí un puntaje de 1 a 5 estrellas.");
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("reviews").insert({
      place_id: placeId,
      rating,
      comment: comment.trim() || null,
      author_name: authorName.trim() || null,
    });
    if (error) {
      setError(error.message);
      setSubmitting(false);
      return;
    }
    setDone(true);
    setRating(0);
    setComment("");
    setAuthorName("");
    setSubmitting(false);
    router.refresh(); // recarga el server component con la nueva reseña
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border border-gray-200 p-4 bg-white">
      <h3 className="font-semibold text-bosque-800">Dejá tu reseña</h3>

      {done && (
        <p className="text-sm text-bosque-600 inline-flex items-center gap-1.5">
          <Icon name="circle-check" size={16} />
          ¡Gracias por tu reseña!
        </p>
      )}

      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />

      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Tu puntaje:</span>
        <RatingStars value={rating} editable size="lg" onChange={setRating} />
      </div>

      <textarea
        rows={3}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Contanos cómo estuvo tu experiencia (opcional)"
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-bosque-500 focus:outline-none focus:ring-1 focus:ring-bosque-500"
      />

      <input
        type="text"
        value={authorName}
        onChange={(e) => setAuthorName(e.target.value)}
        placeholder="Tu nombre (opcional)"
        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-bosque-500 focus:outline-none focus:ring-1 focus:ring-bosque-500"
      />

      {error && <p className="text-xs text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-full bg-bosque-600 hover:bg-bosque-700 disabled:opacity-60 text-white font-semibold px-5 py-2 text-sm transition-colors"
      >
        {submitting ? "Enviando…" : "Enviar reseña"}
      </button>
    </form>
  );
}
