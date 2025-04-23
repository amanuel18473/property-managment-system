"use client";
import useEmblaCarousel from "embla-carousel-react";

export default function ImageCarousel({ images }: { images: string[] }) {
  const [emblaRef] = useEmblaCarousel({ loop: false });

  return (
    <div className="overflow-hidden rounded-t-xl" ref={emblaRef}>
      <div className="flex">
        {images.map((img, index) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={index}
            src={img}
            alt={`Property image ${index + 1}`}
            className="flex-none w-full h-48 object-cover"
          />
        ))}
      </div>
    </div>
  );
}
