"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

interface SafeImageProps {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  preload?: boolean;
  fallbackTitle?: string;
  fallbackSubtitle?: string;
  fallbackVariant?: "crimson" | "paper";
}

/**
 * Wrapper around `next/image` (unoptimized) that renders a styled fallback
 * container if the target asset is missing or fails to load.
 */
export function SafeImage({
  src,
  alt,
  sizes,
  className = "object-cover",
  preload = false,
  fallbackTitle,
  fallbackSubtitle,
  fallbackVariant = "paper",
}: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === src;

  if (hasError) {
    const isCrimson = fallbackVariant === "crimson";

    return (
      <div
        role="img"
        aria-label={alt}
        className={`absolute inset-0 flex flex-col items-center justify-center p-6 text-center ${
          isCrimson
            ? "bg-[#7A1118] text-white"
            : "bg-[#F3ECE6] text-[#181414]"
        }`}
      >
        <span
          className={`mb-3 flex h-12 w-12 items-center justify-center rounded-xl border ${
            isCrimson
              ? "border-white/25 bg-white/10 text-white"
              : "border-[#E5D8D0] bg-white text-[#7A1118]"
          }`}
        >
          <ImageOff className="h-6 w-6" />
        </span>
        <p className="font-display text-lg font-bold tracking-wide uppercase">
          {fallbackTitle ?? alt}
        </p>
        {fallbackSubtitle && (
          <p
            className={`mt-1.5 rounded px-2.5 py-1 font-mono text-xs ${
              isCrimson
                ? "bg-white/10 text-white/85"
                : "border border-[#E5D8D0] bg-white text-[#4A4242]"
            }`}
          >
            {fallbackSubtitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      preload={preload}
      unoptimized
      sizes={sizes}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}
