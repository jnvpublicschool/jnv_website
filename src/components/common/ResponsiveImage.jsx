import { useDevice } from '../../core/device/useDevice';

export function ResponsiveImage({
  src,
  alt,
  avifSrcSet,
  webpSrcSet,
  srcSet,
  sizes = '100vw',
  width,
  height,
  aspectRatio,
  priority = false,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}) {
  const { isDataSaverEnabled } = useDevice();

  return (
    <div
      className={`relative overflow-hidden bg-[var(--color-bg-tertiary)] ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <picture>
        {avifSrcSet && !isDataSaverEnabled && (
          <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
        )}
        {webpSrcSet && !isDataSaverEnabled && (
          <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
        )}
        <img
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          className={imgClassName}
        />
      </picture>
    </div>
  );
}

