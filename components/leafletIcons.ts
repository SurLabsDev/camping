import L from "leaflet";
import { ICON_BODIES } from "./iconBodies";

// Pin personalizado con divIcon (evita el problema de las imágenes por defecto
// de Leaflet que se rompen con bundlers como Webpack/Next). Lleva el ícono de
// carpa de Lucide en blanco sobre la gota de color.
function pinHtml(color: string) {
  return `
    <div style="position:relative;width:32px;height:42px;">
      <svg width="32" height="42" viewBox="0 0 32 42" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C7.7 0 1 6.7 1 15c0 10.5 13 25.5 14 26.6.5.6 1.5.6 2 0C18 40.5 31 25.5 31 15 31 6.7 24.3 0 16 0z"
          fill="${color}" stroke="white" stroke-width="2"/>
      </svg>
      <span style="position:absolute;top:7px;left:8px;width:16px;height:16px;color:white;line-height:0;">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">${ICON_BODIES.tent}</svg>
      </span>
    </div>`;
}

export function placeIcon(selected: boolean) {
  return L.divIcon({
    className: "",
    html: pinHtml(selected ? "#65a05a" : "#34672d"),
    iconSize: [32, 42],
    iconAnchor: [16, 42],
    popupAnchor: [0, -38],
  });
}

export function pickIcon() {
  return L.divIcon({
    className: "",
    html: pinHtml("#46823c"),
    iconSize: [32, 42],
    iconAnchor: [16, 42],
  });
}
