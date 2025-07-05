"use client";

import { AlertTriangle } from "lucide-react";

interface MapTabProps {
  mapUrl: string;
}

export const MapTab = ({ mapUrl }: MapTabProps) => {
  // Function to extract the src URL from an iframe snippet
  const getSrcFromIframe = (iframeString: string): string => {
    if (!iframeString || typeof iframeString !== 'string') return '';
    
    // Trim and check if it's likely an iframe tag
    const trimmedString = iframeString.trim();
    if (trimmedString.startsWith('<iframe')) {
      const match = trimmedString.match(/src="([^"]+)"/);
      return match ? match[1] : '';
    }
    // If not an iframe, assume it's a direct URL
    return trimmedString;
  };

  const extractedUrl = getSrcFromIframe(mapUrl);

  const isValidEmbedUrl = (url: string): boolean => {
    if (!url) return false;
    try {
      const parsedUrl = new URL(url);
      // A simple but effective check for Google Maps embed URLs
      return (
        parsedUrl.hostname.includes("google.com") &&
        parsedUrl.pathname.includes("/maps/embed")
      );
    } catch (error) {
      console.error("Invalid URL format:", error);
      return false;
    }
  };

  const isEmbeddable = isValidEmbedUrl(extractedUrl);

  if (!isEmbeddable) {
    return (
      <div className="w-full aspect-[16/6] flex flex-col items-center justify-center bg-red-50 border border-red-200 text-red-700 rounded-xl p-4">
        <AlertTriangle className="h-8 w-8 mb-2" />
        <p className="font-semibold">Map Not Available</p>
        <p className="text-center text-sm mt-1">
          The provided map link is not a valid Google Maps embed URL.      
         
        </p>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[16/6]">
      <iframe
        className="rounded-xl w-full h-full"
        src={extractedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      ></iframe>
    </div>
  );
};
// 