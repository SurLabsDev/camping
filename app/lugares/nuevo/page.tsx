import type { Metadata } from "next";
import NewPlaceForm from "@/components/NewPlaceForm";

export const metadata: Metadata = {
  title: "Subir un lugar para acampar",
  description:
    "Sumá un lugar remoto para tirar la carpa en Uruguay: ubicación, fotos, características y descripción.",
};

export default function NuevoLugarPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="text-2xl font-bold text-bosque-800 mb-1">
        Subir un lugar para acampar
      </h1>
      <p className="text-gray-600 text-sm mb-6">
        Compartí un spot remoto con la comunidad. Los campos con * son
        obligatorios.
      </p>
      <NewPlaceForm />
    </div>
  );
}
