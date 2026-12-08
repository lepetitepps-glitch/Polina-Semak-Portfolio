import Image, { type StaticImageData } from "next/image";
import styles from "./Photo.module.css";

type Props = {
  src: StaticImageData;
  alt: string;
  sizes: string;
  /** Mono caption under the photo, written without the brackets. */
  caption?: string;
  priority?: boolean;
  className?: string;
};

/** A personal photo: black and white with grain, colour comes back on hover. */
export function Photo({ src, alt, sizes, caption, priority, className }: Props) {
  return (
    <figure className={[styles.photo, className].filter(Boolean).join(" ")}>
      <div className={styles.frame} data-scroll-colour="" data-focus="">
        <Image
          src={src}
          alt={alt}
          sizes={sizes}
          quality={90}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          className={styles.image}
        />
      </div>
      {caption && <figcaption className="mono">({caption})</figcaption>}
    </figure>
  );
}
