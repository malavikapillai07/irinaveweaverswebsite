import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowLeft, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/useStore';
import { formatINR } from '../utils/format';
import { getMedia } from '../data/media';
import './ShopPages.css';

export default function Checkout() {
  const { cart, cartSubtotal, clearCart, recordOrderEnquiry, profile } = useStore();

  const [form, setForm] = useState({
    fullName: profile.fullName || '',
    email: profile.email || '',
    phone: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: 'Kerala',
    pincode: '',
    notes: '',
  });
  const [error, setError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (
      !form.fullName.trim() ||
      !form.email.trim() ||
      !form.phone.trim() ||
      !form.addressLine1.trim() ||
      !form.city.trim() ||
      !form.pincode.trim()
    ) {
      setError('Please complete all required customer and delivery fields marked with *.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address for order confirmation.');
      return;
    }
    if (!/^\d{6}$/.test(form.pincode.trim())) {
      setError('Please enter a valid 6-digit Indian PIN code.');
      return;
    }

    const savedOrder = recordOrderEnquiry({
      customer: {
        fullName: form.fullName.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      },
      delivery: {
        address: `${form.addressLine1.trim()}${
          form.addressLine2.trim() ? ', ' + form.addressLine2.trim() : ''
        }`,
        city: form.city.trim(),
        state: form.state.trim(),
        pincode: form.pincode.trim(),
        notes: form.notes.trim(),
      },
      items: cart,
      subtotal: cartSubtotal,
    });

    clearCart();
    setConfirmedOrder(savedOrder);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <div className="checkout-page page-enter">
        <section className="section-pad surface-cream" style={{ paddingTop: 'calc(var(--nav-height) + 4rem)' }}>
          <div className="container-narrow">
            <div className="checkout-confirmation-card">
              <div className="confirmation-badge">
                <CheckCircle2 size={36} color="var(--forest)" />
              </div>
              <span className="eyebrow" style={{ justifyContent: 'center' }}>
                Order Confirmed
              </span>
              <h1 className="display-lg">
                Thank you, <em>{confirmedOrder.customer.fullName}.</em>
              </h1>
              <p className="lead-text" style={{ marginTop: '0.85rem', maxWidth: '620px' }}>
                Your order <strong>#{confirmedOrder.id}</strong> has been placed with
                Irinav Weavers. We will share dispatch details once your handloom pieces
                are packed.
              </p>

              <div className="confirmation-summary-box">
                <div className="conf-meta-grid">
                  <div>
                    <span className="mono-note">Order ID</span>
                    <strong>{confirmedOrder.id}</strong>
                  </div>
                  <div>
                    <span className="mono-note">Date</span>
                    <strong>{confirmedOrder.createdAt}</strong>
                  </div>
                  <div>
                    <span className="mono-note">Delivery Address</span>
                    <strong>
                      {confirmedOrder.delivery.city}, {confirmedOrder.delivery.state} —{' '}
                      {confirmedOrder.delivery.pincode}
                    </strong>
                  </div>
                  <div>
                    <span className="mono-note">Order Total</span>
                    <strong>{formatINR(confirmedOrder.subtotal)}</strong>
                  </div>
                </div>

                <ul className="conf-items-list">
                  {confirmedOrder.items.map((it) => (
                    <li key={it.id}>
                      <span>
                        {it.name} &times; {it.quantity}
                      </span>
                      <strong>{formatINR(it.price * it.quantity)}</strong>
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
                <Link to="/profile" className="btn btn-forest">
                  View in Profile Order History
                </Link>
                <Link to="/products" className="btn btn-outline">
                  Continue Exploring Collection
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="checkout-page page-enter">
      <section className="checkout-header surface-warm">
        <div className="container">
          <Link to="/products" className="checkout-back-link">
            <ArrowLeft size={16} />
            <span>Back to Handloom Collection</span>
          </Link>
          <h1 className="display-lg" style={{ marginTop: '0.85rem' }}>
            Checkout
          </h1>
        </div>
      </section>

      <section className="section-pad-sm surface-cream">
        <div className="container">
          {cart.length === 0 ? (
            <div className="empty-checkout-box">
              <ShoppingBag size={32} color="var(--terracotta)" />
              <h2 className="display-sm">Your cart is empty</h2>
              <p className="body-text">
                Select handwoven textiles from the catalogue before proceeding to checkout.
              </p>
              <Link to="/products" className="btn btn-primary">
                Browse Handloom Products
              </Link>
            </div>
          ) : (
            <form className="checkout-layout" onSubmit={handleSubmit} noValidate>
              {/* LEFT: Customer & Delivery Information */}
              <div className="checkout-forms-col">
                <div className="checkout-panel">
                  <span className="eyebrow">Step 01</span>
                  <h2 className="display-sm" style={{ marginBottom: '1.25rem' }}>
                    Customer Information
                  </h2>
                  <div className="editorial-form">
                    <div className="form-group">
                      <label htmlFor="co-name">Full Name *</label>
                      <input
                        id="co-name"
                        type="text"
                        placeholder="Enter your full name"
                        value={form.fullName}
                        onChange={handleChange('fullName')}
                      />
                    </div>
                    <div className="form-row-2">
                      <div className="form-group">
                        <label htmlFor="co-email">Email Address *</label>
                        <input
                          id="co-email"
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange('email')}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="co-phone">Mobile Number *</label>
                        <input
                          id="co-phone"
                          type="tel"
                          placeholder="10-digit mobile number"
                          value={form.phone}
                          onChange={handleChange('phone')}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="checkout-panel">
                  <span className="eyebrow">Step 02</span>
                  <h2 className="display-sm" style={{ marginBottom: '1.25rem' }}>
                    Delivery Details
                  </h2>
                  <div className="editorial-form">
                    <div className="form-group">
                      <label htmlFor="co-addr1">Street Address / House Name *</label>
                      <input
                        id="co-addr1"
                        type="text"
                        placeholder="House name, street, locality"
                        value={form.addressLine1}
                        onChange={handleChange('addressLine1')}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="co-addr2">Landmark / Apartment (Optional)</label>
                      <input
                        id="co-addr2"
                        type="text"
                        placeholder="Near landmark or post office"
                        value={form.addressLine2}
                        onChange={handleChange('addressLine2')}
                      />
                    </div>
                    <div className="form-row-3">
                      <div className="form-group">
                        <label htmlFor="co-city">City / Town *</label>
                        <input
                          id="co-city"
                          type="text"
                          placeholder="e.g. Kannur"
                          value={form.city}
                          onChange={handleChange('city')}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="co-state">State *</label>
                        <input
                          id="co-state"
                          type="text"
                          value={form.state}
                          onChange={handleChange('state')}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="co-pin">PIN Code *</label>
                        <input
                          id="co-pin"
                          type="text"
                          maxLength={6}
                          placeholder="670301"
                          value={form.pincode}
                          onChange={handleChange('pincode')}
                        />
                      </div>
                    </div>
                    <div className="form-group">
                      <label htmlFor="co-notes">Special Care or Dispatch Notes (Optional)</label>
                      <textarea
                        id="co-notes"
                        rows={3}
                        placeholder="Gift note, tailoring enquiry, or preferred delivery timing..."
                        value={form.notes}
                        onChange={handleChange('notes')}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT: Order Summary */}
              <aside className="checkout-summary-col">
                <div className="checkout-summary-card">
                  <h2 className="display-sm">Order Summary</h2>
                  <ul className="checkout-summary-list">
                    {cart.map((item) => {
                      const media = getMedia(item.imageKey);
                      return (
                        <li key={item.id} className="checkout-summary-item">
                          <img src={media.src} alt={item.name} />
                          <div className="cs-item-info">
                            <h4>{item.name}</h4>
                            <span className="mono-note">Qty: {item.quantity}</span>
                          </div>
                          <strong>{formatINR(item.price * item.quantity)}</strong>
                        </li>
                      );
                    })}
                  </ul>

                  <div className="checkout-totals">
                    <div className="totals-line">
                      <span>Handloom Subtotal</span>
                      <span>{formatINR(cartSubtotal)}</span>
                    </div>
                    <div className="totals-line">
                      <span>Cooperative Dispatch</span>
                      <span className="mono-note">Confirmed by Society</span>
                    </div>
                    <div className="totals-line totals-grand">
                      <span>Estimated Total</span>
                      <strong>{formatINR(cartSubtotal)}</strong>
                    </div>
                  </div>

                  {error && (
                    <p className="form-error-msg" role="alert" style={{ marginBottom: '1rem' }}>
                      {error}
                    </p>
                  )}

                  <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                    Place Order
                  </button>
                </div>
              </aside>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
