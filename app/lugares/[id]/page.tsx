import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSupabaseServer } from "@/lib/supabaseServer";
import type { PlaceWithRating, Photo, Review } from "@/lib/types";
import { AMENITIES_BY_KEY } from "@/lib/amenities";
import RatingStars from "@/components/RatingStars";
import { Icon } from "@/components/Icon";
import Gallery from "@/components/Gallery";
import MapEmbed from "@/components/MapEmbed";
import ReviewForm from "@/components/ReviewForm";
import ReviewList from "@/components/ReviewList";
import ShareButton from "@/components/ShareButton";

export const dynamic = "force-dynamic";

async function getData(id: string) {
  const supabase = getSupabaseServer();
  const { data: place } = await supabase
    .from("places_with_rating")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!place) return null;

  const [{ data: photos }, { data: reviews }] = await Promise.all([
    supabase
      .from("photos")
      .select("*")
      .eq("place_id", id)
      .order("created_at", { ascending: true }),
    supabase
      .from("reviews")
      .select("*")
      .eq("place_id", id)
      .order("created_at", { ascending: false }),
  ]);

  return {
    place: place as PlaceWithRating,
    photos: (photos as Photo[]) ?? [],
    reviews: (reviews as Review[]) ?? [],
  };
}

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const data = await getData(params.id);
  if (!data) return { title: "Lugar no encontrado" };
  const { place, photos } = data;
  const desc =
    place.description?.slice(0, 150) ??
    `Lugar para acampar en ${place.departamento}, Uruguay.`;
  return {
    title: place.name,
    description: desc,
    openGraph: {
      title: place.name,
      description: desc,
      images: photos[0] ? [{ url: photos[0].url }] : undefined,
    },
  };
}

export default async function PlacePage({
  params,
}: {
  params: { id: string };
}) {
  const data = await getData(params.id);
  if (!data) notFound();
  const { place, photos, reviews } = data;

  return (
    <div className="mx-auto max-w-3xl px-4 py-6">
      <Link
        href="/"
        className="text-sm text-bosque-600 hover:underline inline-flex items-center gap-1"
      >
        <Icon name="arrow-left" size={15} />
        Volver al mapa
      </Link>

      <div className="flex items-start justify-between gap-4 mt-3">
        <div>
          <h1 className="text-2xl font-bold text-bosque-800">{place.name}</h1>
          <p className="text-gray-500 text-sm mt-0.5 inline-flex items-center gap-1">
            <Icon name="map-pin" size={14} />
            {place.departamento}
          </p>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-sm font-medium ${
            place.is_paid
              ? "bg-amber-100 text-amber-700"
              : "bg-bosque-100 text-bosque-700"
          }`}
        >
          {place.is_paid ? `De pago${place.price ? ` · ${place.price}` : ""}` : "Gratis"}
        </span>
      </div>

      <div className="flex items-center gap-3 mt-2">
        {place.avg_rating != null ? (
          <div className="flex items-center gap-2">
            <RatingStars value={place.avg_rating} />
            <span className="text-sm text-gray-600">
              {place.avg_rating} · {place.review_count} reseña
              {place.review_count === 1 ? "" : "s"}
            </span>
          </div>
        ) : (
          <span className="text-sm text-gray-400">Sin reseñas todavía</span>
        )}
        <div className="ml-auto">
          <ShareButton title={`${place.name} — Donde Acampar Uy`} />
        </div>
      </div>

      <div className="mt-4">
        <Gallery photos={photos} />
      </div>

      {place.description && (
        <p className="text-gray-700 mt-4 whitespace-pre-line">
          {place.description}
        </p>
      )}

      {place.amenities.length > 0 && (
        <div className="mt-5">
          <h2 className="font-semibold text-bosque-800 mb-2">Características</h2>
          <div className="flex flex-wrap gap-2">
            {place.amenities
              .map((key) => AMENITIES_BY_KEY[key])
              .filter(Boolean)
              .map((a) => (
                <span
                  key={a.key}
                  className="inline-flex items-center gap-1.5 rounded-full bg-bosque-50 border border-bosque-200 px-3 py-1 text-sm text-bosque-800"
                >
                  <Icon name={a.icon} size={15} />
                  {a.label}
                </span>
              ))}
          </div>
        </div>
      )}

      <div className="mt-5">
        <h2 className="font-semibold text-bosque-800 mb-2">Ubicación</h2>
        <div className="h-64 rounded-xl overflow-hidden border border-gray-200">
          <MapEmbed lat={place.lat} lng={place.lng} />
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-bosque-600 hover:underline mt-1 inline-flex items-center gap-1"
        >
          Abrir en Google Maps
          <Icon name="external-link" size={13} />
        </a>
      </div>

      <div className="mt-8">
        <h2 className="font-semibold text-bosque-800 mb-3 text-lg">
          Reseñas ({place.review_count})
        </h2>
        <div className="space-y-4">
          <ReviewForm placeId={place.id} />
          <ReviewList reviews={reviews} />
        </div>
      </div>
    </div>
  );
}
