import HomeExplorer from "@/components/HomeExplorer";

// Render dinámico: los datos se cargan en cliente desde Supabase.
export const dynamic = "force-dynamic";

export default function HomePage() {
  return <HomeExplorer />;
}
