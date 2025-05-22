import ImageWithFallback from "../shared/image-with-fallback";

export const ItemDetailImageOverview = ({ images }: { images: string[] }) => {
  // Always provide a placeholder if images is empty or contains null/empty values
  const validImages = (images && images.length > 0
    ? images.map(img => img || "/placeholder.jpg")
    : ["/placeholder.jpg"]);

  return (
    <div className="pt-2 pb-1 px-10 h-[500px]">
      {validImages.length === 1 && (
        <div className="relative w-full h-full rounded-xl overflow-hidden shadow-lg">
          <ImageWithFallback
            src={validImages[0]}
            alt="Main property view"
            fill
            className="object-cover"
          />
        </div>
      )}

      {validImages.length === 2 && (
        <div className="flex gap-4 w-full h-full">
          {validImages.map((img, idx) => (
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

      {validImages.length >= 3 && (
        <div className="flex w-full h-full gap-4">
          <div className="relative w-2/3 h-full rounded-xl overflow-hidden shadow-lg">
            <ImageWithFallback
              src={validImages[0]}
              alt="Main property view"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-col w-1/3 gap-4">
            {[validImages[1], validImages[2]].map((img, idx) => (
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
