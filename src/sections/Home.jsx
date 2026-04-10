import { useEffect, useRef, useState } from "react";
import "../style/home.css";
import heroImg from "../assets/hero3.jpg";
import heroImg1 from "../assets/hero1.png";
import jew1 from "../assets/jew1.jpeg";
import jew2 from "../assets/jew2.jpeg";
import jew3 from "../assets/jew3.jpeg";
import jew4 from "../assets/jew4.jpeg";
import jew5 from "../assets/jew5.jpeg";
import jew6 from "../assets/jew6.jpeg";

const whatsappNumber = "919970622941";

const products = [
  {
    id: 1,
    name: "Gold Bracelet",
    price: "₹499",
    originalPrice: "price",
    badge: "Bestseller",
    img: jew1,
  },
  {
    id: 2,
    name: "Elegant Necklace",
    price: "₹799",
     originalPrice: "price",
    badge: "New",
    img: jew2,
  },
  {
    id: 3,
    name: "Hoop Earrings",
    price: "₹399",
     originalPrice: "price",
    img: jew3,
  },
   {
    id: 4,
    name: "Gold Bracelet",
    price: "₹499",
   originalPrice: "price",
    badge: "Bestseller",
    img: jew4,
  },
  {
    id: 5,
    name: "Elegant Necklace",
    price: "₹799",
     originalPrice: "price",
    badge: "New",
    img: jew5,
  },
  {
    id: 6,
    name: "Hoop Earrings",
     originalPrice: "price",
    price: "₹399",
    img: jew6,
  },
];

const categories = ["Necklaces", "Bracelets", "Earrings", "Rings"];

export default function Home() {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef(null);
const [currentTesti, setCurrentTesti] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCurrentTesti((prev) => (prev + 1) % testimonials.length);
  }, 9000);

  return () => clearInterval(interval);
},  []);

const [paused, setPaused] = useState(false);

useEffect(() => {
  if (paused) return;

  const interval = setInterval(() => {
    setCurrentTesti((prev) => (prev + 1) % testimonials.length);
  }, 9000);

  return () => clearInterval(interval);
}, [paused]);

useEffect(() => {
  const t = setTimeout(() => setVisible(true), 80);
  return () => clearTimeout(t);
}, []);
  const [wishlist, setWishlist] = useState([]);
 
  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((w) => w !== id) : [...prev, id]
    );
  }
  
 
const WhatsAppIcon = () => (
  <svg
    className="wa-icon-svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
)

const ITEMS = [
  { text: "Anti-Tarnish Jewelry", accent: false },
  { text: "Affordable Prices",    accent: true  },
  { text: "Skin Friendly",        accent: false },
  { text: "Lightweight",          accent: true  },
  { text: "Durable",              accent: false },
  { text: "Nickel-Free",          accent: true  },
  { text: "Daily Wear Ready",     accent: false },
  { text: "Crafted with Care",    accent: true  },
];

const testimonials = [
  {
    name: "Priya M.",
    city: "Mumbai",
    text: "The bracelet arrived beautifully packed. Felt so elegant for the price.",
    color: "light",
  },
  {
    name: "Rahul S.",
    city: "Bangalore",
    text: "Ordered for my anniversary — my wife was in tears. Perfect in every way.",
    color: "gold",
  },
  {
    name: "Meera T.",
    city: "Chennai",
    text: "So many compliments at the wedding. The earrings are absolutely delicate.",
    color: "light",
  },
  {
    name: "Sneha R.",
    city: "Pune",
    text: "My sister hasn't taken the necklace off since I gifted it. Stunning quality.",
    color: "dark",
  },
  {
    name: "Aisha K.",
    city: "Delhi",
    text: "Affordable luxury. Never thought I'd find something this elegant at this price.",
    color: "light",
  },
  {
    name: "Kavya P.",
    city: "Hyderabad",
    text: "Fast shipping, gorgeous packaging. Looked exactly like the photo. Loved it!",
    color: "dark",
  },
];

const stats = [
    { label: "Happy Customers", value: "500+" },
    { label: "Secure Deliveries", value: "1,200+" },
    { label: "Handcrafted Designs", value: "50+" },
    { label: "Lifetime Warranty", value: "100%" },
    { label: "Devlivery", value: "5-7 Days" }
  ];

  return (
    <div className="home">

      {/* HERO */}
      <section id="home" className={`hero-section ${visible ? "hero--visible" : ""}`} ref={heroRef}>
        <div className="hero-left">
          <div className="hero-left__inner">

            <p className="hero-eyebrow">
              <span className="eyebrow-dot" />
              Est. Mumbai · Anti-Tarnish Jewelleries
            </p>

           <h1 className="hero-headline">
  <span className="hero-headline__line--1"><em>Timeless</em></span>
  <span className="hero-headline__line--2">Shine.</span>
  <span className="hero-headline__line--3">Effortless</span>
  <span className="hero-headline__line--4">Style.</span>
</h1>

            <p className="hero-sub">
              Shine more, spend less.<br />
              Jewellery crafted for every occasion.
            </p>

            <div className="hero-ctas">
              <a href="/products" className="btn-primary">Shop Collection</a>
              <a href="#about" className="btn-ghost">Our Story</a>
            </div>

          </div>
        </div>

        <div className="hero-rule" />

        <div className="hero-right">

  <div className="hero-image-wrap">
   <img src={heroImg} alt="Jewelry model" className="hero-image" />
  </div>


</div>
      </section>

  {/* TRUST */}
<section className="trust-strip">
      <div className="trust-inner">

        <div className="trust-item">
          <span className="trust-value">1,000+</span>
          <span className="trust-label">Happy Customers</span>
        </div>

        <div className="trust-divider" />

        <div className="trust-item">
          <span className="trust-value">2,500+</span>
          <span className="trust-label">Orders Delivered</span>
        </div>

        <div className="trust-divider" />

        <div className="trust-item">
          <span className="trust-value">4.8★</span>
          <span className="trust-label">Customer Rating</span>
        </div>

        <div className="trust-divider" />

        <div className="trust-item">
          <span className="trust-value">24h</span>
          <span className="trust-label">Dispatch Time</span>
        </div>

      </div>
    </section>

      {/* PRODUCTS */}
      <section id="featured-collection" className="collection-section">
      {/* Header with Luxury Spacing */}
      <header className="collection-header">
        <span className="sub-title">The Curated Series</span>
        <h2 className="main-title">Featured <span>Collection</span></h2>
        <div className="accent-line" />
      </header>

      {/* Grid Architecture */}
      <div className="collection-grid">
        {products.map((item, index) => (
          <article 
            className="product-card" 
            key={item.id}
            style={{ '--stagger': index + 1 }}
          >
            <div className="image-container">
              {item.badge && (
                <div className={`badge ${item.badge.toLowerCase()}`}>
                  {item.badge}
                </div>
              )}
              <img src={item.img} alt={item.name} loading="lazy" />
              <div className="hover-reveal">
                <button className="view-btn">Quick View</button>
              </div>
            </div>

            <div className="content-box">
              <div className="meta">
                <p className="category">{item.category || 'Jewelry'}</p>
                <h3 className="name">{item.name}</h3>
              </div>

              <div className="action-row">
                <div className="price-group">
                 
                  {item.originalPrice && <span className="was">{item.originalPrice}</span>}
                 <span className="now">{item.price}</span>
                </div>

                <a
                  className="inquiry-btn"
                  href={`https://wa.me/${whatsappNumber}?text=Inquiry: ${item.name}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg className="wa-icon" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Buy now
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      <footer className="collection-footer">
        <a href="/products" className="view-all-btn">
          Explore All Products <span>→</span>
        </a>
      </footer>
    </section> 
    
      {/* TESTIMONIALS */}
    <section className="testimonials">
  <div className="container">
    <h2 className="testi-heading">
      What our customers have <span>to say</span>
    </h2>

    <div 
      className="testi-content"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <blockquote className="testi-text">
        “{testimonials[currentTesti].text}”
      </blockquote>

      <div className="testi-user">
        <div className="avatar" />
        <span className="user-info">
          {testimonials[currentTesti].name} · {testimonials[currentTesti].city}
        </span>
        <div className="testi-dots">
  {testimonials.map((_, i) => (
    <span
      key={i}
      className={`dot ${i === currentTesti ? "active" : ""}`}
    />
  ))}
</div>
      </div>

    </div>
  </div>

    </section>

   {/* FEATURES */}
        <section className="why-section" aria-label="Why choose us">
    <div className="why-track">
      {[0, 1].map((copy) => (
        <div
          className="why-track__inner"
          key={copy}
          aria-hidden={copy === 1 ? "true" : undefined}
        >
          {ITEMS.map((item, i) => (
            <div className="why-item" key={i}>
              <span className={`why-word${item.accent ? " why-word--accent" : ""}`}>
                {item.text}
              </span>
              <span className="why-sep" aria-hidden="true">·</span>
            </div>
          ))}
        </div>
      ))}
    </div>
       </section>
       
      {/* ABOUT */}
       <section id="about" className="about-section">
  <div className="about-inner">

    <p className="about-eyebrow">Our story</p>

    <h2 className="about-heading">
      Minimal. Elegant.<br />
      <span className="about-heading--accent">Made for you.</span>
    </h2>

    <div className="about-rule" />

    <p className="about-body">
      Sassy &amp; Classyyy brings you minimal, elegant jewelry designed for
      everyday wear. We focus on quality, affordability, and style —
      crafted for modern women who wear their confidence.
    </p>

    {/* Founder Note */}
    <div className="about-founder">

      <p className="founder-quote">
        “Jewelry should not just complete your look — it should express who you are.”
      </p>

      <span className="founder-name">
  <span className="founder-person">— Alfiya .S</span>
  <span className="founder-role">Founder, Sassy & Classyyy</span>
</span>

    </div>

  </div>
        </section>

      {/* INSTAGRAM */}
      <section className="instagram">

  <div className="instagram-inner">

    {/* LEFT CONTENT */}
    <div className="instagram-text">
      <p className="insta-eyebrow">Instagram</p>

      <h2>
        Follow our world<br />
        of elegance
      </h2>

      <p>
        Discover how our jewelry fits into everyday moments and special occasions.
      </p>

      <a href="https://www.instagram.com/sassy.n.classyyy/" className="insta-btn">
        @sassy.n.classyyy →
      </a>
    </div>

    {/* RIGHT GRID */}
    <div className="instagram-grid">
  <img src={jew1} alt="jewellery 1" />
  <img src={jew2} alt="jewellery 2" />
  <img src={jew3} alt="jewellery 3" />
  <img src={jew4} alt="jewellery 4" />
</div>

  </div>

      </section>

<section className="gold-cta">
  {/* SINGLE BACKGROUND IMAGE */}
  <div className="cta-bg-wrapper">
    <img src={heroImg1} alt="Luxury Gold Jewelry" className="cta-bg-img" />
    <div className="cta-overlay" /> {/* Optional: Darkens image for text readability */}
  </div>

  {/* CENTER CONTENT */}
  <div className="cta-content">
    <h2 className="cta-title">
      GO <span>for</span> <strong>GOLD</strong>
    </h2>
    <a href="/products" className="cta-btn">
      SHOP COLLECTION
    </a>
  </div>
</section>
    </div>
  );
}