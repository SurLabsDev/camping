"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

type Props = {
  value: File[];
  onChange: (files: File[]) => void;
  max?: number;
};

export default function PhotoUploader({ value, onChange, max = 6 }: Props) {
  const [previews, setPreviews] = useState<string[]>([]);

  useEffect(() => {
    const urls = value.map((f) => URL.createObjectURL(f));
    setPreviews(urls);
    return () => urls.forEach((u) => URL.revokeObjectURL(u));
  }, [value]);

  function handleAdd(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    const next = [...value, ...files].slice(0, max);
    onChange(next);
    e.target.value = ""; // permitir re-seleccionar el mismo archivo
  }

  function remove(idx: number) {
    onChange(value.filter((_, i) => i !== idx));
  }

  return (
    <div>
      <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
        {previews.map((src, i) => (
          <div
            key={i}
            className="relative aspect-square rounded-lg overflow-hidden border border-gray-200"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={() => remove(i)}
              className="absolute top-1 right-1 grid place-items-center rounded-full bg-black/60 text-white w-6 h-6"
              aria-label="Quitar foto"
            >
              <Icon name="x" size={14} />
            </button>
          </div>
        ))}

        {value.length < max && (
          <label className="aspect-square rounded-lg border-2 border-dashed border-gray-300 grid place-items-center cursor-pointer hover:border-bosque-400 text-gray-400 hover:text-bosque-500">
            <div className="flex flex-col items-center text-xs">
              <Icon name="plus" size={22} />
              Agregar
            </div>
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleAdd}
              className="hidden"
            />
          </label>
        )}
      </div>
      <p className="text-xs text-gray-400 mt-1">
        Hasta {max} fotos. {value.length}/{max} seleccionadas.
      </p>
    </div>
  );
}
