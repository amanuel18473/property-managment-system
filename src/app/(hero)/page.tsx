import HeroCarousel from "@/components/hero-carousel";
import HeroFooter from "@/components/hero-footer";

export default function HomePage() {
  return (
    <main className="bg-yellow-50 dark:bg-gray-900">
      {/* <GridPage /> */}
      <HeroCarousel />
      <HeroFooter />
    </main>
  );
}
