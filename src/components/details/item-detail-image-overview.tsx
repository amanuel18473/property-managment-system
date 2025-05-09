import Image from "next/image";

export const ItemDetailImageOverview = ({ images }: { images: string[] }) => {
  if (images.length < 3) return null;

  return (
    <div className="pt-1 pb-1 px-10 flex gap-2 h-[500px] gap-y-4">
      {/* Main image on the left */}
      <div className="relative w-[60%] h-full rounded-xl overflow-hidden">
        <Image
          src={images[0]}
          alt="Main property view"
          fill
          className="object-cover"
        />
      </div>

      {/* Two stacked images on the right */}
      <div className="flex flex-col  w-[40%] gap-1">
        <div className="relative h-1/2 rounded-xl overflow-hidden">
          <Image
            src={images[1]}
            alt="Secondary view 1"
            fill
            className="object-cover"
          />
        </div>
        <div className="relative h-1/2 rounded-xl overflow-hidden">
          <Image
            src={images[2]}
            alt="Secondary view 2"
            fill
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
};
