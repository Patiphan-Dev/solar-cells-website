import type { ReactNode } from "react";
import Image from "next/image";
import SolarPatternFallback from "./SolarPatternFallback";

interface MediaFrameProps {
  src: string | null;
  alt: string;
  /** Aspect ratio + rounding classes for the frame. */
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallback?: ReactNode;
}

/** Shows a photo when one was provided at build time, else a drawn fallback. */
export default function MediaFrame({
  src,
  alt,
  className = "aspect-video",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  fallback,
}: MediaFrameProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        fallback ?? <SolarPatternFallback label={alt} />
      )}
    </div>
  );
}
