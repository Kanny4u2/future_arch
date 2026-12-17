import HomeView from "@/components/pages/HomeView";
import { getHome, getPosts, getSiteSettings, getThemes } from "@/lib/wp";

export default async function HomePage() {
  const [home, themes, settings, posts] = await Promise.all([getHome(), getThemes(), getSiteSettings(), getPosts()]);
  return <HomeView home={home} themes={themes} settings={settings} latest={posts[0]} />;
}
