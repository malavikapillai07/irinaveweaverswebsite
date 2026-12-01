import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import BrandMark from './BrandMark';
import { useStore } from '../context/useStore';
import './Footer.css';

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  const { showToast } = useStore();
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    setError('');
    if (!firstName.trim()) {
      setError('Please enter your first name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    showToast(`Thank you, ${firstName.trim()} — subscribed to Loom Chronicles`);
    setFirstName('');
    setEmail('');
  };

  return (
    <footer className="site-footer surface-maroon">
      <div className="container footer-grid">
        {/* LEFT COLUMN: Navigation Links & Social Media Icons */}
        <div className="footer-col footer-col-left">
          <p className="footer-heading">Explore</p>
          <ul className="footer-nav-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/gallery">Gallery</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>

          <div className="footer-socials" aria-label="Social Media Channels">
            <a
              href="#social-instagram"
              onClick={(e) => {
                e.preventDefault();
                showToast('Official Instagram channel link pending society verification');
              }}
              aria-label="Instagram (Pending official handle)"
              className="social-pill"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href="#social-facebook"
              onClick={(e) => {
                e.preventDefault();
                showToast('Official Facebook page link pending society verification');
              }}
              aria-label="Facebook (Pending official handle)"
              className="social-pill"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a
              href="#social-youtube"
              onClick={(e) => {
                e.preventDefault();
                showToast('Official documentary archive channel pending verification');
              }}
              aria-label="YouTube Documentary Archive (Pending official handle)"
              className="social-pill"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65">
                <rect x="2" y="5" width="20" height="14" rx="4" />
                <polygon points="10,9 15,12 10,15" fill="currentColor" stroke="none" />
              </svg>
            </a>
          </div>
        </div>

        {/* CENTRE COLUMN: Newsletter Subscription */}
        <div className="footer-col footer-col-center">
          <p className="footer-heading">Letters from the Loom</p>
          <h3 className="footer-newsletter-title">
            Seasonal weaves, oral histories &amp; dispatches from Irinave.
          </h3>
          <p className="footer-desc">
            Receive quiet, infrequent notes documenting our weaving calendar, newly
            released handloom batches, and stories from the collective.
          </p>

          {subscribed ? (
            <div className="newsletter-success" role="status">
              <CheckCircle2 size={19} color="#D4BC94" />
              <span>You are on the list for upcoming dispatches from Irinave Weavers.</span>
            </div>
          ) : (
            <form className="footer-newsletter-form" onSubmit={handleSubscribe} noValidate>
              <div className="newsletter-fields">
                <div className="field-wrap">
                  <label htmlFor="footer-fname" className="sr-only">First Name</label>
                  <input
                    id="footer-fname"
                    type="text"
                    placeholder="First name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="footer-input"
                  />
                </div>
                <div className="field-wrap">
                  <label htmlFor="footer-email" className="sr-only">Email Address</label>
                  <input
                    id="footer-email"
                    type="email"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="footer-input"
                  />
                </div>
              </div>
              {error && <p className="footer-form-error" role="alert">{error}</p>}
              <button type="submit" className="btn btn-primary footer-signup-btn">
                Sign Up for Dispatches
              </button>
            </form>
          )}
        </div>

        {/* RIGHT COLUMN: Send Message CTA, Contact Placeholders, Society Address, Logo */}
        <div className="footer-col footer-col-right">
          <p className="footer-heading">Connect with the Collective</p>

          <Link to="/contact" className="footer-message-cta">
            <span>Send Us a Message</span>
            <ArrowUpRight size={18} />
          </Link>

          <div className="footer-contact-meta">
            <div className="meta-block">
              <span className="meta-label">Society Address</span>
              <p className="meta-placeholder">
                X84C+W9F, Irinave – Pappinisseri Bypass Rd,
                <br />
                Irinave, Kannapuram, Kerala 670301
              </p>
            </div>
            <div className="meta-block">
              <span className="meta-label">Telephone</span>
              <p className="meta-placeholder">
                <a href="tel:04972867341" style={{ color: 'var(--cream-loom)' }}>
                  0497 286 7341
                </a>
              </p>
            </div>
          </div>

          <div className="footer-brand-wrap">
            <BrandMark light />
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="container footer-bottom">
        <p>
          &copy; {CURRENT_YEAR} Irinav Weavers Indl. Co-op. Society Ltd. &bull; Handwoven in Irinave.
        </p>
        <p className="footer-bottom-note">
          Awareness &amp; Storytelling Platform &bull; Pure Handloom Cotton
        </p>
      </div>

      {/* Official Kara Border along the foot of every page (Brand Guidelines p. 29) */}
      <div className="kara-border kara-border-on-dark" aria-hidden="true" />
    </footer>
  );
}
