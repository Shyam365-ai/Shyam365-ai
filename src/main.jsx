import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const products = [
  {
    id: 1,
    name: 'Relaxed Linen Shirt',
    category: 'Shirts',
    price: 89,
    color: 'Bone',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 2,
    name: 'Studio Tailored Trouser',
    category: 'Bottoms',
    price: 118,
    color: 'Charcoal',
    image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 3,
    name: 'Contour Rib Tank',
    category: 'Tops',
    price: 54,
    color: 'Sand',
    image: 'https://images.unsplash.com/photo-1566206091558-7f218b696731?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 4,
    name: 'Everyday Cotton Tee',
    category: 'Tops',
    price: 48,
    color: 'White',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
  },
];

function Icon({ name, size = 20 }) {
  const paths = {
    search: <><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></>,
    bag: <><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 9V6a3 3 0 0 1 6 0v3"/></>,
    menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    arrow: <><path d="M5 12h14M14 7l5 5-5 5"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const categories = ['All', 'Tops', 'Shirts', 'Bottoms'];
  const filtered = activeCategory === 'All'
    ? products
    : products.filter((product) => product.category === activeCategory);

  const addToCart = (product) => {
    setCartItems((items) => [...items, product]);
    setCartCount((count) => count + 1);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  const submitNewsletter = (event) => {
    event.preventDefault();
    if (email.trim()) setSubscribed(true);
  };

  return (
    <>
      <header className="header">
        <button className="icon-button menu-button" onClick={() => setMenuOpen(true)} aria-label="Open menu">
          <Icon name="menu" />
        </button>
        <nav className="desktop-nav" aria-label="Primary navigation">
          <a href="#shop">Shop</a>
          <a href="#new">New arrivals</a>
          <a href="#story">Our story</a>
        </nav>
        <a className="logo" href="#" aria-label="ATMOS home">ATMOS</a>
        <div className="header-actions">
          <button className="icon-button" onClick={() => setSearchOpen(true)} aria-label="Search">
            <Icon name="search" />
          </button>
          <button className="bag-button" onClick={() => setCartOpen(true)} aria-label={`Shopping bag with ${cartCount} items`}>
            <Icon name="bag" />
            <span>{cartCount}</span>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="new">
          <div className="hero-copy">
            <p className="eyebrow">The summer edit / 2026</p>
            <h1>Quiet forms.<br />Natural movement.</h1>
            <p className="hero-description">Considered pieces made for long days and warmer evenings.</p>
            <a className="text-link" href="#shop">Explore the collection <Icon name="arrow" /></a>
          </div>
          <div className="hero-image" role="img" aria-label="Model wearing neutral summer clothing"></div>
        </section>

        <section className="shop-section" id="shop">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Curated essentials</p>
              <h2>New arrivals</h2>
            </div>
            <div className="category-filter" aria-label="Filter products">
              {categories.map((category) => (
                <button
                  key={category}
                  className={activeCategory === category ? 'active' : ''}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="product-grid">
            {filtered.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap">
                  <img src={product.image} alt={product.name} />
                  <button className="quick-add" onClick={() => addToCart(product)}>
                    Quick add
                  </button>
                </div>
                <div className="product-info">
                  <div>
                    <h3>{product.name}</h3>
                    <p>{product.color}</p>
                  </div>
                  <span>${product.price}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story" id="story">
          <div className="story-image" role="img" aria-label="Clothing studio fabric details"></div>
          <div className="story-copy">
            <p className="eyebrow">Designed with intention</p>
            <h2>Less, but better.</h2>
            <p>We create enduring wardrobes with natural fibers, thoughtful proportions and an uncompromising focus on quality.</p>
            <a className="text-link dark" href="#shop">Discover our materials <Icon name="arrow" /></a>
          </div>
        </section>

        <section className="newsletter">
          <p className="eyebrow">Stay in the loop</p>
          <h2>Notes on form, fabric and new arrivals.</h2>
          {subscribed ? (
            <p className="success-message">Thank you. You’re on the list.</p>
          ) : (
            <form onSubmit={submitNewsletter}>
              <label className="sr-only" htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button type="submit" aria-label="Subscribe"><Icon name="arrow" /></button>
            </form>
          )}
        </section>
      </main>

      <footer>
        <a className="footer-logo" href="#">ATMOS</a>
        <div className="footer-links">
          <a href="#shop">Shop</a>
          <a href="#story">About</a>
          <a href="#">Instagram</a>
        </div>
        <p>© 2026 ATMOS</p>
      </footer>

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="drawer" onClick={(event) => event.stopPropagation()} aria-label="Shopping bag">
            <div className="drawer-header">
              <h2>Bag ({cartCount})</h2>
              <button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close bag"><Icon name="close" /></button>
            </div>
            {cartItems.length === 0 ? (
              <p className="empty-cart">Your bag is empty.</p>
            ) : (
              <>
                <div className="cart-items">
                  {cartItems.map((item, index) => (
                    <div className="cart-item" key={`${item.id}-${index}`}>
                      <img src={item.image} alt="" />
                      <div>
                        <h3>{item.name}</h3>
                        <p>{item.color}</p>
                        <span>${item.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-footer">
                  <div><span>Subtotal</span><strong>${subtotal}</strong></div>
                  <button className="checkout-button">Checkout</button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {searchOpen && (
        <div className="search-overlay">
          <button className="icon-button close-search" onClick={() => setSearchOpen(false)} aria-label="Close search"><Icon name="close" /></button>
          <div className="search-box">
            <p className="eyebrow">Search ATMOS</p>
            <input autoFocus type="search" placeholder="What are you looking for?" />
          </div>
        </div>
      )}

      {menuOpen && (
        <div className="mobile-menu">
          <button className="icon-button" onClick={() => setMenuOpen(false)} aria-label="Close menu"><Icon name="close" /></button>
          <nav>
            <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
            <a href="#new" onClick={() => setMenuOpen(false)}>New arrivals</a>
            <a href="#story" onClick={() => setMenuOpen(false)}>Our story</a>
          </nav>
        </div>
      )}
    </>
  );
}

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
