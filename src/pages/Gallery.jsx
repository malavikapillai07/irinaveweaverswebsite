import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/siteData';
import { getMedia } from '../data/media';
import { useReveal } from '../hooks/useReveal';
import './UtilityPages.css';

export default function Gallery() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useReveal('gallery');

  const visibleItems = GALLERY_ITEMS;

  useEffect(() => {
    const handleKey = (e) => {
      if (lightboxIndex === null) return;
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  useEffect(() => {
    if (lightboxIndex !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [lightboxIndex]);

  const activeItem = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;
  const activeMedia = activeItem ? getMedia(activeItem.imageKey) : null;

  return (
    <div className="gallery-page page-enter">
      {/* HERO */}
      <section className="editorial-page-hero surface-charcoal" style={{ borderBottom: 'none' }}>
        <div className="container">
          <span className="eyebrow eyebrow-light">Visual Archive</span>
          <h1 className="display-xl" style={{ color: 'var(--cream)', maxWidth: '820px' }}>
            Studies in Timber, Cotton &amp; <em>Filtered Light.</em>
          </h1>
          <p
            style={{
              marginTop: '1.2rem',
              maxWidth: '640px',
              color: 'rgba(242, 235, 221, 0.78)',
              fontSize: '1.08rem',
              lineHeight: 1.7,
            }}
          >
            Authentic documentary photographs from Irinav Weavers&rsquo; Indl. Co-op. Society
            in Kannur—capturing the looms, weavers, yarn preparation, and everyday rhythm of
            the collective. Select any plate to inspect in full-screen lightbox view.
          </p>
        </div>
      </section>

      {/* EDITORIAL MASONRY / ASYMMETRICAL GRID */}
      <section className="section-pad surface-cream">
        <div className="container">
          <div className="gallery-editorial-grid">
            {visibleItems.map((item, idx) => {
              const media = getMedia(item.imageKey);
              return (
                <figure
                  key={item.id}
                  className={`gallery-plate span-${item.span} reveal is-visible`}
                  onClick={() => setLightboxIndex(idx)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open ${item.title} in lightbox`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setLightboxIndex(idx);
                    }
                  }}
                >
                  <div className="gallery-plate-img">
                    <img
                      src={media.src}
                      alt={item.title}
                      loading="lazy"
                      style={{ objectPosition: media.objectPosition || 'center center' }}
                    />
                    <div className="gallery-plate-hover">
                      <span className="gallery-zoom-icon">
                        <Maximize2 size={17} />
                      </span>
                      <div>
                        <span className="mono-note" style={{ color: 'var(--beige-light)' }}>
                          {item.category}
                        </span>
                        <h3>{item.title}</h3>
                        <p>{item.caption}</p>
                      </div>
                    </div>
                  </div>
                  <figcaption className="gallery-plate-caption">
                    <span>{item.title}</span>
                    <span className="mono-note">{item.category}</span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* LIGHTBOX — Rendered via Portal on document.body */}
      {activeItem &&
        activeMedia &&
        createPortal(
          <div
            className="lightbox-backdrop"
            onClick={() => setLightboxIndex(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
            >
              <X size={24} />
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (prev) => (prev - 1 + visibleItems.length) % visibleItems.length
                );
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            <div className="lightbox-stage" onClick={(e) => e.stopPropagation()}>
              <div className="lightbox-img-wrap">
                <img src={activeMedia.src} alt={activeItem.title} />
              </div>
              <div className="lightbox-caption-bar">
                <div>
                  <span className="mono-note" style={{ color: 'var(--beige-light)' }}>
                    {activeItem.category} &bull; Plate {lightboxIndex + 1} of{' '}
                    {visibleItems.length}
                  </span>
                  <h3>{activeItem.title}</h3>
                  <p>{activeItem.caption}</p>
                </div>
                <span className="archival-tag" style={{ color: 'var(--cream)', borderColor: 'rgba(242,235,221,0.25)' }}>
                  Irinave Archive
                </span>
              </div>
            </div>

            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((prev) => (prev + 1) % visibleItems.length);
              }}
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          </div>,
          document.body
        )}
    </div>
  );
}
