import HeroCarousel from "@/components/hero-carousel";
import HeroFooter from "@/components/hero-footer";

export default function HomePage() {
  return (
    <main className="bg-white dark:bg-gray-900">
      <HeroCarousel />
      <HeroFooter />
    </main>
  );
}
