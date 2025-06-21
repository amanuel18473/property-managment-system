import HeroCarousel from "@/components/hero-carousel";
import Contact from "./@contact/page";

export default function HomePage() {
  return (
    <section id="/" className="bg-yellow-50 dark:bg-gray-900">
      <HeroCarousel />
      <Contact />
    </section>
  );
}
