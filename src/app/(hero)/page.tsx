import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import { LandingPageContent } from "@/type/landing.interface";
import Image from "next/image";

const landingContent: LandingPageContent[] = [
  {
    title: "Welcome to Trust Business Group",
    description:
      "We are a team of experienced professionals who are dedicated to providing the best possible service to our clients.",
    image: {
      url: "/images/landing-image.png",
      alt: "Cozy Townhouse",
    },
  },
  {
    title: "Welcome to Trust Business Group",
    description:
      "We are a team of experienced professionals who are dedicated to providing the best possible service to our clients.",
    image: {
      url: "/images/landing-image.png",
      alt: "Cozy Townhouse",
    },
  },
  {
    title: "Welcome to Trust Business Group",
    description:
      "We are a team of experienced professionals who are dedicated to providing the best possible service to our clients.",
    image: {
      url: "/images/landing-image.png",
      alt: "Cozy Townhouse",
    },
  },
];

export default function HomePage() {
  return (
    <main className=" bg-white dark:bg-gray-900">
      <HeroCarousel />
    </main>
  );
}

const HeroCarousel = () => {
  return (
    <Carousel className="">
      <CarouselContent className="flex items-center justify-center">
        {landingContent.map((content, index) => (
          <CarouselItem key={index} className="">
            <div className="relative w-full h-full">
              <Image
                src={content.image.url}
                alt={content.image.alt || "Property Image"}
                fill
                className="object-cover"
                priority
              />
              {/* Text overlay on the image */}
              <span className="text-4xl font-semibold">{index + 1}</span>

              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-8 text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-4 max-w-3xl">
                  {content.title}
                </h1>
                <p className="text-lg md:text-xl text-black mb-10 max-w-2xl">
                  {content.description}
                </p>
              </div>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="absolute  bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        <CarouselPrevious className="text-white hover:text-black" />
        <CarouselNext className="text-white hover:text-black" />
      </div>
    </Carousel>
  );
};
