import { getMedia } from '../data/media';

export default function EditorialImage({
  mediaKey,
  alt,
  aspectRatio = '4 / 5',
  priority = false,
  caption,
  meta,
  className = '',
  style = {},
}) {
  const media = getMedia(mediaKey);

  return (
    <figure className={`editorial-figure-wrap ${className}`} style={style}>
      <div className="editorial-figure" style={{ aspectRatio }}>
        <img
          src={media.src}
          alt={alt || media.alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          style={{ objectPosition: media.objectPosition || 'center center' }}
        />
      </div>
      {(caption || meta) && (
        <figcaption className="figure-caption-bar">
          <span>{caption || media.caption}</span>
          {meta && <span className="mono-note">{meta}</span>}
        </figcaption>
      )}
    </figure>
  );
}
