"use client";

import { AMENITIES } from "@/lib/amenities";
import { Icon } from "./Icon";

type Props = {
  value: string[];
  onChange: (v: string[]) => void;
};

export default function AmenitiesPicker({ value, onChange }: Props) {
  function toggle(key: string) {
    if (value.includes(key)) {
      onChange(value.filter((k) => k !== key));
    } else {
      onChange([...value, key]);
    }
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
      {AMENITIES.map((a) => {
        const active = value.includes(a.key);
        return (
          <button
            key={a.key}
            type="button"
            onClick={() => toggle(a.key)}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm text-left transition-colors ${
              active
                ? "border-bosque-500 bg-bosque-50 text-bosque-800 font-medium"
                : "border-gray-200 bg-white text-gray-600 hover:border-bosque-300"
            }`}
          >
            <Icon name={a.icon} size={16} className="shrink-0" />
            <span>{a.label}</span>
          </button>
        );
      })}
    </div>
  );
}
