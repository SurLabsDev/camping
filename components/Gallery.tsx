"use client";

import { useState } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/types";
import { Icon } from "./Icon";

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState(0);

  if (photos.length === 0) {
    return (
      <div className="aspect-[16/10] w-full rounded-xl bg-bosque-100 grid place-items-center text-bosque-400">
        <div className="flex flex-col items-center">
          <Icon name="tent" size={48} />
          <p className="text-sm mt-2">Sin fotos todavía</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-gray-100">
        <Image
          src={photos[active].url}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 700px"
          className="object-cover"
          priority
        />
      </div>
      {photos.length > 1 && (
        <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
          {photos.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setActive(i)}
              className={`relative h-16 w-20 shrink-0 rounded-lg overflow-hidden border-2 ${
                i === active ? "border-bosque-500" : "border-transparent"
              }`}
            >
              <Image
                src={p.url}
                alt=""
                fill
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
