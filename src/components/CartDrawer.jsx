import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useStore } from '../context/useStore';
import { getMedia } from '../data/media';
import { formatINR } from '../utils/format';
import './CartDrawer.css';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen, setIsCartOpen]);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  return (
    <div
      className={`cart-backdrop ${isCartOpen ? 'is-open' : ''}`}
      onClick={() => setIsCartOpen(false)}
      aria-hidden={!isCartOpen}
    >
      <aside
        className={`cart-drawer ${isCartOpen ? 'is-open' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart"
      >
        <div className="cart-drawer-header">
          <div>
            <span className="mono-note">Irinave Handloom Collective</span>
            <h2 className="cart-drawer-title">
              Your Cart <span>({cartCount})</span>
            </h2>
          </div>
          <button
            type="button"
            className="cart-close-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping cart"
          >
            <X size={22} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty-state">
            <div className="cart-empty-icon">
              <ShoppingBag size={30} strokeWidth={1.4} />
            </div>
            <h3 className="display-sm">Your cart is currently empty</h3>
            <p className="body-text">
              Explore small-batch unbleached cotton sarees, mundus, stoles, and
              handwoven textiles crafted by our collective.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setIsCartOpen(false);
                navigate('/products');
              }}
            >
              Explore Handloom Collection
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-item-list">
              {cart.map((item) => {
                const media = getMedia(item.imageKey);
                return (
                  <li key={item.id} className="cart-item">
                    <div className="cart-item-thumb">
                      <img src={media.src} alt={item.name} loading="lazy" />
                    </div>
                    <div className="cart-item-details">
                      <div className="cart-item-top">
                        <div>
                          <span className="cart-item-cat">{item.category}</span>
                          <h4 className="cart-item-name">{item.name}</h4>
                        </div>
                        <button
                          type="button"
                          className="cart-remove-btn"
                          onClick={() => removeFromCart(item.id)}
                          aria-label={`Remove ${item.name} from cart`}
                          title="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="cart-item-bottom">
                        <div className="qty-stepper" aria-label="Quantity selector">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <span className="cart-item-price">
                          {formatINR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="cart-drawer-footer">
              <div className="cart-subtotal-row">
                <span>Subtotal</span>
                <strong>{formatINR(cartSubtotal)}</strong>
              </div>
              <p className="cart-note">
                Every textile supports cooperative weaver livelihoods. Shipping &amp;
                society dispatch details are confirmed at checkout.
              </p>

              <div className="cart-footer-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/checkout');
                  }}
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setIsCartOpen(false);
                    navigate('/products');
                  }}
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
