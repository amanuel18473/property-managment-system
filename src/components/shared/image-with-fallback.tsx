"use client";

import Image, { ImageProps } from "next/image";
import { useState } from "react";

type FallbackImageProps = ImageProps & {
  fallbackSrc?: string;
};

const universalLoader = ({ src }: { src: string }) => src;

export default function ImageWithFallback({
  src,
  fallbackSrc = "/placeholder.svg",
  alt,
  ...props
}: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState<string>(() => {
    // Handle both string URLs and image objects
    if (typeof src === 'string') return src;
    if (src && typeof src === 'object' && 'url' in src) return src.url as string;
    return fallbackSrc;
  });

  return (
    <Image
     className="rounded-lg"
      {...props}
      src={imgSrc || fallbackSrc}
      alt={alt}
      quality={100}
      // crossOrigin="anonymous"
      loader={universalLoader}
      unoptimized
      onError={() => setImgSrc(fallbackSrc)}
    />
  );
}
