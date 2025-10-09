import ImageWithFallback from "../shared/image-with-fallback";

export const ItemDetailImageOverview = ({ images }: { images: Array<string | { url: string }> }) => {
  if (!images || images.length === 0) return null;

  // Convert image objects to URLs if needed
  const imageUrls = images.map(img => typeof img === 'string' ? img : img.url);

  return (
    <div className="pt-1 pb-1 px-2 sm:px-10 h-[300px] sm:h-[500px] bg-black/10 rounded-lg">
      {/*imageUrls.length === 1 &&*/ (
        <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden">
          <ImageWithFallback
            src={imageUrls[0]}
            alt="Main property view"
            fill
            className="object-cover w-full"
          />
        </div>
      )}

      {/*imageUrls.length === 2 && (
        <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 w-full h-full">
          {imageUrls.map((img, idx) => (
            <div
              key={idx}
              className={`relative ${idx === 0 ? 'w-full h-2/3 sm:h-full sm:w-1/2' : 'w-full h-1/3 sm:h-full sm:w-1/2'} rounded-lg sm:rounded-xl overflow-hidden`}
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
      )*/}

      {/*imageUrls.length >= 3 && (
        <div className="flex flex-col sm:flex-row w-full h-full gap-2 sm:gap-4">
          <div className="relative w-full h-2/3 sm:h-full sm:w-2/3 rounded-lg sm:rounded-xl overflow-hidden">
            <ImageWithFallback
              src={imageUrls[0]}
              alt="Main property view"
              fill
              className="object-cover"
            />
          </div>

          <div className="flex flex-row sm:flex-col w-full sm:w-1/3 gap-2 sm:gap-4 h-1/3 sm:h-full">
            {[imageUrls[1], imageUrls[2]].map((img, idx) => (
              <div
                key={idx}
                className="relative w-1/2 sm:w-full h-full sm:h-1/2 rounded-lg sm:rounded-xl overflow-hidden"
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
      )*/}
    </div>
  );
};
