"use client";

import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { URUGUAY_CENTER, URUGUAY_DEFAULT_ZOOM } from "@/lib/departamentos";
import { pickIcon } from "./leafletIcons";

type LatLng = { lat: number; lng: number };

type Props = {
  value: LatLng | null;
  onChange: (v: LatLng) => void;
};

function ClickHandler({ onChange }: { onChange: (v: LatLng) => void }) {
  useMapEvents({
    click(e) {
      onChange({ lat: e.latlng.lat, lng: e.latlng.lng });
    },
  });
  return null;
}

export default function LocationPicker({ value, onChange }: Props) {
  return (
    <MapContainer
      center={value ? [value.lat, value.lng] : URUGUAY_CENTER}
      zoom={value ? 12 : URUGUAY_DEFAULT_ZOOM}
      scrollWheelZoom
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler onChange={onChange} />
      {value && <Marker position={[value.lat, value.lng]} icon={pickIcon()} />}
    </MapContainer>
  );
}
