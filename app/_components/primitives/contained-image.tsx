import Image, { type ImageProps } from "next/image";

type Props = Omit<ImageProps, "fill" | "style"> & {
  /** CSS `object-position`; where the artwork sits inside its box. */
  position?: string;
};

/**
 * A `fill` image letterboxed inside its parent (logos, emblems, maps, product
 * shots) so the whole artwork always shows, whatever its aspect ratio.
 *
 * The fit is set as an inline style, never only as an `object-contain` class:
 * the vinext `next/image` shim writes `object-fit: cover` inline on every
 * `fill` image, and an inline declaration beats any utility class, which
 * cropped every logo on the site. An explicit `style.objectFit` is the one
 * thing both real Next and vinext honour. Swapping a logo file therefore needs
 * no layout change: the parent box sets the size, this keeps the artwork whole.
 */
export function ContainedImage({ position = "center", alt, ...props }: Props) {
  return (
    <Image
      {...props}
      alt={alt}
      fill
      style={{ objectFit: "contain", objectPosition: position }}
    />
  );
}
