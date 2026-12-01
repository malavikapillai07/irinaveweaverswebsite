import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { useStore } from './context/useStore';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import { ScrollToTop } from './hooks/useReveal';

import Home from './pages/Home';
import About from './pages/About';
import Products from './pages/Products';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout';

function ToastDisplay() {
  const { toasts } = useStore();
  if (!toasts.length) return null;
  return (
    <div className="toast-stack" role="status" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className="toast-item">
          <span>{t.message}</span>
        </div>
      ))}
    </div>
  );
}

function NotFound() {
  return (
    <section
      className="section-pad surface-cream"
      style={{ paddingTop: 'calc(var(--nav-height) + 5rem)', textAlign: 'center' }}
    >
      <div className="container-narrow">
        <span className="eyebrow" style={{ justifyContent: 'center' }}>
          404 / Unwoven Path
        </span>
        <h1 className="display-lg">This page could not be found</h1>
        <p className="body-text" style={{ margin: '1rem auto 2rem', maxWidth: '480px' }}>
          Return to the Irinave Weavers homepage or explore our handloom archive.
        </p>
        <Link to="/" className="btn btn-primary">
          Return Home
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <ScrollToTop />
        <Navbar />
        <CartDrawer />
        <main id="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <ToastDisplay />
      </StoreProvider>
    </BrowserRouter>
  );
}
