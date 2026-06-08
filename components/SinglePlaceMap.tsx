"use client";

import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { placeIcon } from "./leafletIcons";

type Props = {
  lat: number;
  lng: number;
};

export default function SinglePlaceMap({ lat, lng }: Props) {
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={12}
      scrollWheelZoom={false}
      className="h-full w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat, lng]} icon={placeIcon(true)} />
    </MapContainer>
  );
}
