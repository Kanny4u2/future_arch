import HomeView from "@/components/pages/HomeView";
import { getHome, getSiteSettings, getThemes } from "@/lib/wp";

export default async function HomePage() {
  const [home, themes, settings] = await Promise.all([getHome(), getThemes(), getSiteSettings()]);
  return <HomeView home={home} themes={themes} settings={settings} />;
}
