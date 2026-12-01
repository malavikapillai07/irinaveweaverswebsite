import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, ShieldCheck } from 'lucide-react';
import EditorialImage from '../components/EditorialImage';
import { useReveal } from '../hooks/useReveal';
import { HERITAGE_TIMELINE } from '../data/siteData';
import './StoryPages.css';

export default function About() {
  useReveal('about');

  return (
    <div className="about-page page-enter">
      {/* 1. PAGE HERO */}
      <section className="editorial-page-hero surface-warm">
        <div className="container page-hero-split">
          <div className="page-hero-copy">
            <span className="eyebrow">About Us / Irinave, Kannur</span>
            <h1 className="display-xl">
              An Enduring Fellowship of <em>Warp, Timber &amp; Place.</em>
            </h1>
            <p className="lead-text" style={{ marginTop: '1.35rem', maxWidth: '610px' }}>
              Rooted in the historic weaving landscape of Northern Kerala, Irinave
              Weavers preserves the slow, architectural craft of handloom cotton
              through collective stewardship.
            </p>
          </div>
          <div className="page-hero-media">
            <EditorialImage
              mediaKey="aboutWarpHands"
              aspectRatio="4 / 3"
              priority
              caption="Aligning cotton warp threads across wooden lease rods in Irinave"
            />
          </div>
        </div>
      </section>

      {/* 2. INTRODUCTION TO IRINAVE WEAVERS */}
      <section className="section-pad surface-cream">
        <div className="container editorial-two-col">
          <div className="sticky-label-col reveal">
            <span className="eyebrow">01 / Introduction</span>
            <h2 className="display-md">Who We Are</h2>
            <p className="mono-note" style={{ marginTop: '0.75rem' }}>
              Irinave &bull; Malabar Coast &bull; Kerala
            </p>
          </div>

          <div className="narrative-col reveal reveal-delay-1">
            <p className="serif-dropcap">
              Irinave sits within Kannur’s celebrated handloom corridor—a region where
              coastal humidity, riverine breezes, and centuries of maritime trade shaped
              one of India’s most respected cotton-weaving traditions. At Irinave
              Weavers, looms do not hum with impersonal automation; they resonate with
              the measured wooden cadence of human hands and feet working in unison.
            </p>
            <p className="body-text" style={{ marginTop: '1.35rem' }}>
              This platform serves first and foremost as a cultural record and bridge of
              awareness—inviting visitors to understand what distinguishes true handloom
              cloth from mass-market powerloom replicas, to witness the multi-stage
              labour behind a single saree or mundu, and to stand alongside the community
              that keeps this knowledge alive.
            </p>
          </div>
        </div>
      </section>

      {/* 3. HISTORY AND HERITAGE */}
      <section className="section-pad surface-cream">
        <div className="container asym-story-row">
          <div className="asym-story-text reveal">
            <span className="eyebrow">02 / History &amp; Heritage</span>
            <h2 className="display-lg">
              How Malabar’s wooden looms shaped a distinct textile language.
            </h2>
            <p className="body-text" style={{ marginTop: '1.35rem' }}>
              While many regions of India wove primarily on pit looms, Northern Kerala
              became renowned for adopting and refining the sturdy wooden{' '}
              <strong>Malabar Frame Loom</strong>. Built from seasoned local hardwoods
              such as jackfruit and teak, the frame loom allowed wider reed widths,
              firmer beat-up, crisp double selvedges, and complex multi-treadle weaves.
            </p>
            <p className="body-text" style={{ marginTop: '1rem' }}>
              From airy unbleached <em>kora</em> mundus and absorbent cellular{' '}
              <em>thorthu</em> towels to yarn-dyed checked sarees and export-grade
              furnishings, Kannur’s weaving villages earned global recognition—even
              securing Geographical Indication (GI) stature for the broader Cannanore
              home-furnishing and Malabar handloom ethos.
            </p>
          </div>

          <div className="asym-story-media reveal reveal-delay-1">
            <EditorialImage
              mediaKey="aboutHistoryHands"
              aspectRatio="1 / 1"
              caption="Artisan hands knotting a fine warp thread above the wooden loom beam"
            />
          </div>
        </div>
      </section>

      {/* 4. THE WEAVING SOCIETY */}
      <section className="section-pad surface-forest">
        <div className="container society-grid">
          <div className="reveal">
            <span className="eyebrow eyebrow-light">03 / The Weaving Society</span>
            <h2 className="display-lg" style={{ color: 'var(--cream)' }}>
              Collective ownership, shared skill, mutual dignity.
            </h2>
            <p
              style={{
                color: 'rgba(242, 235, 221, 0.82)',
                marginTop: '1.25rem',
                lineHeight: 1.75,
              }}
            >
              In Kerala’s cooperative handloom tradition, a weaving society is far more
              than a workplace—it is a social anchor. Raw yarn procurement, hank dyeing,
              warping frames, loom maintenance, quality inspection, and fair piece-rate
              wages are coordinated collectively so individual weavers are shielded from
              exploitative middlemen.
            </p>

            <div className="society-archival-box">
              <span className="mono-note" style={{ color: 'var(--beige-light)' }}>
                Registered Cooperative Society
              </span>
              <p>
                Irinav Weavers&rsquo; Indl. Co-op. Society Ltd. &bull; Reg. No.{' '}
                <strong>HL. IND. (C) 19</strong> &bull; P.O. Irinave, Kannapuram, Kannur,
                Kerala 670301
              </p>
            </div>
          </div>

          <div className="society-cards reveal reveal-delay-1">
            <div className="society-stat-card">
              <span className="mono-note" style={{ color: 'var(--beige-light)' }}>
                Pre-Loom Guild
              </span>
              <h3>Winding, Dyeing &amp; Sizing</h3>
              <p>
                Skilled ancillary artisans prepare hanks, natural rice-starch sizing, and
                faultless bobbins before a warp ever reaches the loom beam.
              </p>
            </div>
            <div className="society-stat-card">
              <span className="mono-note" style={{ color: 'var(--beige-light)' }}>
                Loom Hall
              </span>
              <h3>Master Frame-Loom Weavers</h3>
              <p>
                Artisans translate yarn counts and border drafts into supple, breathable
                textiles—inspecting every centimetre under natural window light.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. OUR JOURNEY (TIMELINE) */}
      <section className="section-pad surface-light">
        <div className="container">
          <div className="reveal" style={{ maxWidth: '680px', marginBottom: '3.5rem' }}>
            <span className="eyebrow">04 / Our Journey</span>
            <h2 className="display-lg">
              Across decades of changing tides, <em>the shuttle continues.</em>
            </h2>
          </div>

          <div className="heritage-timeline">
            {HERITAGE_TIMELINE.map((node, index) => (
              <div key={node.title} className="timeline-row reveal">
                <div className="timeline-era">
                  <span className="timeline-index">0{index + 1}</span>
                  <strong>{node.era}</strong>
                </div>
                <div className="timeline-marker">
                  <span className="timeline-dot" />
                </div>
                <div className="timeline-body">
                  <h3>{node.title}</h3>
                  <p className="body-text">{node.body}</p>
                  {!node.verified && (
                    <span className="archival-tag" style={{ marginTop: '0.75rem' }}>
                      Placeholder Milestone &bull; Awaiting Society Ledger
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MISSION AND VISION */}
      <section className="section-pad surface-warm">
        <div className="container mission-vision-grid">
          <article className="mv-panel reveal">
            <div className="mv-icon">
              <Compass size={24} />
            </div>
            <span className="eyebrow">05 / Our Mission</span>
            <h2 className="display-md">One Clear, Consistent Handloom Identity</h2>
            <p className="body-text" style={{ marginTop: '1rem' }}>
              To present the society’s handwoven products with one clear, consistent
              identity in every shop, package and post, so buyers recognise Irinav Weavers
              wherever they meet it—while sustaining dignified, year-round livelihoods for
              Irinave’s weavers and pre-loom artisans.
            </p>
          </article>

          <article className="mv-panel reveal reveal-delay-1">
            <div className="mv-icon">
              <Eye size={24} />
            </div>
            <span className="eyebrow">06 / Our Vision</span>
            <h2 className="display-md">Keeping Irinave’s Handloom Alive &amp; Valued</h2>
            <p className="body-text" style={{ marginTop: '1rem' }}>
              To keep the handloom tradition of Irinave alive and valued, as a craft people
              choose for its quality and its story. Heritage, not old-fashioned. Local, but
              proud to travel. Handmade, and it shows.
            </p>
          </article>
        </div>
      </section>

      {/* 7. CULTURAL SIGNIFICANCE OF HANDLOOM */}
      <section className="section-pad surface-cream">
        <div className="container editorial-two-col">
          <div className="sticky-label-col reveal">
            <span className="eyebrow">07 / Cultural Significance</span>
            <h2 className="display-md">
              Woven into every threshold of Kerala life.
            </h2>
          </div>

          <div className="narrative-col reveal reveal-delay-1">
            <p className="body-text">
              From Vishu mornings, Onam gatherings, and temple rituals to the simple
              solace of a soft cotton <em>thorthu</em> after monsoon rain, handwoven
              unbleached cotton accompanies every season of life in Kerala. Its restraint—cream
              fields punctuated by a single band of maroon, kasavu gold, or kannur teal—embodies
              quiet grace rather than ostentation.
            </p>
            <div className="cultural-callout">
              <ShieldCheck size={20} color="var(--maroon)" />
              <p>
                True handloom breathes with a slightly irregular micro-grid created by
                human shuttle tension—cooling in summer, insulating gently in monsoon
                breezes, and softening over decades.
              </p>
            </div>
            <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link to="/products" className="btn btn-primary">
                <span>Explore Handloom Textiles</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/gallery" className="btn btn-outline">
                Open Visual Archive
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
