"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { DEPARTAMENTOS } from "@/lib/departamentos";
import AmenitiesPicker from "./AmenitiesPicker";
import PhotoUploader from "./PhotoUploader";
import { Icon } from "./Icon";

const LocationPicker = dynamic(() => import("./LocationPicker"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full grid place-items-center bg-bosque-50 text-bosque-600">
      Cargando mapa…
    </div>
  ),
});

const schema = z.object({
  name: z.string().min(3, "Poné un nombre de al menos 3 caracteres."),
  departamento: z.string().min(1, "Elegí un departamento."),
  description: z.string().max(2000).optional(),
  is_paid: z.boolean(),
  price: z.string().max(100).optional(),
  // honeypot anti-spam: debe quedar vacío
  website: z.string().max(0).optional(),
});

type FormValues = z.infer<typeof schema>;

type LatLng = { lat: number; lng: number };

function slugifyFilename(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "");
}

export default function NewPlaceForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { is_paid: false },
  });

  const [location, setLocation] = useState<LatLng | null>(null);
  const [amenities, setAmenities] = useState<string[]>([]);
  const [photos, setPhotos] = useState<File[]>([]);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isPaid = watch("is_paid");

  async function onSubmit(values: FormValues) {
    setSubmitError(null);
    if (!location) {
      setLocationError("Marcá la ubicación en el mapa.");
      return;
    }
    setLocationError(null);
    setSubmitting(true);

    try {
      // 1. Crear el lugar
      const { data: place, error: placeErr } = await supabase
        .from("places")
        .insert({
          name: values.name,
          description: values.description || null,
          lat: location.lat,
          lng: location.lng,
          departamento: values.departamento,
          is_paid: values.is_paid,
          price: values.is_paid ? values.price || null : null,
          amenities,
        })
        .select("id")
        .single();

      if (placeErr || !place) {
        throw new Error(placeErr?.message ?? "No se pudo crear el lugar.");
      }

      // 2. Subir fotos a Storage y registrar URLs
      const photoRows: { place_id: string; url: string }[] = [];
      for (let i = 0; i < photos.length; i++) {
        const file = photos[i];
        const path = `${place.id}/${i}-${slugifyFilename(file.name || "foto.jpg")}`;
        const { error: upErr } = await supabase.storage
          .from("place-photos")
          .upload(path, file, { upsert: false, cacheControl: "3600" });
        if (upErr) throw new Error(`Error subiendo una foto: ${upErr.message}`);
        const { data: pub } = supabase.storage
          .from("place-photos")
          .getPublicUrl(path);
        photoRows.push({ place_id: place.id, url: pub.publicUrl });
      }

      if (photoRows.length > 0) {
        const { error: photoErr } = await supabase
          .from("photos")
          .insert(photoRows);
        if (photoErr) throw new Error(photoErr.message);
      }

      // 3. Ir a la ficha
      router.push(`/lugares/${place.id}`);
    } catch (e) {
      setSubmitError(e instanceof Error ? e.message : "Algo salió mal.");
      setSubmitting(false);
    }
  }

  const inputCls =
    "w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-bosque-500 focus:outline-none focus:ring-1 focus:ring-bosque-500";
  const labelCls = "block text-sm font-medium text-bosque-800 mb-1";

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Honeypot oculto */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div>
        <label className={labelCls}>Nombre del lugar *</label>
        <input
          className={inputCls}
          placeholder="Ej: Camping Arroyo de los Patos"
          {...register("name")}
        />
        {errors.name && (
          <p className="text-xs text-red-600 mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className={labelCls}>Departamento *</label>
        <select className={inputCls} {...register("departamento")}>
          <option value="">Elegí un departamento…</option>
          {DEPARTAMENTOS.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
        {errors.departamento && (
          <p className="text-xs text-red-600 mt-1">
            {errors.departamento.message}
          </p>
        )}
      </div>

      <div>
        <label className={labelCls}>Ubicación en el mapa *</label>
        <p className="text-xs text-gray-500 mb-2">
          Tocá el mapa para marcar dónde queda el lugar.
        </p>
        <div className="h-72 rounded-xl overflow-hidden border border-gray-200">
          <LocationPicker value={location} onChange={setLocation} />
        </div>
        {location && (
          <p className="text-xs text-gray-500 mt-1 inline-flex items-center gap-1">
            <Icon name="map-pin" size={12} />
            {location.lat.toFixed(5)}, {location.lng.toFixed(5)}
          </p>
        )}
        {locationError && (
          <p className="text-xs text-red-600 mt-1">{locationError}</p>
        )}
      </div>

      <div>
        <label className={labelCls}>Descripción</label>
        <textarea
          rows={4}
          className={inputCls}
          placeholder="¿Cómo es el lugar? ¿Cómo se llega? ¿Qué tener en cuenta?"
          {...register("description")}
        />
      </div>

      <div>
        <label className={labelCls}>Características del lugar</label>
        <AmenitiesPicker value={amenities} onChange={setAmenities} />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-bosque-800">
          <input type="checkbox" {...register("is_paid")} className="h-4 w-4" />
          Es un lugar de pago
        </label>
        {isPaid && (
          <input
            className={`${inputCls} max-w-xs`}
            placeholder="Precio aprox. (ej: $500 por carpa)"
            {...register("price")}
          />
        )}
      </div>

      <div>
        <label className={labelCls}>Fotos</label>
        <PhotoUploader value={photos} onChange={setPhotos} />
      </div>

      {submitError && (
        <div className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          {submitError}
        </div>
      )}

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-bosque-600 hover:bg-bosque-700 disabled:opacity-60 text-white font-semibold px-6 py-2.5 transition-colors"
        >
          {submitting ? "Publicando…" : "Publicar lugar"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/")}
          className="text-sm text-gray-500 hover:text-gray-700"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
