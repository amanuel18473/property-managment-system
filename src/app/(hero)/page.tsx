import HeroCarousel from "@/components/heroCarousel";
import HeroFooter from "@/components/heroFooter";

export default function HomePage() {
  return (
    <main className="bg-white dark:bg-gray-900">
      <HeroCarousel />
      <HeroFooter />
    </main>
  );
}
