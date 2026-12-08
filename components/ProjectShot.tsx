import type { StaticImageData } from "next/image";
import { ArtImage } from "./ArtImage";
import styles from "./ProjectShot.module.css";

type Marker = {
  /** Position of the marker's top left corner, in % of the screenshot. */
  desktop: [number, number];
  mobile?: [number, number];
};

type Props = {
  image: StaticImageData;
  /** The phone version of the screen, in colour: CSS makes it black and white. */
  mobile?: StaticImageData;
  /** The original colour screen, faded in on hover. */
  colour?: StaticImageData;
  alt: string;
  sizes: string;
  /** Width / height of the desktop frame. */
  ratio: number;
  mobileRatio?: number;
  markers?: Marker[];
  /** Shows the markers only while the screenshot is hovered or focused (desktop). */
  markersOnHover?: boolean;
  hint?: string;
  dimensionTop?: { image: StaticImageData; label: string };
  dimensionSide?: { image: StaticImageData; label: string };
  /** Off when a link around the screenshot already handles it. */
  focusable?: boolean;
  priority?: boolean;
};

/** A project screenshot: black and white with grain, colour on hover. */
export function ProjectShot({
  image,
  mobile,
  colour,
  alt,
  sizes,
  ratio,
  mobileRatio,
  markers,
  markersOnHover,
  hint,
  dimensionTop,
  dimensionSide,
  focusable = true,
  priority,
}: Props) {
  const interactive = focusable && Boolean(colour || markersOnHover);
  return (
    <div
      className={[
        styles.shot,
        markersOnHover && styles.onHover,
        mobile && styles.phoneScreen,
      ]
        .filter(Boolean)
        .join(" ")}
      style={
        {
          "--ratio": ratio,
          "--mobile-ratio": mobileRatio ?? ratio,
        } as React.CSSProperties
      }
      tabIndex={interactive ? 0 : undefined}
      data-scroll-colour={colour ? "" : undefined}
    >
      <div className={styles.screen} data-focus="">
        <ArtImage desktop={image} mobile={mobile} alt={alt} sizes={sizes} className={styles.image} priority={priority} />
        {colour && (
          <ArtImage
            desktop={colour}
            mobile={mobile}
            alt=""
            sizes={sizes}
            className={styles.colour}
          />
        )}
      </div>

      {markers?.map((marker, index) => (
        <span
          key={index}
          aria-hidden="true"
          className={`num ${styles.marker} ${marker.mobile ? "" : styles.desktopOnly}`}
          style={
            {
              "--i": index,
              "--x": `${marker.desktop[0]}%`,
              "--y": `${marker.desktop[1]}%`,
              "--mx": marker.mobile ? `${marker.mobile[0]}%` : undefined,
              "--my": marker.mobile ? `${marker.mobile[1]}%` : undefined,
            } as React.CSSProperties
          }
        >
          {index + 1}
        </span>
      ))}

      {hint && (
        <span className={`mono ${styles.hint}`} aria-hidden="true">
          ({hint})
        </span>
      )}

      {dimensionTop && (
        <div className={styles.top} aria-hidden="true" data-draw="">
          <span className="num">{dimensionTop.label}</span>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dimensionTop.image.src} alt="" />
        </div>
      )}
      {dimensionSide && (
        <div className={styles.side} aria-hidden="true" data-draw="">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={dimensionSide.image.src} alt="" />
          <span className="num">{dimensionSide.label}</span>
        </div>
      )}
    </div>
  );
}
