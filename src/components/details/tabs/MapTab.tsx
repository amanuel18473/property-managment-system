"use client";

interface MapTabProps {
  mapUrl: string;
}

export const MapTab = ({ mapUrl }: MapTabProps) => {
  // If no map URL is provided, show a placeholder or message
  if (!mapUrl) {
    return (
      <div className="w-full aspect-[16/6] flex items-center justify-center bg-gray-100 rounded-xl">
        <p className="text-gray-500">No map available</p>
      </div>
    );
  }

  // Convert regular Google Maps URL to embed URL
  const getEmbedUrl = (url: string) => {
    try {
      // If it's already an embed URL, return it
      if (url.includes('embed')) {
        return url;
      }

      // If it's a regular Google Maps URL, convert it to embed format
      if (url.includes('google.com/maps')) {
        // Extract the place ID or coordinates from the URL
        const placeIdMatch = url.match(/place\/([^\/]+)/);
        const coordsMatch = url.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
        
        if (placeIdMatch) {
          return `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=place_id:${placeIdMatch[1]}`;
        } else if (coordsMatch) {
          return `https://www.google.com/maps/embed/v1/view?key=YOUR_API_KEY&center=${coordsMatch[1]},${coordsMatch[2]}&zoom=15`;
        }
      }

      // If it's a direct embed URL, return it
      return url;
    } catch (error) {
      console.error('Error processing map URL:', error);
      return '';
    }
  };

  const embedUrl = getEmbedUrl(mapUrl);

  if (!embedUrl) {
    return (
      <div className="w-full aspect-[16/6] flex items-center justify-center bg-gray-100 rounded-xl">
        <p className="text-gray-500">Invalid map URL</p>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[16/6]">
      <iframe
        className="rounded-xl w-full h-full"
        src={embedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      ></iframe>
    </div>
  );
};
// 