"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import Link from "next/link";
import { useEffect } from "react";
import type { PlaceWithRating } from "@/lib/types";
import { URUGUAY_CENTER, URUGUAY_DEFAULT_ZOOM } from "@/lib/departamentos";
import { placeIcon } from "./leafletIcons";
import { Icon } from "./Icon";

type Props = {
  places: PlaceWithRating[];
  selectedId?: string | null;
  onSelect?: (id: string | null) => void;
};

// Mueve el mapa hacia el lugar seleccionado desde la lista.
function FlyToSelected({
  places,
  selectedId,
}: {
  places: PlaceWithRating[];
  selectedId?: string | null;
}) {
  const map = useMap();
  useEffect(() => {
    if (!selectedId) return;
    const p = places.find((pl) => pl.id === selectedId);
    if (p) {
      map.flyTo([p.lat, p.lng], Math.max(map.getZoom(), 11), {
        duration: 0.6,
      });
    }
  }, [selectedId, places, map]);
  return null;
}

export default function MapView({ places, selectedId, onSelect }: Props) {
  return (
    <MapContainer
      center={URUGUAY_CENTER}
      zoom={URUGUAY_DEFAULT_ZOOM}
      scrollWheelZoom
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyToSelected places={places} selectedId={selectedId} />

      {places.map((p) => (
        <Marker
          key={p.id}
          position={[p.lat, p.lng]}
          icon={placeIcon(p.id === selectedId)}
          eventHandlers={{ click: () => onSelect?.(p.id) }}
        >
          <Popup>
            <div className="min-w-[160px]">
              <p className="font-semibold text-bosque-800">{p.name}</p>
              <p className="text-xs text-gray-600">
                {p.departamento} · {p.is_paid ? "De pago" : "Gratis"}
              </p>
              {p.avg_rating != null && (
                <p className="text-xs text-amber-600 inline-flex items-center gap-1">
                  <Icon name="star" size={12} />
                  {p.avg_rating} ({p.review_count})
                </p>
              )}
              <Link
                href={`/lugares/${p.id}`}
                className="text-bosque-600 underline text-sm mt-1 inline-flex items-center gap-1"
              >
                Ver lugar
                <Icon name="arrow-left" size={13} className="rotate-180" />
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
