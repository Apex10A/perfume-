import Image from "next/image";

type BottleProps = {
  src: string;
  alt: string;
  /** Rendered width in px at the largest breakpoint; height keeps the 2:3 ratio. */
  width?: number;
  /** Responsive sizes hint for real raster photos. */
  sizes?: string;
  /** Above-the-fold LCP image (hero only). */
  eager?: boolean;
  /** Height ÷ width. Bottles are 1.5 (2:3); vials are taller. */
  ratio?: number;
  className?: string;
};

/**
 * Every bottle on the site goes through this component, so swapping the
 * placeholder SVGs for real WebP cut-outs is a config change only.
 * Bottle images use a 2:3 (portrait) frame; pass `ratio` for other shapes.
 */
export function Bottle({ src, alt, width = 400, sizes, eager = false, ratio = 1.5, className }: BottleProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={Math.round(width * ratio)}
      sizes={sizes ?? `${width}px`}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      draggable={false}
      className={["h-auto w-full select-none", className].filter(Boolean).join(" ")}
    />
  );
}
