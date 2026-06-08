"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { supabase } from "@/lib/supabase";
import type { PlaceWithRating } from "@/lib/types";
import { haversineKm } from "@/lib/distance";
import FiltersBar, { DEFAULT_FILTERS, type Filters } from "./FiltersBar";
import PlaceCard from "./PlaceCard";

// El mapa se importa solo en cliente (Leaflet necesita window).
const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full grid place-items-center bg-bosque-50 text-bosque-600">
      Cargando mapa…
    </div>
  ),
});

type PlaceWithDistance = PlaceWithRating & { distanceKm?: number };

export default function HomeExplorer() {
  const [places, setPlaces] = useState<PlaceWithRating[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [userPos, setUserPos] = useState<{ lat: number; lng: number } | null>(null);
  const [locating, setLocating] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const { data, error } = await supabase
        .from("places_with_rating")
        .select("*")
        .order("created_at", { ascending: false });
      if (cancelled) return;
      if (error) {
        setError(error.message);
      } else {
        setPlaces((data as PlaceWithRating[]) ?? []);
      }
      setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  function handleNearMe() {
    if (filters.nearMe) {
      setFilters({ ...filters, nearMe: false });
      return;
    }
    if (!("geolocation" in navigator)) {
      alert("Tu navegador no soporta geolocalización.");
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserPos({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setFilters((f) => ({ ...f, nearMe: true }));
        setLocating(false);
      },
      () => {
        alert("No pudimos obtener tu ubicación.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  const filtered: PlaceWithDistance[] = useMemo(() => {
    let list: PlaceWithDistance[] = places.filter((p) => {
      if (filters.departamento && p.departamento !== filters.departamento)
        return false;
      if (filters.tipo === "free" && p.is_paid) return false;
      if (filters.tipo === "paid" && !p.is_paid) return false;
      if (filters.minRating > 0 && (p.avg_rating ?? 0) < filters.minRating)
        return false;
      if (
        filters.amenities.length > 0 &&
        !filters.amenities.every((a) => p.amenities.includes(a))
      )
        return false;
      return true;
    });

    if (filters.nearMe && userPos) {
      list = list
        .map((p) => ({
          ...p,
          distanceKm: haversineKm(userPos.lat, userPos.lng, p.lat, p.lng),
        }))
        .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));
    }

    return list;
  }, [places, filters, userPos]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-bosque-800">
          Lugares remotos para acampar en Uruguay
        </h1>
        <p className="text-gray-600 text-sm">
          Spots agrestes y poco conocidos para tirar la carpa —no campings.
          Explorá el mapa, filtrá por lo que buscás y sumá los tuyos.
        </p>
      </div>

      <div className="mb-4">
        <FiltersBar
          filters={filters}
          onChange={setFilters}
          onNearMe={handleNearMe}
          locating={locating}
          resultCount={filtered.length}
        />
      </div>

      <div className="grid lg:grid-cols-[1fr_minmax(320px,420px)] gap-4">
        {/* Mapa */}
        <div className="order-2 lg:order-1 h-[60vh] lg:h-[70vh] rounded-xl overflow-hidden border border-gray-200">
          <MapView
            places={filtered}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

        {/* Lista */}
        <div className="order-1 lg:order-2 lg:h-[70vh] lg:overflow-y-auto space-y-3 pr-1">
          {loading && <p className="text-gray-500">Cargando lugares…</p>}
          {error && (
            <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
              No se pudieron cargar los lugares: {error}
              <br />
              <span className="text-red-500">
                ¿Configuraste las variables de Supabase y corriste el schema.sql?
              </span>
            </div>
          )}
          {!loading && !error && filtered.length === 0 && (
            <div className="rounded-lg bg-arena-100 border border-arena-200 p-4 text-sm text-bosque-700">
              {places.length === 0
                ? "Todavía no hay lugares cargados. ¡Sé el primero en subir uno!"
                : "Ningún lugar coincide con los filtros."}
            </div>
          )}
          {filtered.map((p) => (
            <PlaceCard
              key={p.id}
              place={p}
              active={p.id === selectedId}
              onHover={setSelectedId}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
