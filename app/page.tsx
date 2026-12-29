import HomeView from "@/components/pages/HomeView";
import { getHomeSections, getSiteSettings, getThemes } from "@/lib/wp";

export default async function HomePage() {
  const [sections, themes, settings] = await Promise.all([getHomeSections(), getThemes(), getSiteSettings()]);
  return <HomeView sections={sections} themes={themes} settings={settings} />;
}
