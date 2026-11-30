import type { CSSProperties } from 'react';
import type { SakilaPhoto } from '../../data/sakilaContent';

interface SakilaImageProps {
  photo: SakilaPhoto;
  sizes?: string;
  eager?: boolean;
  className?: string;
  style?: CSSProperties;
  alt?: string;
}

/**
 * Responsive photograph with a 700px and a 1400px WebP source.
 * The original JPEG stays untouched in public/images/sakila.
 */
export function SakilaImage({
  photo,
  sizes = '(max-width: 720px) 92vw, (max-width: 1100px) 48vw, 38vw',
  eager = false,
  className = '',
  style,
  alt,
}: SakilaImageProps) {
  return (
    <img
      className={className}
      src={photo.image}
      srcSet={`${photo.smallImage} ${photo.smallWidth}w, ${photo.image} ${photo.largeWidth}w`}
      sizes={sizes}
      width={photo.width}
      height={photo.height}
      alt={alt ?? photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ objectPosition: photo.focal, ...style }}
    />
  );
}
