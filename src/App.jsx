import { useEffect, useRef, useState } from "react";
import "./App.css";

import heroPhoto from "./assets/glens-hero.webp";
import interiorSeating from "./assets/glens-interior-seating.webp";
import interiorCounter from "./assets/glens-interior-counter.webp";
import exteriorPhoto from "./assets/glens-exterior-day.webp";
import addressSign from "./assets/glens-address-sign.webp";
import cakeIllustration from "./assets/cake-art.svg";
import breakfastIllustration from "./assets/pancakes-art.svg";
import coffeeIllustration from "./assets/coffee-art.svg";
import pizzaIllustration from "./assets/pizza-art.svg";

const categories = ["Everything", "Bakery", "Breakfast", "Coffee", "Savoury"];

const featuredItems = [
  {
    id: "cake",
    category: "Bakery",
    number: "01",
    title: "A little something sweet",
    description: "Cake, coffee, and the kind of afternoon that deserves a second slice.",
    alt: "Illustrative menu image of a slice of cake",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1400&q=85",
    fallback: cakeIllustration,
  },
  {
    id: "breakfast",
    category: "Breakfast",
    number: "02",
    title: "Slow mornings, served",
    description: "Breakfast favourites for mornings without a rush.",
    alt: "Illustrative menu image of a stack of pancakes",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1400&q=85",
    fallback: breakfastIllustration,
  },
  {
    id: "coffee",
    category: "Coffee",
    number: "03",
    title: "Your usual, made special",
    description: "For first sips, long chats, and one more coffee.",
    alt: "Illustrative menu image of a cappuccino",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=1400&q=85",
    fallback: coffeeIllustration,
  },
  {
    id: "pizza",
    category: "Savoury",
    number: "04",
    title: "Made for sharing",
    description: "Savoury comfort food worth gathering around.",
    alt: "Illustrative menu image of freshly baked pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1400&q=85",
    fallback: pizzaIllustration,
  },
];

const spaces = [
  { image: interiorSeating, name: "Find your corner", caption: "A slow afternoon at Glen's", detail: "THE SEATING" },
  { image: interiorCounter, name: "From the counter", caption: "Something good is always close by", detail: "THE COUNTER" },
  { image: exteriorPhoto, name: "A familiar face", caption: "The Film Nagar façade", detail: "THE NEIGHBOURHOOD" },
];

const address = "8-1-299/A/98, Veterinary Colony Road, Shaikpet, Hyderabad, Telangana 500096";
const mapsLink = "https://www.google.com/maps/search/?api=1&query=Glens+Bakehouse+Film+Nagar+Hyderabad";

function ArrowIcon({ diagonal = false }) {
  return diagonal ? (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 19 19 5M7 5h12v12" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
  );
}

function FlowerMark({ className = "" }) {
  return (
    <svg className={className} aria-hidden="true" viewBox="0 0 120 120" fill="none">
      <path d="M60 8c9 19 18 29 0 52 24-18 34-9 52 0-18 9-28 18-52 0 18 24 9 34 0 52-9-18-18-28 0-52-24 18-34 9-52 0 18-9 28-18 52 0C42 36 51 26 60 8Z" fill="currentColor" />
      <circle cx="60" cy="60" r="9" fill="var(--flower-center, #f6ead7)" />
    </svg>
  );
}

function Photo({ src, fallback, alt, className = "", loading = "lazy" }) {
  const [current, setCurrent] = useState(src);
  useEffect(() => setCurrent(src), [src]);
  return (
    <img
      className={className}
      src={current}
      alt={alt}
      loading={loading}
      decoding="async"
      onError={() => {
        if (fallback && current !== fallback) setCurrent(fallback);
      }}
    />
  );
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filter, setFilter] = useState("Everything");
  const [activeSpace, setActiveSpace] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef(null);

  const visibleItems = filter === "Everything"
    ? featuredItems
    : featuredItems.filter((item) => item.category === filter);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${Math.min(1, window.scrollY / maxScroll)})`;
        }
        setScrolled(window.scrollY > 26);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nodes = document.querySelectorAll("[data-reveal]");
    if (media.matches || !("IntersectionObserver" in window)) {
      nodes.forEach((element) => element.classList.add("revealed"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.09 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [filter]);

  useEffect(() => {
    if (!mobileOpen) return;
    const escape = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", escape);
    return () => window.removeEventListener("keydown", escape);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);
  const changeSpace = (step) => setActiveSpace((current) => (current + step + spaces.length) % spaces.length);

  return (
    <div className="glens-page" id="top">
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="concept-note"><span className="note-dot" /> Independent portfolio concept by Avenor Studio — not an official Glen&apos;s website</div>
      <div className="scroll-progress" ref={progressRef} aria-hidden="true" />

      <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
        <a className="logo" href="#top" onClick={closeMenu} aria-label="Glen's Bakehouse concept, back to top">
          <span className="logo-main">glen&apos;s<span className="logo-period">.</span></span>
          <span className="logo-sub">B A K E H O U S E</span>
        </a>
        <nav className="header-links" aria-label="Primary navigation">
          <a href="#menu">The menu</a>
          <a href="#about">Our little world</a>
          <a href="#gallery">Take a peek</a>
        </nav>
        <a className="header-visit" href="#visit">Find us <ArrowIcon diagonal /></a>
        <button
          className={`menu-toggle ${mobileOpen ? "is-open" : ""}`}
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-controls="mobile-nav"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav className={`mobile-panel ${mobileOpen ? "is-open" : ""}`} id="mobile-nav" aria-label="Mobile navigation" inert={!mobileOpen}>
          <a href="#menu" onClick={closeMenu}>The menu <span>01</span></a>
          <a href="#about" onClick={closeMenu}>Our little world <span>02</span></a>
          <a href="#gallery" onClick={closeMenu}>Take a peek <span>03</span></a>
          <a href="#visit" onClick={closeMenu}>Come say hello <span>04</span></a>
          <p>Good days are made of little moments.</p>
        </nav>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow hero-eyebrow"><FlowerMark /> <span>FILM NAGAR, HYDERABAD · BAKEHOUSE & CAFÉ</span></div>
            <h1 id="hero-title"><span>Good days</span><span>start with</span><em>something</em><em className="hero-final">baked<span className="hero-dot">.</span></em></h1>
            <p className="hero-description">For the first coffee, the second slice, and all the little moments in between.</p>
            <div className="hero-buttons">
              <a className="button button-dark" href="#menu">Explore the good stuff <span className="arrow-circle"><ArrowIcon /></span></a>
              <a className="hero-quiet-link" href="#about">Get to know us <span>↘</span></a>
            </div>
            <div className="hero-bottom"><span>BAKED WITH JOY</span><span className="hero-mini-line"/><span>MADE FOR THE MOMENT</span></div>
          </div>
          <div className="hero-image-side">
            <img className="hero-photo" src={heroPhoto} alt="Exterior of Glen's Bakehouse at Film Nagar" fetchPriority="high" />
            <div className="hero-image-shade" />
            <div className="hero-image-tag"><span>01 / 04</span><span>A GOOD PLACE TO BEGIN</span></div>
            <div className="circle-seal" aria-hidden="true">
              <svg viewBox="0 0 150 150" className="seal-type">
                <defs><path id="seal-type-curve" d="M 75,75 m -55,0 a 55,55 0 1,1 110,0 a 55,55 0 1,1 -110,0" /></defs>
                <text><textPath href="#seal-type-curve">GOOD FOOD · GOOD COMPANY · GOOD DAYS · </textPath></text>
              </svg>
              <FlowerMark className="seal-flower" />
            </div>
          </div>
        </section>

        <section className="marquee" aria-label="Bakehouse favourites">
          <div className="marquee-track" aria-hidden="true">
            {Array.from({ length: 4 }, (_, index) => (
              <div className="marquee-set" key={index}><span>COFFEE & CONVERSATIONS</span><FlowerMark/><span>CAKES & LITTLE CELEBRATIONS</span><FlowerMark/><span>MADE TO SHARE</span><FlowerMark/></div>
            ))}
          </div>
        </section>

        <section className="intro section-pad" id="about" aria-labelledby="intro-title">
          <div className="intro-top" data-reveal>
            <p className="eyebrow">01 — THE LITTLE JOYS</p>
            <p className="intro-aside">GOOD FOOD. WARM SPACES. NO REASON TO RUSH.</p>
          </div>
          <div className="intro-layout">
            <h2 id="intro-title" data-reveal>A bakehouse<br/>with a little <em>heart.</em></h2>
            <div className="intro-story" data-reveal>
              <FlowerMark />
              <p>Some places are made for more than a quick bite. Think warm corners, easy conversations, your favourite coffee, and something sweet on the side.</p>
              <a href="#gallery" className="under-link">Step inside <ArrowIcon diagonal /></a>
            </div>
          </div>
          <div className="intro-asterisk" aria-hidden="true">✳</div>
        </section>

        <section className="menu-section section-pad" id="menu" aria-labelledby="menu-title">
          <div className="menu-heading" data-reveal>
            <div>
              <p className="eyebrow eyebrow-red">02 — SOMETHING GOOD</p>
              <h2 id="menu-title">Pick your <em>happy.</em></h2>
            </div>
            <p>From an afternoon sweet treat to that always-a-good-idea coffee. What are you in the mood for?</p>
          </div>
          <div className="filter-bar" role="group" aria-label="Filter featured menu inspiration">
            <div className="filters">
              {categories.map((category) => (
                <button key={category} type="button" className={`filter-button ${filter === category ? "active" : ""}`} aria-pressed={filter === category} onClick={() => setFilter(category)}>
                  {category}<span className="filter-check" aria-hidden="true">↗</span>
                </button>
              ))}
            </div>
            <span className="filter-result">{String(visibleItems.length).padStart(2, "0")} GOOD THINGS</span>
          </div>
          <div className={`menu-grid ${visibleItems.length === 1 ? "menu-grid-single" : ""}`} aria-live="polite">
            {visibleItems.map((item) => (
              <article className="menu-card" key={item.id} data-reveal>
                <div className="menu-photo-wrap">
                  <Photo src={item.image} fallback={item.fallback} alt={item.alt} />
                  <span className="menu-number">{item.number}</span>
                  <span className="menu-photo-arrow" aria-hidden="true"><ArrowIcon diagonal /></span>
                </div>
                <div className="menu-card-info">
                  <p>{item.category.toUpperCase()}</p>
                  <h3>{item.title}</h3>
                  <span>{item.description}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="menu-footnote"><FlowerMark /><p>Editorial menu inspiration for this unofficial concept. Photos are illustrative; individual items and availability have not been verified with the bakery.</p></div>
        </section>

        <section className="statement" aria-labelledby="statement-title">
          <div className="statement-image"><img src={interiorCounter} alt="Warm-toned bakery counter and café seating" loading="lazy" /></div>
          <div className="statement-content" data-reveal>
            <p className="eyebrow">03 — STAY A LITTLE LONGER</p>
            <h2 id="statement-title">The best<br/>moments<br/><em>aren&apos;t rushed.</em></h2>
            <p>Sometimes all you need is a quiet table, good company, and one more bite.</p>
            <FlowerMark className="statement-flower" />
          </div>
        </section>

        <section className="gallery-section section-pad" id="gallery" aria-labelledby="gallery-title">
          <div className="gallery-heading" data-reveal>
            <div><p className="eyebrow eyebrow-red">04 — FIND YOUR CORNER</p><h2 id="gallery-title">A place to <em>stay.</em></h2></div>
            <p>Take a little look around the Film Nagar bakehouse.</p>
          </div>
          <div className="gallery-layout">
            <div className="gallery-stage" key={activeSpace}>
              <img src={spaces[activeSpace].image} alt={spaces[activeSpace].caption} loading="lazy" />
              <div className="gallery-gradient" />
              <div className="gallery-stage-tag">{spaces[activeSpace].detail} <span>•</span> FILM NAGAR</div>
              <div className="gallery-stage-title"><small>{String(activeSpace + 1).padStart(2, "0")} / 0{spaces.length}</small><strong>{spaces[activeSpace].name}</strong></div>
            </div>
            <div className="gallery-aside">
              <div className="gallery-aside-top"><FlowerMark/><span>EVERY CORNER HAS A STORY</span></div>
              <div className="gallery-control-area">
                <p>{spaces[activeSpace].caption}</p>
                <div className="gallery-controls">
                  <button type="button" onClick={() => changeSpace(-1)} aria-label="Previous photo">←</button>
                  <button type="button" onClick={() => changeSpace(1)} aria-label="Next photo">→</button>
                </div>
              </div>
              <div className="gallery-dots" role="group" aria-label="Select a gallery photo">
                {spaces.map((space, index) => (
                  <button type="button" key={space.name} className={index === activeSpace ? "selected" : ""} onClick={() => setActiveSpace(index)} aria-label={`Show photo ${index + 1}: ${space.name}`} aria-pressed={index === activeSpace} />
                ))}
              </div>
              <p className="gallery-smallprint">Independent visual study using supplied location imagery.</p>
            </div>
          </div>
        </section>

        <section className="visit-section" id="visit" aria-labelledby="visit-title">
          <div className="visit-left" data-reveal>
            <p className="eyebrow">05 — MAKE IT A DATE</p>
            <h2 id="visit-title">See you<br/>for <em>coffee?</em></h2>
            <p>Good company, good food, and a little time to yourself. Find the Film Nagar location.</p>
            <div className="visit-actions">
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="button button-cream">Get directions <span className="arrow-circle"><ArrowIcon diagonal /></span></a>
              <a href="tel:08555804527" className="visit-call">Call the bakehouse <ArrowIcon diagonal /></a>
            </div>
            <div className="visit-address"><span>FIND US IN HYDERABAD</span><address>{address}</address><small>Address and contact details are provided for this design study. Please verify before visiting.</small></div>
          </div>
          <div className="visit-right"><img src={addressSign} alt="Glen's Bakehouse Film Nagar outdoor address sign" loading="lazy"/><span className="visit-image-caption">COME ON IN <FlowerMark /></span></div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-top"><a className="footer-brand" href="#top"><span className="footer-brand-word">glen&apos;s<span>.</span></span><small>BAKEHOUSE</small></a><a href="#top" className="back-top">Back to top ↑</a></div>
        <div className="footer-middle"><p>Made for the moments<br/><em>worth sharing.</em></p><FlowerMark/></div>
        <div className="footer-bottom"><span>UNOFFICIAL DESIGN CONCEPT · © {new Date().getFullYear()} AVENOR STUDIO</span><span>Not affiliated with, endorsed by, or commissioned by Glen&apos;s Bakehouse. Photographs and brand references belong to their owners.</span></div>
      </footer>
    </div>
  );
}

export default App;
