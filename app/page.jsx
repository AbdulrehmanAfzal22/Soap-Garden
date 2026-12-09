import StorefrontRuntime from './StorefrontRuntime';
import { instagramProfile } from './instagram';

function Header() {
  return (
    <header className="header" id="top">
      <div className="shell header-inner">
        <a className="brand" href="/" aria-label="Soap Garden home">
          <span className="brand-mark"><img src="/assets/soap-garden-logo.webp" alt="" width="1080" height="1080" /></span>
          <span>Soap <em>Garden</em></span>
        </a>
        <nav className="nav" id="navigation" aria-label="Main navigation">
          <a href="#shop">Shop</a>
          <a href="#best-sellers">Featured pieces</a>
          <a href="#new-arrivals">New arrivals</a>
          <a href="#gallery">Instagram</a>
        </nav>
        <div className="header-tools">
          <button className="icon-button theme-toggle" type="button" aria-label="Switch to dark mode" hidden>
            <span className="moon" aria-hidden="true"></span>
            <span className="sun" aria-hidden="true">☼</span>
            <span className="theme-label" aria-hidden="true">Dark</span>
          </button>
          <button className="icon-button menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="navigation">
            <span aria-hidden="true"></span>
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="shell hero-layout">
        <div className="hero-copy">
          <div className="hero-seal" data-hero-intro>
            <img src="/assets/soap-garden-logo.webp" alt="Soap Garden" width="1080" height="1080" />
          </div>
          <h1 id="hero-title" data-hero-intro>Made by hand,<br /><em>for every day.</em></h1>
          <p data-hero-intro>Explore Soap Garden’s handcrafted skincare, from rose face gel and body oils to lip balms and little gifts.</p>
          <div className="actions hero-actions" data-hero-intro>
            <a className="button button-primary" href="#shop">Explore the shop</a>
            <a className="button button-outline" href="#gallery">View Instagram reels</a>
          </div>
        </div>

        <div className="hero-display" aria-label="A selection from Soap Garden">
          <div className="hero-print hero-print--main" data-hero-print>
            <button type="button" className="hero-print-button" data-hero-product="radiance-repair-serum" aria-label="View Radiance Repair Serum details">
              <img src="/assets/products/radiance-repair-serum.webp" alt="" width="972" height="1300" fetchPriority="high" />
              <span className="hero-print-caption">Radiance Repair Serum</span>
            </button>
          </div>

          <div className="hero-print hero-print--mint" data-hero-print>
            <button type="button" className="hero-print-button" data-hero-product="rose-face-gel" aria-label="View Rose Face Gel details">
              <img src="/assets/products/rose-face-gel-small.webp" alt="" width="640" height="535" />
              <span className="hero-print-caption">Rose Face Gel</span>
            </button>
          </div>

          <div className="hero-print hero-print--doll" data-hero-print>
            <button type="button" className="hero-print-button" data-hero-product="strawberry-lip-balm" aria-label="View Strawberry Shea Butter Lip Balm details">
              <img src="/assets/products/strawberry-lip-balm-small.webp" alt="" width="640" height="636" />
              <span className="hero-print-caption">Strawberry Lip Balm</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedPieces() {
  return (
    <section className="featured" id="best-sellers" aria-labelledby="best-title">
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Our favourites</p>
            <h2 id="best-title">Featured <em>pieces</em></h2>
            <p>A few favourites from the Soap Garden collection.</p>
          </div>
          <a className="button button-outline" href="#shop">View all pieces</a>
        </div>
        <div className="product-grid featured-grid" id="featured-grid"></div>
        <div className="grid-pager" id="featured-pager" aria-label="Featured pieces pages"></div>
      </div>
    </section>
  );
}

function ShoppingCategories() {
  return (
    <section className="category-section" aria-labelledby="category-title">
      <div className="shell">
        <div className="section-heading">
          <div className="heading-copy"><p className="eyebrow">The collections</p><h2 id="category-title">Shop by <em>category</em></h2><p className="heading-note">Explore face care, body and hair care, and little gifts.</p></div>
          <a className="button button-outline" href="#shop" data-show-all>Shop all</a>
        </div>
        <div className="category-grid" id="category-tiles"></div>
      </div>
    </section>
  );
}

function Shop() {
  return (
    <section className="shop" id="shop" aria-labelledby="shop-title">
      <div className="shell">
        <div className="section-heading discovery-heading">
          <div className="heading-copy"><p className="eyebrow">The full gallery</p><h2 id="shop-title">Find your next <em>favourite.</em></h2><p className="heading-note">Browse the skincare collection or filter by category to find what you’re looking for.</p></div>
          <button className="button button-outline" id="catalogue-motion" type="button" aria-controls="product-grid" hidden>Pause animation</button>
        </div>
        <div className="filters discovery-filters" id="category-filters" role="group" aria-label="Filter products"></div>
        <p className="sr-only" id="product-count" role="status"></p>
        <noscript><p>Turn on JavaScript to browse the collection.</p></noscript>
      </div>
      <div className="product-grid moving-catalogue" id="product-grid" aria-labelledby="shop-title"></div>
      <div className="shell grid-pager" id="product-pager" aria-label="Shop pages"></div>
    </section>
  );
}

function NewArrivals() {
  return (
    <section className="arrivals" id="new-arrivals" aria-labelledby="arrivals-title">
      <div className="shell">
        <div className="section-heading arrivals-heading">
          <div className="heading-copy"><p className="eyebrow">New in the garden</p><h2 id="arrivals-title">New <em>Arrivals</em></h2><p className="heading-note">Explore the latest additions to the collection.</p></div>
          <a className="arrivals-all" href="#shop" data-show-all>See all products</a>
        </div>
        <div className="arrivals-toolbar">
          <p>Scroll to discover more</p>
          <div className="social-controls">
            <button className="icon-button" type="button" aria-label="Previous new arrivals" aria-controls="arrivals-rail" disabled>‹</button>
            <button className="icon-button" type="button" aria-label="Next new arrivals" aria-controls="arrivals-rail">›</button>
          </div>
        </div>
        <div className="arrivals-rail" id="arrivals-rail" role="region" aria-label="New Arrivals carousel" tabIndex="0"></div>
      </div>
    </section>
  );
}

function Instagram() {
  return (
    <section className="instagram" id="gallery" aria-labelledby="gallery-title">
      <span className="section-wave instagram-wave" aria-hidden="true"></span>
      <div className="shell">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Follow along</p>
            <h2 id="gallery-title">From <em>Instagram</em></h2>
          </div>
          <div className="social-controls">
            <button className="icon-button" type="button" aria-label="Previous Instagram post" aria-controls="social-rail" disabled>‹</button>
            <button className="icon-button" type="button" aria-label="Next Instagram post" aria-controls="social-rail">›</button>
          </div>
        </div>
        <div className="social-rail" id="social-rail" role="region" tabIndex="0" aria-label="Instagram posts"></div>
      </div>
    </section>
  );
}

function StudioNotes() {
  return (
    <section className="newsletter" id="newsletter" aria-labelledby="newsletter-title">
      <span className="section-wave" aria-hidden="true"></span>
      <div className="shell newsletter-inner">
        <div>
          <p className="eyebrow">Studio notes</p>
          <h2 id="newsletter-title">A little more <em>Soap Garden</em></h2>
          <p>Follow the garden on Instagram for a closer look at the products and updates from the studio.</p>
        </div>
        <div className="newsletter-card">
          <h3>Find us on Instagram</h3>
          <p>Follow @soapgarden.pk for product updates, or send a message with your questions.</p>
          <div className="actions">
            <a className="button button-primary" href={instagramProfile} target="_blank" rel="noopener noreferrer">Open on Instagram</a>
            <a className="button button-outline newsletter-instagram" href="#gallery">View Instagram reels</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <span className="section-wave" aria-hidden="true"></span>
      <div className="shell footer-main">
        <div className="footer-identity">
          <a className="footer-brand" href="/">
            <img src="/assets/soap-garden-logo.webp" alt="" width="1080" height="1080" loading="lazy" />
            <span>Soap <em>Garden</em></span>
          </a>
        </div>
        <nav aria-label="Footer shop navigation">
          <h2>Explore</h2>
          <a href="#shop">Shop all</a>
          <a href="#best-sellers">Featured pieces</a>
        </nav>
        <nav aria-label="Footer studio navigation">
          <h2>The studio</h2>
          <a href="#newsletter">Studio notes</a>
          <a href="#gallery">Instagram</a>
        </nav>
      </div>
      <div className="shell footer-bottom" id="download">
        <small>Soap Garden · Natural Handcrafted Skincare</small>
        {process.env.SOAP_SOURCE_DOWNLOAD === '1' && (
          <a className="footer-download" href="/downloads/soap-garden-next.zip" download>
            Download Next.js project
          </a>
        )}
      </div>
    </footer>
  );
}

function ProductDialog() {
  return (
    <dialog className="item-dialog" aria-labelledby="viewer-title">
      <header className="dialog-header">
        <h2 id="viewer-title">Preview</h2>
        <form method="dialog"><button className="icon-button" type="submit" aria-label="Close preview">×</button></form>
      </header>
      <div className="dialog-body"></div>
    </dialog>
  );
}

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />

      <main id="main">
        <Hero />

        <FeaturedPieces />

        <ShoppingCategories />

        <Shop />

        <NewArrivals />

        <Instagram />

      </main>

      <StudioNotes />

      <Footer />

      <a className="floating-mascot" href="#top" aria-label="Back to top" hidden>
        <span className="brand-mark"><img src="/assets/soap-garden-logo.webp" alt="" width="1080" height="1080" /></span>
      </a>

      <ProductDialog />
      <StorefrontRuntime />
    </>
  );
}
