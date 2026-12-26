import NextImage, { type ImageProps } from "next/image";

import { getImageDimensions } from "@/lib/image-manifest";

type ImgProps = Omit<ImageProps, "width" | "height" | "src"> & {
  src: string;
  /** Override the manifest dimensions (used where the original markup declared its own). */
  width?: number;
  height?: number;
};

/**
 * Thin wrapper around next/image that fills in the asset's true intrinsic
 * dimensions from the manifest.
 *
 * The migrated stylesheet already sizes these elements (`width: 100%`,
 * `height: 100%`, `object-fit: cover`, …), so the intrinsic values only serve
 * to reserve the correct aspect ratio and drive srcset generation — the
 * rendered geometry is identical to the original `<img>` tags.
 */
export function Img({ src, width, height, alt, ...rest }: ImgProps) {
  const [intrinsicWidth, intrinsicHeight] = getImageDimensions(src);

  return (
    <NextImage
      src={src}
      width={width ?? intrinsicWidth}
      height={height ?? intrinsicHeight}
      alt={alt}
      {...rest}
    />
  );
}
