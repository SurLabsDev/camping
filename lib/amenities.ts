import type { IconName } from "@/components/Icon";

export type Amenity = {
  key: string;
  label: string;
  icon: IconName;
};

// Características pensadas para lugares REMOTOS donde tirar la carpa
// (no campings con servicios). Las claves se guardan en places.amenities (text[]).
export const AMENITIES: Amenity[] = [
  { key: "acceso_auto", label: "Se llega en auto", icon: "car" },
  { key: "acceso_caminando", label: "Hay que caminar", icon: "footprints" },
  { key: "agua_cerca", label: "Agua cerca (río/arroyo)", icon: "waves" },
  { key: "agua_potable", label: "Agua potable", icon: "droplet" },
  { key: "fogon", label: "Se puede hacer fuego", icon: "flame" },
  { key: "sombra", label: "Sombra / árboles", icon: "trees" },
  { key: "reparo_viento", label: "Reparo del viento", icon: "wind" },
  { key: "vista", label: "Buena vista", icon: "mountain" },
  { key: "senal_celular", label: "Señal de celular", icon: "signal" },
  { key: "apto_perro", label: "Apto perros", icon: "dog" },
  { key: "bano", label: "Tiene baño", icon: "bath" },
  { key: "campo_privado", label: "Campo privado (pedir permiso)", icon: "fence" },
];

export const AMENITIES_BY_KEY: Record<string, Amenity> = Object.fromEntries(
  AMENITIES.map((a) => [a.key, a]),
);

export function amenityLabel(key: string): string {
  return AMENITIES_BY_KEY[key]?.label ?? key;
}
