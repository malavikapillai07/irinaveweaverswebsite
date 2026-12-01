import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, ShoppingBag, Sparkles, CheckCircle2 } from 'lucide-react';
import EditorialImage from '../components/EditorialImage';
import { formatINR } from '../utils/format';
import { useStore } from '../context/useStore';
import { useReveal } from '../hooks/useReveal';
import { getMedia } from '../data/media';
import {
  PRODUCTS,
  WEAVING_PROCESS_STEPS,
  GALLERY_ITEMS,
} from '../data/siteData';
import './Home.css';

export default function Home() {
  useReveal('home');
  const { addToCart, wishlist, toggleWishlist, showToast } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const galleryPreview = GALLERY_ITEMS.slice(0, 3);

  const [homeContact, setHomeContact] = useState({
    name: '',
    email: '',
    subject: 'Collective Visit / Craft Enquiry',
    message: '',
  });
  const [contactError, setContactError] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const handleHomeEnquiry = (e) => {
    e.preventDefault();
    setContactError('');
    if (!homeContact.name.trim() || !homeContact.email.trim() || !homeContact.message.trim()) {
      setContactError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(homeContact.email.trim())) {
      setContactError('Please provide a valid email address.');
      return;
    }
    setContactSent(true);
    showToast('Enquiry logged for Irinave Weavers collective');
    setHomeContact({ name: '', email: '', subject: 'Collective Visit / Craft Enquiry', message: '' });
  };

  const heroMedia = getMedia('homeHeroWeaver');

  return (
    <div className="home-page page-enter">
      {/* SECTION 02: Full-Screen Hero Section (Navbar is Section 01 rendered in Layout) */}
      <section className="home-hero" aria-label="Introduction Hero">
        <div className="home-hero-media">
          <img
            src={heroMedia.src}
            alt={heroMedia.alt}
            loading="eager"
            fetchPriority="high"
            style={{ objectPosition: heroMedia.objectPosition || 'center 25%' }}
          />
          <div className="home-hero-scrim" />
        </div>

        <div className="container home-hero-content">
          <div className="home-hero-copy">
            <span className="eyebrow eyebrow-light">
              Irinave &bull; Kannur District &bull; Northern Kerala
            </span>
            <h1 className="display-xl home-hero-title">
              Where Every Thread Remembers the <em>Rhythm of the Hand.</em>
            </h1>
            <p className="home-hero-lead">
              A living archive and digital home for <strong>Irinave Weavers</strong>—celebrating
              generations of Malabar frame-loom mastery, unbleached cotton breathability,
              and the quiet dignity of our weaving community.
            </p>
            <div className="home-hero-actions">
              <Link to="/products" className="btn btn-primary">
                <span>Explore Handloom Textiles</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/about" className="btn btn-outline-light">
                <span>Our Heritage Story</span>
              </Link>
            </div>
          </div>

          <div className="home-hero-footnote">
            <div className="hero-stat-item">
              <span className="hero-stat-label">Tradition</span>
              <strong>Malabar Frame Loom</strong>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-label">Materiality</span>
              <strong>100% Combed &amp; Kora Cotton</strong>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-label">Co-op Society</span>
              <strong>HL. IND. (C) 19 &bull; P.O. Irinave</strong>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: Introduction to Irinave Weavers */}
      <section className="section-pad surface-cream">
        <div className="container intro-editorial-grid">
          <div className="intro-left reveal">
            <span className="eyebrow">01 / The Collective</span>
            <h2 className="display-lg">
              Not a factory floor, <br />
              <em>a shared cadence of wood and yarn.</em>
            </h2>
            <div className="intro-quote-box">
              <p>
                In Irinave, weaving has never been merely an occupation—it is an
                inherited language spoken through taut cotton warps, wooden treadles,
                and coastal morning light.
              </p>
            </div>
          </div>

          <div className="intro-right reveal reveal-delay-1">
            <p className="lead-text">
              Nestled in the historic handloom heartland of Kannur, Kerala, Irinave
              Weavers represents a community-rooted commitment to authentic handwoven
              textiles in an age of rapid mechanized imitation.
            </p>
            <p className="body-text" style={{ marginTop: '1.25rem' }}>
              Each saree, mundu, stole, and metre of cloth passes through multiple pairs
              of skilled hands—from hank washing and charkha bobbin winding to street
              warping, reed denting, and rhythmic shuttle throwing. No two pieces are
              identically sterile; every selvedge carries the subtle signature of human
              touch.
            </p>
            <div style={{ marginTop: '2rem' }}>
              <Link to="/about" className="link-editorial">
                <span>Read Our Collective Story</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="selvedge-divider" aria-hidden="true" />

      {/* SECTION 04: Heritage and History Section */}
      <section className="section-pad surface-warm">
        <div className="container heritage-asym-grid">
          <div className="heritage-visual reveal">
            <EditorialImage
              mediaKey="heritageLoomHall"
              aspectRatio="4 / 4.4"
              caption="Sunlit Malabar frame looms and freshly woven cotton inside the Irinave weaving hall"
              meta="Kannur Weaving Tradition"
            />
          </div>

          <div className="heritage-narrative reveal reveal-delay-1">
            <span className="eyebrow">02 / Heritage &amp; Lineage</span>
            <h2 className="display-md">
              Born in Malabar’s storied cotton belt, sustained by cooperative resilience.
            </h2>
            <p className="body-text" style={{ marginTop: '1.25rem' }}>
              Northern Kerala’s coastal villages earned renown across the Indian Ocean
              for textiles engineered by nature for tropical living: unbleached kora
              cottons that cool the skin, crisp yarn-dyed checks, and resilient home
              weaves crafted on sturdy wooden frame looms.
            </p>
            <p className="body-text" style={{ marginTop: '1rem' }}>
              Through shifting economies and the rise of industrial powerlooms, cooperative
              weaving societies in settlements like Irinave safeguarded both ancestral
              technique and collective dignity—keeping looms active within walking distance
              of weavers’ homes.
            </p>

            <div className="heritage-pillars">
              <div className="pillar-card">
                <span className="mono-note">Zero Powerloom</span>
                <h4>100% Human-Powered</h4>
                <p>Every pick beaten by hand and foot treadle with near-zero carbon footprint.</p>
              </div>
              <div className="pillar-card">
                <span className="mono-note">Pure Fibre</span>
                <h4>Breathable Cotton</h4>
                <p>Long-staple combed and kora cotton yarns suited to Indian summers &amp; monsoons.</p>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <Link to="/about" className="btn btn-outline">
                Explore History &amp; Society Journey
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05: The Art of Weaving — Editorial Typographic Process */}
      <section className="section-pad surface-light">
        <div className="container">
          <div className="process-intro reveal">
            <span className="eyebrow">03 / The Art of Weaving</span>
            <h2 className="display-lg">
              Forty metres of patience: <br />
              <em>how raw yarn becomes heirloom cloth.</em>
            </h2>
            <p className="lead-text" style={{ maxWidth: '660px', marginTop: '1rem' }}>
              Before the first centimetre of fabric appears on the cloth beam, days of
              collective preparation unfold across courtyards, charkha wheels, and wooden
              looms.
            </p>
          </div>

          <div className="process-cards-grid">
            {WEAVING_PROCESS_STEPS.map((item, idx) => (
              <article
                key={item.step}
                className={`process-editorial-card reveal reveal-delay-${idx % 3}`}
              >
                <span className="process-big-num">{item.step}</span>
                <span className="mono-note" style={{ color: 'var(--maroon)' }}>
                  {item.malayalamTerm}
                </span>
                <h3 className="display-sm" style={{ marginTop: '0.45rem' }}>
                  {item.title}
                </h3>
                <p className="body-text" style={{ marginTop: '0.7rem', fontSize: '0.9rem' }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 07: Featured Products (4 Curated Handloom Pieces) */}
      <section className="section-pad surface-cream">
        <div className="container">
          <div className="section-header-split reveal">
            <div>
              <span className="eyebrow">05 / Small-Batch Collection</span>
              <h2 className="display-lg">
                Woven in Irinave, <br />
                <em>made to live with you for years.</em>
              </h2>
            </div>
            <div className="section-header-side">
              <p className="body-text" style={{ marginBottom: '1.1rem' }}>
                A curated selection of handloom mundus, sarees, and breathable cotton
                shirts. Every purchase directly sustains cooperative loom work.
              </p>
              <Link to="/products" className="link-editorial">
                <span>Explore Handloom Collection</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="featured-products-grid">
            {featuredProducts.map((product, idx) => {
              const media = getMedia(product.imageKey);
              const isSaved = wishlist.includes(product.id);
              return (
                <article
                  key={product.id}
                  className={`product-editorial-card reveal reveal-delay-${idx % 3}`}
                >
                  <div className="product-card-media">
                    <Link to={`/products?highlight=${product.id}`} aria-label={product.name}>
                      <img
                        src={media.src}
                        alt={product.name}
                        loading="lazy"
                        style={{ objectPosition: media.objectPosition || 'center center' }}
                      />
                    </Link>
                    <button
                      type="button"
                      className={`wishlist-fab ${isSaved ? 'is-saved' : ''}`}
                      onClick={() => toggleWishlist(product.id, product.name)}
                      aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
                    >
                      <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div className="product-card-info">
                    <div>
                      <div className="product-card-meta">
                        <h3 className="product-title">
                          <Link to={`/products?highlight=${product.id}`}>{product.name}</Link>
                        </h3>
                        <strong className="product-price">{formatINR(product.price)}</strong>
                      </div>
                      <p className="product-short-desc">{product.weaveSpec}</p>
                    </div>
                    <button
                      type="button"
                      className="btn product-quick-add"
                      onClick={() => addToCart(product, 1, true)}
                    >
                      <ShoppingBag size={14} />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 08: Community and Craftsmanship Impact */}
      <section className="section-pad surface-warm">
        <div className="container impact-layout">
          <div className="impact-header reveal">
            <span className="eyebrow">06 / Community &amp; Ecological Impact</span>
            <h2 className="display-lg">
              Why choosing true handloom matters now more than ever.
            </h2>
          </div>

          <div className="impact-cards-grid">
            <div className="impact-card reveal">
              <Sparkles size={22} color="var(--maroon)" />
              <h3>Cooperative Livelihood Ecosystem</h3>
              <p className="body-text">
                One active handloom supports not only the weaver at the sley, but an
                interdependent circle of dyers, charkha winders, warpers, and reed
                makers—many of them women working close to home.
              </p>
            </div>

            <div className="impact-card reveal reveal-delay-1">
              <Sparkles size={22} color="var(--maroon)" />
              <h3>Slow, Climate-Light Craft</h3>
              <p className="body-text">
                Operated purely by human rhythm and natural daylight, traditional wooden
                looms consume zero industrial electricity for weaving while producing
                biodegradable, long-lasting cotton garments.
              </p>
            </div>

            <div className="impact-card reveal reveal-delay-2">
              <Sparkles size={22} color="var(--maroon)" />
              <h3>Intergenerational Cultural Memory</h3>
              <p className="body-text">
                Every authentic purchase helps make handloom economically viable so the
                knowledge of Malabar reed denting, kara proportions, and cotton counts
                does not vanish with elder masters.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 09: Gallery Preview */}
      <section className="section-pad surface-light">
        <div className="container">
          <div className="section-header-split reveal">
            <div>
              <span className="eyebrow">07 / Visual Archive</span>
              <h2 className="display-lg">
                Textures, timber &amp; <em>light on the warp.</em>
              </h2>
            </div>
            <div className="section-header-side gallery-header-action">
              <Link to="/gallery" className="link-editorial">
                <span>Open Full Documentary Gallery</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="home-gallery-mosaic reveal">
            {galleryPreview.map((item, idx) => {
              const media = getMedia(item.imageKey);
              return (
                <Link
                  to="/gallery"
                  key={item.id}
                  className={`mosaic-tile mosaic-tile-${idx + 1}`}
                >
                  <img src={media.src} alt={item.title} loading="lazy" />
                  <div className="mosaic-overlay">
                    <span className="mono-note" style={{ color: 'var(--beige-light)' }}>
                      {item.category}
                    </span>
                    <h4>{item.title}</h4>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: Explore Our Collection CTA */}
      <div className="weave-check-band" aria-hidden="true" />
      <section className="collection-banner surface-forest">
        <div className="container collection-banner-inner reveal">
          <span className="eyebrow eyebrow-light">Patronage &amp; Preservation</span>
          <h2 className="display-lg" style={{ color: 'var(--cream)', maxWidth: '780px' }}>
            Carry home the honesty of unbleached cotton and hand-thrown weft.
          </h2>
          <p
            style={{
              color: 'rgba(242, 235, 221, 0.8)',
              maxWidth: '580px',
              margin: '1.15rem auto 2.2rem',
              fontSize: '1.02rem',
            }}
          >
            Browse our small-batch catalogue of sarees, set mundus, stoles, tailoring
            yardage, and home linens—or write to us for institutional and design
            collaborations.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/products" className="btn btn-primary">
              <span>Explore Our Collection</span>
              <ArrowRight size={16} />
            </Link>
            <Link to="/about" className="btn btn-outline-light">
              Learn About the Society
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 11: Contact Section */}
      <section className="section-pad surface-cream" id="home-contact">
        <div className="container home-contact-grid">
          <div className="home-contact-info reveal">
            <span className="eyebrow">08 / Correspondence</span>
            <h2 className="display-md">
              Visit the looms, commission yardage, or document our story.
            </h2>
            <p className="body-text" style={{ marginTop: '1rem' }}>
              Whether you are a textile researcher, design studio, student researcher, or
              conscious wearer wishing to connect with Irinave Weavers, we welcome
              thoughtful enquiries.
            </p>

            <div className="home-contact-details">
              <div>
                <span className="mono-note">Location</span>
                <p>
                  X84C+W9F, Irinave – Pappinisseri Bypass Rd, Irinave, Kannapuram, Kerala 670301
                </p>
              </div>
              <div>
                <span className="mono-note">Telephone</span>
                <p>
                  <a href="tel:04972867341" style={{ color: 'var(--maroon)', fontWeight: 500 }}>
                    0497 286 7341
                  </a>
                </p>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <Link to="/contact" className="link-editorial">
                <span>Go to Full Contact &amp; Location Page</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="home-contact-card reveal reveal-delay-1">
            {contactSent ? (
              <div className="contact-sent-state" role="status">
                <CheckCircle2 size={32} color="var(--forest)" />
                <h3 className="display-sm">Thank you for writing to Irinave Weavers</h3>
                <p className="body-text">
                  Your message has been recorded in this prototype interface. Our
                  collective correspondence team will respond once official channels are
                  connected.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setContactSent(false)}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleHomeEnquiry} className="editorial-form" noValidate>
                <h3 className="display-sm" style={{ marginBottom: '1.25rem' }}>
                  Write to the Collective
                </h3>
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="hc-name">Full Name *</label>
                    <input
                      id="hc-name"
                      type="text"
                      placeholder="Your name"
                      value={homeContact.name}
                      onChange={(e) =>
                        setHomeContact({ ...homeContact, name: e.target.value })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="hc-email">Email Address *</label>
                    <input
                      id="hc-email"
                      type="email"
                      placeholder="you@example.com"
                      value={homeContact.email}
                      onChange={(e) =>
                        setHomeContact({ ...homeContact, email: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="hc-subject">Nature of Enquiry</label>
                  <select
                    id="hc-subject"
                    value={homeContact.subject}
                    onChange={(e) =>
                      setHomeContact({ ...homeContact, subject: e.target.value })
                    }
                  >
                    <option>Collective Visit / Craft Enquiry</option>
                    <option>Handloom Product &amp; Bulk Yardage</option>
                    <option>Documentation &amp; Research Collaboration</option>
                    <option>General Appreciation</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="hc-msg">Message *</label>
                  <textarea
                    id="hc-msg"
                    rows={4}
                    placeholder="Share how you would like to connect with Irinave Weavers..."
                    value={homeContact.message}
                    onChange={(e) =>
                      setHomeContact({ ...homeContact, message: e.target.value })
                    }
                  />
                </div>

                {contactError && (
                  <p className="form-error-msg" role="alert">
                    {contactError}
                  </p>
                )}

                <button type="submit" className="btn btn-forest" style={{ width: '100%' }}>
                  Submit Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
      {/* SECTION 12: Footer is rendered consistently in App Layout */}
    </div>
  );
}
