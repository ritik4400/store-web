"use client";

import { ImageOff } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { isAllowedImage } from "@/config/images";

type Props = { src?: string; alt: string; sizes: string; priority?: boolean; className?: string };

/** The parent must be positioned and have a size. */
export function ProductImage({ src, alt, sizes, priority, className }: Props) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || !isAllowedImage(src) || failedSrc === src) {
    return (
      <div role="img" aria-label={alt} className="absolute inset-0 grid place-items-center bg-border/50 text-muted">
        <ImageOff aria-hidden className="size-8" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      preload={priority}
      className={`object-cover ${className ?? ""}`}
      onError={() => setFailedSrc(src)}
    />
  );
}