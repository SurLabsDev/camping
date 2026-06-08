"use client";

import { DEPARTAMENTOS } from "@/lib/departamentos";
import { AMENITIES } from "@/lib/amenities";
import { Icon } from "./Icon";

export type Filters = {
  departamento: string;
  tipo: "all" | "free" | "paid";
  minRating: number;
  amenities: string[];
  nearMe: boolean;
};

export const DEFAULT_FILTERS: Filters = {
  departamento: "",
  tipo: "all",
  minRating: 0,
  amenities: [],
  nearMe: false,
};

type Props = {
  filters: Filters;
  onChange: (f: Filters) => void;
  onNearMe: () => void;
  locating: boolean;
  resultCount: number;
};

export default function FiltersBar({
  filters,
  onChange,
  onNearMe,
  locating,
  resultCount,
}: Props) {
  function set<K extends keyof Filters>(key: K, value: Filters[K]) {
    onChange({ ...filters, [key]: value });
  }

  function toggleAmenity(key: string) {
    const next = filters.amenities.includes(key)
      ? filters.amenities.filter((k) => k !== key)
      : [...filters.amenities, key];
    set("amenities", next);
  }

  const active =
    filters.departamento !== "" ||
    filters.tipo !== "all" ||
    filters.minRating > 0 ||
    filters.amenities.length > 0 ||
    filters.nearMe;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <select
          value={filters.departamento}
          onChange={(e) => set("departamento", e.target.value)}
          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm"
        >
          <option value="">Todos los departamentos</option>
          {DEPARTAMENTOS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>

        <div className="inline-flex rounded-lg border border-gray-300 overflow-hidden text-sm">
          {(["all", "free", "paid"] as const).map((t) => (
            <button
              key={t}
              onClick={() => set("tipo", t)}
              className={`px-3 py-1.5 ${
                filters.tipo === t
                  ? "bg-bosque-600 text-white"
                  : "bg-white text-gray-600 hover:bg-gray-50"
              }`}
            >
              {t === "all" ? "Todos" : t === "free" ? "Gratis" : "De pago"}
            </button>
          ))}
        </div>

        <select
          value={filters.minRating}
          onChange={(e) => set("minRating", Number(e.target.value))}
          className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm"
        >
          <option value={0}>Cualquier puntaje</option>
          <option value={3}>3 estrellas o más</option>
          <option value={4}>4 estrellas o más</option>
          <option value={4.5}>4.5 estrellas o más</option>
        </select>

        <button
          onClick={onNearMe}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm ${
            filters.nearMe
              ? "border-bosque-600 bg-bosque-600 text-white"
              : "border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          }`}
        >
          <Icon name="locate-fixed" size={15} />
          {locating ? "Ubicando…" : "Cerca mío"}
        </button>

        {active && (
          <button
            onClick={() => onChange(DEFAULT_FILTERS)}
            className="text-sm text-bosque-600 underline"
          >
            Limpiar filtros
          </button>
        )}

        <span className="ml-auto text-sm text-gray-500">
          {resultCount} lugar{resultCount === 1 ? "" : "es"}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {AMENITIES.map((a) => {
          const on = filters.amenities.includes(a.key);
          return (
            <button
              key={a.key}
              onClick={() => toggleAmenity(a.key)}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs border transition-colors ${
                on
                  ? "border-bosque-500 bg-bosque-100 text-bosque-800"
                  : "border-gray-200 bg-white text-gray-500 hover:border-bosque-300"
              }`}
            >
              <Icon name={a.icon} size={13} />
              {a.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
