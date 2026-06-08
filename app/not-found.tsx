import Link from "next/link";
import { Icon } from "@/components/Icon";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <div className="flex justify-center text-bosque-400">
        <Icon name="compass" size={64} />
      </div>
      <h1 className="text-2xl font-bold text-bosque-800 mt-4">
        No encontramos esto
      </h1>
      <p className="text-gray-600 mt-2">
        El lugar que buscás no existe o fue removido.
      </p>
      <Link
        href="/"
        className="inline-block mt-6 rounded-full bg-bosque-600 hover:bg-bosque-700 text-white font-semibold px-6 py-2.5 transition-colors"
      >
        Volver al mapa
      </Link>
    </div>
  );
}
