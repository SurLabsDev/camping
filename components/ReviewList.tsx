import type { Review } from "@/lib/types";
import RatingStars from "./RatingStars";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-UY", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ReviewList({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) {
    return (
      <p className="text-sm text-gray-500">
        Todavía no hay reseñas. ¡Sé el primero en dejar una!
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {reviews.map((r) => (
        <li key={r.id} className="rounded-xl border border-gray-200 p-4 bg-white">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-bosque-800">
              {r.author_name || "Anónimo"}
            </span>
            <RatingStars value={r.rating} size="sm" />
          </div>
          {r.comment && (
            <p className="text-sm text-gray-700 mt-1">{r.comment}</p>
          )}
          <p className="text-xs text-gray-400 mt-1">{formatDate(r.created_at)}</p>
        </li>
      ))}
    </ul>
  );
}
