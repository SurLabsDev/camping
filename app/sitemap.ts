import type { MetadataRoute } from "next";
import { getSupabaseServer } from "@/lib/supabaseServer";

export const dynamic = "force-dynamic";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://donde-acampar-uy.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}/lugares/nuevo`, changeFrequency: "monthly", priority: 0.5 },
  ];

  // Si Supabase no está configurado (o falla), devolvemos solo las rutas estáticas.
  try {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return staticRoutes;
    const supabase = getSupabaseServer();
    const { data } = await supabase
      .from("places")
      .select("id, created_at")
      .order("created_at", { ascending: false })
      .limit(5000);

    const placeRoutes: MetadataRoute.Sitemap = (data ?? []).map((p) => ({
      url: `${siteUrl}/lugares/${p.id}`,
      lastModified: p.created_at,
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    return [...staticRoutes, ...placeRoutes];
  } catch {
    return staticRoutes;
  }
}
