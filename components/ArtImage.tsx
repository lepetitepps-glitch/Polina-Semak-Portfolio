import { getImageProps, type StaticImageData } from "next/image";

type Props = {
  desktop: StaticImageData;
  /** A separate crop for phones, as drawn in the 402px frames. */
  mobile?: StaticImageData;
  alt: string;
  /** The `sizes` attribute for the desktop source. */
  sizes: string;
  className?: string;
  priority?: boolean;
};

/** An optimised image that swaps its crop below 900px. */
export function ArtImage({ desktop, mobile, alt, sizes, className, priority }: Props) {
  const common = {
    alt,
    quality: 90 as const,
    loading: priority ? ("eager" as const) : ("lazy" as const),
    fetchPriority: priority ? ("high" as const) : undefined,
  };
  const { props: desktopProps } = getImageProps({ ...common, src: desktop, sizes });
  const mobileProps = mobile
    ? getImageProps({ ...common, src: mobile, sizes: "100vw" }).props
    : null;

  return (
    <picture>
      {mobileProps && (
        <source media="(max-width: 899px)" srcSet={mobileProps.srcSet} sizes={mobileProps.sizes} />
      )}
      {/* getImageProps supplies src, srcSet, alt and dimensions. */}
      <img {...desktopProps} alt={alt} className={className} />
    </picture>
  );
}
