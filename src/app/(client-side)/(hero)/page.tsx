import HeroCarousel from "@/components/hero-carousel";
import { Suspense } from "react";

export function HomePage() {
  return (
    <main className="bg-yellow-50 dark:bg-gray-900">
      <HeroCarousel />
    </main>
  );
}

export default function HomePageWithSuspense() {
  return (
    <Suspense fallback={null}>
      <HomePage />
    </Suspense>
  );
}
