import HeroCarousel from "@/components/heroCarousel";
import HeroFooter from "@/components/heroFooter";
// import GridPage from "../grid/listPage";

export default function HomePage() {
  return (
    <main className="bg-yellow-50 dark:bg-gray-900">
      {/* <GridPage /> */}
      <HeroCarousel />
      <HeroFooter />
    </main>
  );
}
