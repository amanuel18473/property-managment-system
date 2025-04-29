/* eslint-disable @next/next/no-img-element */
export const PropertyGallery = ({ images }: { images: string[] }) => {
  if (images.length === 0) return null;

  return (
    <div className="flex gap-2 h-[500px]">
      {/* Main large image (60%) */}
      <div className="w-[60%] h-[500px]">
        <img
          src={images[0]}
          alt="Main property view"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right column with two images (40% total) */}
      <div className="w-[40%] flex flex-col gap-2">
        <div className="h-[245px]">
          <img
            src={images[1]}
            alt="Property view 2"
            className="w-full h-full object-cover  rounded-b-[20px]"
          />
        </div>
        <div className="h-[247px]">
          <img
            src={images[2]}
            alt="Property view 3"
            className="w-full h-full object-cover  rounded-t-[20px]"
          />
        </div>
      </div>
    </div>
  );
};