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
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <Image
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
