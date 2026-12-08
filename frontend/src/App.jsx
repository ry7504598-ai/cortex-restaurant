import { useEffect, useRef, useState } from 'react';
import SmartImage from './components/SmartImage.jsx';
import { assetUrl, menuCategories, menuPosters, siteConfig } from './data/siteConfig.js';

const galleryImages = [
  { src: assetUrl('images/dining-spread.webp'), alt: 'A table spread of restaurant dishes' },
  { src: assetUrl('images/restaurant-interior.webp'), alt: 'Warm wood dining room at CORTEX Restaurant' },
  { src: assetUrl('images/tandoori-platter.webp'), alt: 'Colourful grilled platter served at the restaurant' },
  { src: assetUrl('images/curry-bowl.webp'), alt: 'A freshly served curry in a black bowl' },
  { src: assetUrl('images/noodles.webp'), alt: 'A bowl of noodles on the table' },
  { src: assetUrl('images/restaurant-sign.webp'), alt: 'CORTEX Restaurant sign and entrance display' },
];

function ArrowIcon({ diagonal = false }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
      {diagonal ? (
        <path d="M5 15 15 5M6 5h9v9" stroke="currentColor" strokeWidth="1.5" />
      ) : (
        <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
      )}
    </svg>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ['About', '#about'],
    ['Menu', '#menu'],
    ['Fit Zone', '#fit-zone'],
    ['Gallery', '#gallery'],
    ['Contact', '#order'],
    ['Location', '#location'],
  ];

  return (
    <header className="site-header fixed inset-x-0 top-0 z-40">
      <div className="container-shell flex h-[76px] items-center justify-between">
        <a href="#home" className="flex items-center gap-3" aria-label="CORTEX Restaurant home">
          <SmartImage
            src={assetUrl('images/cortex-logo.webp')}
            alt=""
            className="h-11 w-11 rounded-full border border-gold/40 object-cover"
            width="44"
            height="44"
            loading="eager"
          />
          <span className="font-display text-[17px] tracking-[0.16em] text-cream">
            CORTEX <span className="text-gold">RESTAURANT</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="nav-link">
              {label}
            </a>
          ))}
          <a href="#order" className="button button-outline !min-h-10 !px-5 !text-xs">
            Order now <ArrowIcon diagonal />
          </a>
        </nav>
        <button
          type="button"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
          className="menu-toggle md:hidden"
        >
          <span />
          <span />
        </button>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav md:hidden" aria-label="Mobile navigation">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#order" className="mobile-order" onClick={() => setOpen(false)}>
            Order now <ArrowIcon diagonal />
          </a>
        </nav>
      )}
    </header>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading ${centered ? 'text-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function ActionButton({ href, onClick, children, variant = 'gold', className = '', ...props }) {
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      {...props}
      href={href}
      onClick={onClick}
      className={`button ${variant === 'outline' ? 'button-outline' : 'button-gold'} ${className}`}
    >
      {children}
    </Tag>
  );
}

function MenuSection({ onOpenPoster }) {
  const [active, setActive] = useState('vegetarian');
  const category = menuCategories[active];

  return (
    <section id="menu" className="section-space menu-section">
      <div className="container-shell">
        <div className="menu-heading-row">
          <SectionHeading
            eyebrow="A little something for everyone"
            title="Made to be shared."
            description="A selection of dishes and prices transcribed from the supplied menu. Please confirm details before publishing."
          />
          <button type="button" className="text-link hidden md:inline-flex" onClick={() => onOpenPoster(4)}>
            View menu poster <ArrowIcon diagonal />
          </button>
        </div>
        <div className="menu-layout">
          <div className="menu-tabs" role="tablist" aria-label="Menu categories">
            {Object.entries(menuCategories).map(([key, value]) => (
              <button
                type="button"
                key={key}
                id={`tab-${key}`}
                role="tab"
                aria-selected={active === key}
                aria-controls="menu-panel"
                onClick={() => setActive(key)}
                className={`menu-tab ${active === key ? 'is-active' : ''}`}
              >
                <span>{value.label}</span>
                <span aria-hidden="true" className="menu-tab-arrow">↗</span>
              </button>
            ))}
            <p className="menu-note">Menu items and prices shown for owner verification.</p>
          </div>
          <div
            id="menu-panel"
            role="tabpanel"
            aria-labelledby={`tab-${active}`}
            className="menu-panel"
          >
            <div className="menu-panel-top">
              <span className="eyebrow">From the menu</span>
              <span className="menu-count">{category.items.length} selections</span>
            </div>
            <div className="menu-list">
              {category.items.map((item) => (
                <article key={item.name} className="menu-item">
                  <div>
                    <h3>{item.name}</h3>
                    {item.note && <p>{item.note}</p>}
                  </div>
                  <span>{item.price}</span>
                </article>
              ))}
            </div>
            <div className="menu-panel-footer">
              <span>Prices in INR · Please confirm current availability</span>
              <button type="button" onClick={() => onOpenPoster(active === 'fitZone' ? 5 : 4)}>
                Browse menu <ArrowIcon />
              </button>
            </div>
          </div>
        </div>
        <div className="menu-poster-strip">
          {menuPosters.slice(0, 4).map((poster, index) => (
            <button type="button" key={poster.src} onClick={() => onOpenPoster(index)} aria-label={`View ${poster.label} menu page`}>
              <SmartImage src={poster.src} alt="" loading="lazy" />
              <span>{poster.label} <ArrowIcon diagonal /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function FitZoneSection({ onOpenPoster }) {
  const items = menuCategories.fitZone.items;
  return (
    <section id="fit-zone" className="fit-section section-space">
      <div className="container-shell fit-grid">
        <div className="fit-image-wrap">
          <SmartImage
            src={assetUrl('images/fit-zone-poster.webp')}
            alt="CORTEX Fit Zone menu poster with bowl and beverage selections"
            loading="lazy"
            className="fit-image"
          />
          <span className="image-caption">A fresh choice, your way</span>
        </div>
        <div className="fit-content">
          <SectionHeading
            eyebrow="CORTEX Fit Zone"
            title={<>Feel good.<br /><em>Eat well.</em></>}
            description="A dedicated Fit Zone selection, featured on the supplied restaurant poster."
          />
          <div className="fit-items">
            {items.map((item) => (
              <div className="fit-item" key={item.name}>
                <span>{item.name}</span>
                <strong>{item.price}</strong>
              </div>
            ))}
          </div>
          <p className="fine-print">Selection and prices are sample transcriptions for owner verification.</p>
          <ActionButton type="button" variant="outline" onClick={() => onOpenPoster(5)}>
            See the Fit Zone poster <ArrowIcon diagonal />
          </ActionButton>
        </div>
      </div>
    </section>
  );
}

function PosterModal({ index, onClose, onChange }) {
  const closeButtonRef = useRef(null);
  const modalRef = useRef(null);

  useEffect(() => {
    if (index === null) return undefined;
    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange((index + 1) % menuPosters.length);
      if (event.key === 'ArrowLeft') onChange((index - 1 + menuPosters.length) % menuPosters.length);
      if (event.key === 'Tab') {
        const focusable = modalRef.current?.querySelectorAll('button:not([disabled])');
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [index, onClose, onChange]);

  if (index === null) return null;
  const poster = menuPosters[index];

  return (
    <div
      className="poster-backdrop"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section ref={modalRef} className="poster-modal" role="dialog" aria-modal="true" aria-labelledby="poster-title">
        <div className="poster-modal-header">
          <h2 id="poster-title">{poster.label}</h2>
          <button ref={closeButtonRef} type="button" className="poster-close" onClick={onClose} aria-label="Close menu poster">×</button>
        </div>
        <div className="poster-image-wrap">
          <SmartImage src={poster.src} alt={`${poster.label} menu poster`} />
        </div>
        <div className="poster-modal-footer">
          <button type="button" onClick={() => onChange((index - 1 + menuPosters.length) % menuPosters.length)}>← Previous</button>
          <span>{index + 1} / {menuPosters.length}</span>
          <button type="button" onClick={() => onChange((index + 1) % menuPosters.length)}>Next →</button>
        </div>
      </section>
    </div>
  );
}

function OrderSection({ notify }) {
  const linkActions = [
    { key: 'zomato', label: 'Order on Zomato', className: 'zomato' },
    { key: 'swiggy', label: 'Order on Swiggy', className: 'swiggy' },
  ];
  const orderLink = (key) => {
    const link = siteConfig.orderLinks[key];
    if (!link) return undefined;
    try {
      const url = new URL(link);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : undefined;
    } catch {
      return undefined;
    }
  };
  const phoneLink = siteConfig.phone ? `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}` : undefined;
  const whatsappLink = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber.replace(/\D/g, '')}`
    : undefined;

  return (
    <section id="order" className="order-section section-space">
      <div className="container-shell order-container">
        <div className="order-copy">
          <p className="eyebrow">Online ordering · Home delivery · Contact</p>
          <h2 className="section-title">Your table,<br /><em>wherever you are.</em></h2>
          <p className="section-description">
            Delivery and ordering details will appear here as soon as the restaurant shares its verified links.
          </p>
          <span className="setup-label">Demo links · awaiting owner details</span>
        </div>
        <div className="order-actions">
          <a
            href={assetUrl('images/delivery-flyer.webp')}
            target="_blank"
            rel="noreferrer"
            className="delivery-flyer-card"
          >
            <SmartImage
              src={assetUrl('images/delivery-flyer.webp')}
              alt="CORTEX Restaurant delivery promotion flyer; offer details need owner verification"
              loading="lazy"
            />
            <span>View delivery flyer <ArrowIcon diagonal /></span>
          </a>
          {linkActions.map(({ key, label, className }) => {
            const href = orderLink(key);
            return href ? (
              <a key={key} href={href} target="_blank" rel="noreferrer" className={`order-card ${className}`}>
                <span>{label}</span><ArrowIcon diagonal />
              </a>
            ) : (
              <button
                type="button"
                key={key}
                className={`order-card ${className}`}
                onClick={() => notify(`${label.replace('Order on ', '')} link will be added after owner verification.`)}
              >
                <span>{label}</span><ArrowIcon diagonal />
              </button>
            );
          })}
          {whatsappLink ? (
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="order-card contact-card">
              <span>WhatsApp us</span><ArrowIcon diagonal />
            </a>
          ) : (
            <button type="button" className="order-card contact-card" onClick={() => notify('WhatsApp contact will be added after owner verification.')}>
              <span>WhatsApp us</span><ArrowIcon diagonal />
            </button>
          )}
          {phoneLink ? (
            <a href={phoneLink} className="order-card contact-card">
              <span>Call the restaurant</span><ArrowIcon diagonal />
            </a>
          ) : (
            <button type="button" className="order-card contact-card" onClick={() => notify('Restaurant phone number will be added after owner verification.')}>
              <span>Call the restaurant</span><ArrowIcon diagonal />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  const mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.mapsQuery)}&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.mapsQuery)}`;
  return (
    <section id="location" className="location-section section-space">
      <div className="container-shell">
        <div className="location-heading">
          <SectionHeading
            eyebrow="Come on in"
            title="Find your way to us."
            description="Visit CORTEX Restaurant in Mau. Please verify the exact address and map pin with the owner."
          />
          <a href={directionsUrl} target="_blank" rel="noreferrer" className="text-link">
            Get directions <ArrowIcon diagonal />
          </a>
        </div>
        <div className="location-card">
          <div className="location-details">
            <span className="location-icon" aria-hidden="true">⌖</span>
            <div>
              <span className="eyebrow">Find us in</span>
              <h3>{siteConfig.addressLabel}</h3>
              <p>{siteConfig.contentStatus}</p>
            </div>
          </div>
          <iframe
            title="Map showing CORTEX Restaurant in Mau, Uttar Pradesh"
            src={mapUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="map-frame"
          />
        </div>
      </div>
    </section>
  );
}

function Footer({ notify }) {
  return (
    <footer className="site-footer">
      <div className="container-shell footer-main">
        <a href="#home" className="footer-brand">
          <SmartImage src={assetUrl('images/cortex-logo.webp')} alt="" width="58" height="58" loading="lazy" />
          <span>CORTEX <small>RESTAURANT</small></span>
        </a>
        <p>Good Food. Great Moments. Together.</p>
        <div className="footer-links">
          <a href="#menu">Explore menu</a>
          <a href="#gallery">Gallery</a>
          <a href="#location">Location</a>
          <a href="#order">Contact</a>
          <button type="button" onClick={() => notify(siteConfig.contentStatus)}>Owner details</button>
        </div>
      </div>
      <div className="container-shell footer-bottom">
        <span>© {new Date().getFullYear()} CORTEX Restaurant · Mau, India</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  const [posterIndex, setPosterIndex] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(''), 3500);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  return (
    <div id="home" className="min-h-screen bg-ink text-cream">
      <Header />
      <main>
        <section className="hero-section">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container-shell hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="eyebrow-line" /> A little warmth in the heart of Mau</p>
              <h1>Good Food.<br />Great Moments.<br /><em>Together.</em></h1>
              <p className="hero-description">
                Gather around the table for comforting flavours, generous plates and moments worth sharing.
              </p>
              <div className="hero-actions">
                <ActionButton href="#menu">Explore menu <ArrowIcon /></ActionButton>
                <ActionButton href="#order" variant="outline">Order now <ArrowIcon diagonal /></ActionButton>
              </div>
              <div className="hero-location"><span aria-hidden="true">⌖</span> Mau, Uttar Pradesh, India</div>
              <p className="hero-demo-note">{siteConfig.contentStatus}</p>
            </div>
            <div className="hero-visual">
              <div className="hero-image-frame">
                <SmartImage
                  src={assetUrl('images/restaurant-sign.webp')}
                  alt="CORTEX Restaurant's warm, illuminated sign"
                  className="hero-image"
                  width="330"
                  height="520"
                  loading="eager"
                />
              </div>
              <div className="hero-logo-stamp">
                <SmartImage src={assetUrl('images/cortex-logo.webp')} alt="" width="54" height="54" loading="eager" />
                <div><span>Made for</span><strong>Good company</strong></div>
              </div>
              <span className="hero-vertical-label">CORTEX · MAU · INDIA</span>
            </div>
          </div>
          <a href="#about" className="scroll-cue"><span /> Scroll to discover</a>
        </section>

        <section id="about" className="about-section section-space">
          <div className="container-shell about-grid">
            <div className="about-image-wrap">
              <SmartImage
                src={assetUrl('images/restaurant-interior.webp')}
                alt="Warm wood-panelled dining room inside CORTEX Restaurant"
                className="about-image"
                loading="lazy"
              />
              <div className="about-image-label"><span>01</span> A place to gather</div>
            </div>
            <div className="about-copy">
              <SectionHeading
                eyebrow="The CORTEX feeling"
                title={<>A seat at the table<br /><em>is waiting for you.</em></>}
                description="From a relaxed meal with friends to a family get-together, CORTEX is a welcoming place to slow down, share a plate and make a moment of it."
              />
              <p className="fine-print">{siteConfig.contentStatus}</p>
              <a href="#gallery" className="text-link">Take a look around <ArrowIcon /></a>
            </div>
          </div>
        </section>

        <MenuSection onOpenPoster={setPosterIndex} />
        <FitZoneSection onOpenPoster={setPosterIndex} />

        <section id="gallery" className="gallery-section section-space">
          <div className="container-shell">
            <div className="gallery-heading">
              <SectionHeading
                eyebrow="From our table to yours"
                title="A feast for the eyes."
                description="A few glimpses of the food and space, photographed at CORTEX Restaurant."
              />
              <span className="gallery-count">01 — 06</span>
            </div>
            <div className="gallery-grid">
              {galleryImages.map((image, index) => (
                <figure key={image.src} className={`gallery-tile gallery-tile-${index + 1}`}>
                  <SmartImage src={image.src} alt={image.alt} loading="lazy" />
                  <figcaption><span>0{index + 1}</span> CORTEX moments</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <OrderSection notify={setToast} />
        <LocationSection />
      </main>
      <Footer notify={setToast} />
      <PosterModal index={posterIndex} onClose={() => setPosterIndex(null)} onChange={setPosterIndex} />
      <div className={`toast ${toast ? 'is-visible' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
