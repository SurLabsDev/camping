"use client";

import Link from "next/link";
import type { PlaceWithRating } from "@/lib/types";
import { AMENITIES_BY_KEY } from "@/lib/amenities";
import RatingStars from "./RatingStars";
import { Icon } from "./Icon";

type Props = {
  place: PlaceWithRating & { distanceKm?: number };
  active?: boolean;
  onHover?: (id: string | null) => void;
};

export default function PlaceCard({ place, active, onHover }: Props) {
  return (
    <Link
      href={`/lugares/${place.id}`}
      onMouseEnter={() => onHover?.(place.id)}
      onMouseLeave={() => onHover?.(null)}
      className={`block rounded-xl border p-4 transition-colors ${
        active
          ? "border-bosque-500 bg-bosque-50"
          : "border-gray-200 bg-white hover:border-bosque-300"
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-bosque-800">{place.name}</h3>
        <span
          className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${
            place.is_paid
              ? "bg-amber-100 text-amber-700"
              : "bg-bosque-100 text-bosque-700"
          }`}
        >
          {place.is_paid ? "De pago" : "Gratis"}
        </span>
      </div>

      <p className="text-xs text-gray-500 mt-0.5 inline-flex items-center gap-1">
        <Icon name="map-pin" size={12} />
        {place.departamento}
      </p>

      {place.description && (
        <p className="text-sm text-gray-600 mt-2 line-clamp-2">
          {place.description}
        </p>
      )}

      <div className="flex items-center gap-2 mt-2">
        {place.avg_rating != null ? (
          <>
            <RatingStars value={place.avg_rating} size="sm" />
            <span className="text-xs text-gray-500">
              {place.avg_rating} ({place.review_count})
            </span>
          </>
        ) : (
          <span className="text-xs text-gray-400">Sin reseñas todavía</span>
        )}
        {place.distanceKm != null && (
          <span className="text-xs text-bosque-600 ml-auto">
            a {place.distanceKm.toFixed(0)} km
          </span>
        )}
      </div>

      {place.amenities.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2 text-bosque-600">
          {place.amenities
            .slice(0, 6)
            .map((key) => AMENITIES_BY_KEY[key])
            .filter(Boolean)
            .map((a) => (
              <span key={a.key} title={a.label}>
                <Icon name={a.icon} size={15} />
              </span>
            ))}
        </div>
      )}
    </Link>
  );
}
