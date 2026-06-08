"use client";

import dynamic from "next/dynamic";

// Wrapper client que carga el mapa solo en el navegador (Leaflet usa window).
const SinglePlaceMap = dynamic(() => import("./SinglePlaceMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full grid place-items-center bg-bosque-50 text-bosque-600">
      Cargando mapa…
    </div>
  ),
});

export default function MapEmbed({ lat, lng }: { lat: number; lng: number }) {
  return <SinglePlaceMap lat={lat} lng={lng} />;
}
