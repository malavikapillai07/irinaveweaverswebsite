import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { User, ShoppingBag, Menu, X } from 'lucide-react';
import BrandMark from './BrandMark';
import { useStore } from '../context/useStore';
import './Navbar.css';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About Us' },
  { to: '/products', label: 'Products' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const { cartCount, setIsCartOpen } = useStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHomeHero = pathname === '/' && !isScrolled && !mobileOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 42);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`site-navbar ${isHomeHero ? 'is-transparent' : 'is-solid'} ${
          isScrolled ? 'is-scrolled' : ''
        }`}
      >
        <div className="container navbar-inner">
          {/* LEFT: Irinave Weavers Logo */}
          <Link to="/" className="navbar-logo" aria-label="Irinave Weavers Home">
            <BrandMark light={isHomeHero} compact />
          </Link>

          {/* CENTRE: Primary 6 Navigation Links */}
          <nav className="navbar-center" aria-label="Primary Navigation">
            <ul className="navbar-links">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `navbar-link ${isActive ? 'is-active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* RIGHT: Profile Icon & Shopping Cart Icon with Dynamic Badge */}
          <div className="navbar-actions">
            <NavLink
              to="/profile"
              className={({ isActive }) =>
                `navbar-icon-btn ${isActive ? 'is-active-icon' : ''}`
              }
              aria-label="Member Profile"
              title="Profile & Saved Textiles"
            >
              <User size={20} strokeWidth={1.65} />
            </NavLink>

            <button
              type="button"
              className="navbar-icon-btn navbar-cart-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping cart, ${cartCount} items`}
              title="Cart"
            >
              <ShoppingBag size={20} strokeWidth={1.65} />
              <span
                className={`cart-badge ${cartCount > 0 ? 'has-items' : ''}`}
                aria-live="polite"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              className="navbar-hamburger"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X size={24} strokeWidth={1.65} /> : <Menu size={24} strokeWidth={1.65} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`mobile-nav-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      >
        <aside
          className={`mobile-nav-drawer ${mobileOpen ? 'is-open' : ''}`}
          onClick={(e) => e.stopPropagation()}
          aria-label="Mobile Navigation"
        >
          <div className="mobile-nav-header">
            <BrandMark compact />
            <button
              type="button"
              className="mobile-close-btn"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          <ul className="mobile-nav-list">
            {NAV_LINKS.map((item, idx) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `mobile-nav-link ${isActive ? 'is-active' : ''}`
                  }
                >
                  <span className="mobile-nav-num">0{idx + 1}</span>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mobile-nav-footer">
            <Link to="/profile" className="mobile-utility-link" onClick={() => setMobileOpen(false)}>
              <User size={18} />
              <span>My Profile &amp; Wishlist</span>
            </Link>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => {
                setMobileOpen(false);
                setIsCartOpen(true);
              }}
            >
              <ShoppingBag size={17} />
              <span>Cart ({cartCount})</span>
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
