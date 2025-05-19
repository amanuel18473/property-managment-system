import ImageWithFallback from "../shared/image-with-fallback";
import ImageWithFallback from "../shared/image-with-fallback";

export const ItemDetailImageOverview = ({ images }: { images: string[] }) => {
  if (!images || images.length === 0) return null;
  if (!images || images.length === 0) return null;

  return (
    <div className="pt-1 pb-1 px-10 h-[500px]">
      {images.length === 1 && (
        <div className="relative w-full h-full rounded-xl overflow-hidden shadow-lg">
          <ImageWithFallback
            src={images[0]}
            alt="Main property view"
            fill
            className="object-cover"
          />
        </div>
      )}

      {images.length === 2 && (
        <div className="flex gap-4 w-full h-full">
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative w-1/2 h-full rounded-xl overflow-hidden shadow-md"
            >
              <ImageWithFallback
                src={img}
                alt={`View ${idx + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {images.length >= 3 && (
        <div className="flex w-full h-full gap-4">
          <div className="relative w-2/3 h-full rounded-xl overflow-hidden shadow-lg">
            <ImageWithFallback
              src={images[0]}
              alt="Main property view"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col w-1/3 gap-4">
            {[images[1], images[2]].map((img, idx) => (
              <div
                key={idx}
                className="relative h-1/2 rounded-xl overflow-hidden shadow-md"
              >
                <ImageWithFallback
                  src={img}
                  alt={`Secondary view ${idx + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
