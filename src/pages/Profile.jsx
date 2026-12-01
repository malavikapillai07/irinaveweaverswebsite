import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Package,
  Heart,
  Settings,
  LogOut,
  LogIn,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { useStore } from '../context/useStore';
import { PRODUCTS } from '../data/siteData';
import { getMedia } from '../data/media';
import { formatINR } from '../utils/format';
import './UtilityPages.css';

export default function Profile() {
  const {
    profile,
    updateProfile,
    orders,
    wishlist,
    toggleWishlist,
    addToCart,
    showToast,
  } = useStore();

  const [activeTab, setActiveTab] = useState('overview');
  const [editForm, setEditForm] = useState({
    fullName: profile.fullName,
    email: profile.email,
    location: profile.location,
  });

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleSaveDetails = (e) => {
    e.preventDefault();
    updateProfile({
      fullName: editForm.fullName.trim() || 'Meera Nair',
      email: editForm.email.trim(),
      location: editForm.location.trim(),
    });
  };

  const handleToggleSession = () => {
    if (profile.isSignedIn) {
      updateProfile({ isSignedIn: false }, { silent: true });
      showToast('Signed out');
    } else {
      updateProfile({ isSignedIn: true }, { silent: true });
      showToast('Signed in');
    }
  };

  return (
    <div className="profile-page page-enter">
      <section className="profile-hero surface-forest">
        <div className="container profile-hero-flex">
          <div className="profile-avatar-row">
            <div className="profile-monogram">
              <img
                src="/images/profile-meera.jpg"
                alt={profile.fullName}
                className="profile-avatar-img"
              />
            </div>
            <div>
              <span className="eyebrow eyebrow-light" style={{ marginBottom: '0.4rem' }}>
                {profile.roleLabel}
              </span>
              <h1 className="display-md" style={{ color: 'var(--cream)' }}>
                {profile.isSignedIn ? profile.fullName : 'Signed Out'}
              </h1>
              <p style={{ color: 'rgba(242, 235, 221, 0.72)', fontSize: '0.88rem' }}>
                {profile.location} &bull; Member since {profile.memberSince}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-outline-light"
            onClick={handleToggleSession}
          >
            {profile.isSignedIn ? (
              <>
                <LogOut size={16} />
                <span>Log Out</span>
              </>
            ) : (
              <>
                <LogIn size={16} />
                <span>Sign In to Dashboard</span>
              </>
            )}
          </button>
        </div>
      </section>

      <section className="section-pad-sm surface-cream">
        <div className="container">
          {!profile.isSignedIn ? (
            <div className="signed-out-card">
              <User size={34} color="var(--maroon)" />
              <h2 className="display-sm">You are currently logged out</h2>
              <p className="body-text" style={{ maxWidth: '480px' }}>
                Sign back in to view your saved items, order history, and account
                settings.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleToggleSession}
              >
                Sign In
              </button>
            </div>
          ) : (
            <div className="profile-dashboard-grid">
              {/* Sidebar Nav */}
              <aside className="profile-sidebar">
                <button
                  type="button"
                  className={`profile-nav-btn ${activeTab === 'overview' ? 'is-active' : ''}`}
                  onClick={() => setActiveTab('overview')}
                >
                  <User size={17} />
                  <span>Profile &amp; User Details</span>
                </button>
                <button
                  type="button"
                  className={`profile-nav-btn ${activeTab === 'orders' ? 'is-active' : ''}`}
                  onClick={() => setActiveTab('orders')}
                >
                  <Package size={17} />
                  <span>Order History ({orders.length})</span>
                </button>
                <button
                  type="button"
                  className={`profile-nav-btn ${activeTab === 'saved' ? 'is-active' : ''}`}
                  onClick={() => setActiveTab('saved')}
                >
                  <Heart size={17} />
                  <span>Saved Products ({savedProducts.length})</span>
                </button>
                <button
                  type="button"
                  className={`profile-nav-btn ${activeTab === 'settings' ? 'is-active' : ''}`}
                  onClick={() => setActiveTab('settings')}
                >
                  <Settings size={17} />
                  <span>Account Settings</span>
                </button>
              </aside>

              {/* Main Content Area */}
              <div className="profile-content-panel">
                {activeTab === 'overview' && (
                  <div>
                    <span className="eyebrow">Profile Details</span>
                    <h2 className="display-sm" style={{ marginBottom: '1.25rem' }}>
                      Personal Information
                    </h2>

                    <div className="profile-kpi-row">
                      <div className="kpi-box">
                        <span className="mono-note">Saved Items</span>
                        <strong>{savedProducts.length}</strong>
                      </div>
                      <div className="kpi-box">
                        <span className="mono-note">Orders Placed</span>
                        <strong>{orders.length}</strong>
                      </div>
                      <div className="kpi-box">
                        <span className="mono-note">Account Status</span>
                        <strong>Active Member</strong>
                      </div>
                    </div>

                    <form
                      onSubmit={handleSaveDetails}
                      className="editorial-form"
                      style={{ marginTop: '2rem', maxWidth: '580px' }}
                    >
                      <div className="form-group">
                        <label htmlFor="pf-name">Display Name</label>
                        <input
                          id="pf-name"
                          type="text"
                          value={editForm.fullName}
                          onChange={(e) =>
                            setEditForm({ ...editForm, fullName: e.target.value })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="pf-email">Preferred Email</label>
                        <input
                          id="pf-email"
                          type="email"
                          placeholder="Add your email for dispatch notes"
                          value={editForm.email}
                          onChange={(e) =>
                            setEditForm({ ...editForm, email: e.target.value })
                          }
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="pf-loc">City / Region</label>
                        <input
                          id="pf-loc"
                          type="text"
                          value={editForm.location}
                          onChange={(e) =>
                            setEditForm({ ...editForm, location: e.target.value })
                          }
                        />
                      </div>
                      <button
                        type="submit"
                        className="btn btn-forest"
                        style={{ alignSelf: 'flex-start' }}
                      >
                        Save User Details
                      </button>
                    </form>
                  </div>
                )}

                {activeTab === 'orders' && (
                  <div>
                    <span className="eyebrow">Orders</span>
                    <h2 className="display-sm" style={{ marginBottom: '1.25rem' }}>
                      Order History
                    </h2>

                    {orders.length === 0 ? (
                      <div className="profile-empty-sub">
                        <p className="body-text">
                          You have not placed any orders yet.
                        </p>
                        <Link to="/products" className="btn btn-outline" style={{ marginTop: '1rem' }}>
                          Browse Handloom Catalogue
                        </Link>
                      </div>
                    ) : (
                      <div className="orders-history-list">
                        {orders.map((ord) => (
                          <div key={ord.id} className="order-history-card">
                            <div className="order-history-head">
                              <div>
                                <strong>#{ord.id}</strong>
                                <span className="mono-note" style={{ marginLeft: '0.75rem' }}>
                                  {ord.createdAt}
                                </span>
                              </div>
                              <span className="archival-tag">{ord.status}</span>
                            </div>
                            <ul className="order-history-items">
                              {ord.items.map((it) => (
                                <li key={it.id}>
                                  <span>
                                    {it.name} &times; {it.quantity}
                                  </span>
                                  <span>{formatINR(it.price * it.quantity)}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="order-history-foot">
                              <span className="mono-note">
                                Ship to: {ord.delivery.city}, {ord.delivery.state}
                              </span>
                              <strong>Total: {formatINR(ord.subtotal)}</strong>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'saved' && (
                  <div>
                    <span className="eyebrow">Wishlist</span>
                    <h2 className="display-sm" style={{ marginBottom: '1.25rem' }}>
                      Saved Handloom Textiles
                    </h2>

                    {savedProducts.length === 0 ? (
                      <div className="profile-empty-sub">
                        <p className="body-text">
                          No saved textiles yet. Tap the heart icon on any product to
                          collect weaves here.
                        </p>
                        <Link to="/products" className="btn btn-outline" style={{ marginTop: '1rem' }}>
                          Explore Collection
                        </Link>
                      </div>
                    ) : (
                      <div className="saved-products-grid">
                        {savedProducts.map((item) => {
                          const media = getMedia(item.imageKey);
                          return (
                            <div key={item.id} className="saved-product-card">
                              <img src={media.src} alt={item.name} />
                              <div className="saved-product-body">
                                <span className="mono-note">{item.category}</span>
                                <h4>{item.name}</h4>
                                <strong>{formatINR(item.price)}</strong>
                                <div className="saved-product-btns">
                                  <button
                                    type="button"
                                    className="btn btn-primary"
                                    style={{ padding: '0.55rem 0.85rem', fontSize: '0.74rem' }}
                                    onClick={() => addToCart(item, 1, true)}
                                  >
                                    <ShoppingBag size={14} />
                                    <span>Add to Cart</span>
                                  </button>
                                  <button
                                    type="button"
                                    className="saved-remove-btn"
                                    onClick={() => toggleWishlist(item.id, item.name)}
                                    aria-label="Remove from saved"
                                  >
                                    <Trash2 size={15} />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'settings' && (
                  <div>
                    <span className="eyebrow">Preferences</span>
                    <h2 className="display-sm" style={{ marginBottom: '1.25rem' }}>
                      Account &amp; Communication Settings
                    </h2>

                    <div className="settings-toggle-list">
                      <label className="setting-toggle-row">
                        <div>
                          <h4>Letters from the Loom Newsletter</h4>
                          <p className="body-text">
                            Receive seasonal weaving calendar notes and new handloom batch
                            announcements.
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={profile.newsletterOptIn}
                          onChange={(e) =>
                            updateProfile({ newsletterOptIn: e.target.checked })
                          }
                        />
                      </label>

                      <label className="setting-toggle-row">
                        <div>
                          <h4>Collection &amp; Story Updates</h4>
                          <p className="body-text">
                            Notify me when new handloom pieces and stories from Irinave
                            are added.
                          </p>
                        </div>
                        <input
                          type="checkbox"
                          checked={profile.craftUpdatesOptIn}
                          onChange={(e) =>
                            updateProfile({ craftUpdatesOptIn: e.target.checked })
                          }
                        />
                      </label>
                    </div>

                    <div style={{ marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
                      <button
                        type="button"
                        className="btn btn-outline"
                        onClick={handleToggleSession}
                      >
                        <LogOut size={16} />
                        <span>Sign Out of This Browser</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
