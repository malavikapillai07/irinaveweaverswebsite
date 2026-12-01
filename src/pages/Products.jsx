import { useState, useEffect, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'react-router-dom';
import {
  Heart,
  ShoppingBag,
  X,
  Plus,
  Minus,
  Eye,
  SlidersHorizontal,
} from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/siteData';
import { getMedia } from '../data/media';
import { formatINR } from '../utils/format';
import { useStore } from '../context/useStore';
import { useReveal } from '../hooks/useReveal';
import './ShopPages.css';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [selectedProduct, setSelectedProduct] = useState(() => {
    const highlightId = searchParams.get('highlight');
    return highlightId ? PRODUCTS.find((p) => p.id === highlightId) || null : null;
  });
  const [modalQty, setModalQty] = useState(1);

  const { addToCart, wishlist, toggleWishlist } = useStore();
  useReveal(`${activeCategory}-${sortBy}`);

  const closeModal = useCallback(() => {
    setSelectedProduct(null);
    if (searchParams.has('highlight')) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('highlight');
      setSearchParams(nextParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && selectedProduct) closeModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProduct, closeModal]);

  useEffect(() => {
    if (selectedProduct) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProduct]);

  const filteredProducts = useMemo(() => {
    const base =
      activeCategory === 'All'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeCategory);

    if (sortBy === 'price-asc') return [...base].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [activeCategory, sortBy]);

  return (
    <div className="products-page page-enter">
      {/* HERO */}
      <section className="products-hero surface-warm">
        <div className="container">
          <span className="eyebrow">The Handloom Catalogue</span>
          <h1 className="display-xl">
            Pure Cotton, <em>Small-Batch Weaves.</em>
          </h1>
          <p className="lead-text" style={{ marginTop: '1.15rem', maxWidth: '650px' }}>
            Each piece in our collection is woven on wooden frame looms using breathable
            combed and kora cottons. Every purchase directly supports our weaving community.
          </p>
        </div>
      </section>

      {/* FILTER & SORT BAR */}
      <section className="catalogue-controls-bar surface-cream">
        <div className="container controls-flex">
          <div className="category-pills" role="tablist" aria-label="Product categories">
            {PRODUCT_CATEGORIES.map((cat) => {
              const count =
                cat === 'All'
                  ? PRODUCTS.length
                  : PRODUCTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`cat-filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  <span>{cat}</span>
                  <small>{count}</small>
                </button>
              );
            })}
          </div>

          <div className="sort-control">
            <SlidersHorizontal size={15} />
            <label htmlFor="product-sort" className="mono-note">
              Sort:
            </label>
            <select
              id="product-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Curated Order</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="section-pad-sm surface-cream">
        <div className="container">
          <div className="catalogue-grid">
            {filteredProducts.map((product) => {
              const media = getMedia(product.imageKey);
              const isSaved = wishlist.includes(product.id);
              return (
                <article key={product.id} className="catalogue-card reveal is-visible">
                  <div className="catalogue-card-media">
                    <button
                      type="button"
                      className="catalogue-img-trigger"
                      onClick={() => {
                        setSelectedProduct(product);
                        setModalQty(1);
                      }}
                      aria-label={`Inspect ${product.name}`}
                    >
                      <img
                        src={media.src}
                        alt={product.name}
                        loading="lazy"
                        style={{ objectPosition: media.objectPosition || 'center center' }}
                      />
                      <span className="quick-inspect-pill">
                        <Eye size={14} />
                        <span>Inspect Weave</span>
                      </span>
                    </button>

                    <button
                      type="button"
                      className={`wishlist-fab ${isSaved ? 'is-saved' : ''}`}
                      onClick={() => toggleWishlist(product.id, product.name)}
                      aria-label={
                        isSaved
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                    >
                      <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div className="catalogue-card-body">
                    <div>
                      <div className="catalogue-header-row">
                        <h2 className="catalogue-title">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedProduct(product);
                              setModalQty(1);
                            }}
                          >
                            {product.name}
                          </button>
                        </h2>
                        <strong className="catalogue-price">
                          {formatINR(product.price)}
                        </strong>
                      </div>

                      <p className="catalogue-weave-spec">{product.weaveSpec}</p>
                    </div>

                    <div className="catalogue-actions">
                      <button
                        type="button"
                        className="catalogue-add-btn"
                        onClick={() => addToCart(product, 1, true)}
                      >
                        <ShoppingBag size={14} />
                        <span>Add to Cart</span>
                      </button>
                      <button
                        type="button"
                        className="catalogue-detail-btn"
                        onClick={() => {
                          setSelectedProduct(product);
                          setModalQty(1);
                        }}
                      >
                        Details
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCT DETAIL MODAL — Rendered via Portal directly on document.body */}
      {selectedProduct &&
        createPortal(
          <div
            className="product-modal-backdrop"
            onClick={closeModal}
            role="dialog"
            aria-modal="true"
            aria-label={selectedProduct.name}
          >
            <div
              className="product-modal-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                onClick={closeModal}
                aria-label="Close product detail view"
              >
                <X size={20} />
              </button>

              <div className="product-modal-grid">
                <div className="product-modal-gallery">
                  <div className="modal-main-image">
                    <img
                      src={getMedia(selectedProduct.imageKey).src}
                      alt={selectedProduct.name}
                    />
                  </div>
                </div>

                <div className="product-modal-details">
                  <div className="modal-header-tags">
                    <span className="archival-tag">{selectedProduct.category}</span>
                    <span className="mono-note">{selectedProduct.code}</span>
                  </div>

                  <h2 className="display-sm" style={{ marginTop: '0.6rem', color: 'var(--maroon)' }}>
                    {selectedProduct.name}
                  </h2>

                  <p className="modal-price">{formatINR(selectedProduct.price)}</p>

                  <p className="body-text" style={{ marginTop: '0.65rem', fontSize: '0.9rem' }}>
                    {selectedProduct.description}
                  </p>

                  <div className="modal-spec-table">
                    <div>
                      <span className="mono-note">Weave &amp; Count</span>
                      <p>{selectedProduct.weaveSpec}</p>
                    </div>
                    <div>
                      <span className="mono-note">Craft Cadence</span>
                      <p>{selectedProduct.loomTime}</p>
                    </div>
                    <div>
                      <span className="mono-note">Textile Care</span>
                      <p>{selectedProduct.care}</p>
                    </div>
                  </div>

                  <p className="modal-placeholder-disclaimer">
                    {selectedProduct.placeholderNote}
                  </p>

                  <div className="modal-purchase-row">
                    <div className="qty-stepper modal-qty">
                      <button
                        type="button"
                        onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span>{modalQty}</span>
                      <button
                        type="button"
                        onClick={() => setModalQty((q) => q + 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ flex: 1, padding: '0.72rem 1.25rem', borderRadius: '8px' }}
                      onClick={() => {
                        addToCart(selectedProduct, modalQty, true);
                        closeModal();
                      }}
                    >
                      <ShoppingBag size={15} />
                      <span>
                        Add to Cart &bull; {formatINR(selectedProduct.price * modalQty)}
                      </span>
                    </button>

                    <button
                      type="button"
                      className={`modal-wishlist-btn ${
                        wishlist.includes(selectedProduct.id) ? 'is-saved' : ''
                      }`}
                      onClick={() =>
                        toggleWishlist(selectedProduct.id, selectedProduct.name)
                      }
                      aria-label="Save to wishlist"
                    >
                      <Heart
                        size={17}
                        fill={
                          wishlist.includes(selectedProduct.id) ? 'currentColor' : 'none'
                        }
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
