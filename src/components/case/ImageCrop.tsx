import { asset } from "../../content/site";

export type CropRect = { x: number; y: number; w: number; h: number };

type Props = {
  src: string;
  /** Size of the full image in its own units (e.g. the SVG viewBox). */
  base: { w: number; h: number };
  /** The area to show, in the same units. */
  rect: CropRect;
  alt: string;
  className?: string;
};

/**
 * Shows one area of a larger image as a close-up, by scaling and offsetting
 * the same file. The full image is downloaded once and reused for every crop.
 */
export function ImageCrop({ src, base, rect, alt, className = "" }: Props) {
  return (
    <div
      className={`image-crop ${className}`}
      style={{ position: "relative", overflow: "hidden", aspectRatio: `${rect.w} / ${rect.h}` }}
      role="img"
      aria-label={alt}
    >
      <img
        src={asset(src)}
        alt=""
        loading="lazy"
        decoding="async"
        style={{
          position: "absolute",
          maxWidth: "none",
          width: `${(base.w / rect.w) * 100}%`,
          height: `${(base.h / rect.h) * 100}%`,
          left: `${(-rect.x / rect.w) * 100}%`,
          top: `${(-rect.y / rect.h) * 100}%`,
        }}
      />
    </div>
  );
}
