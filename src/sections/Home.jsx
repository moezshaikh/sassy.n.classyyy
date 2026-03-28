import { useEffect, useRef, useState } from "react";
import "../style/home.css";
import heroImg from "../assets/hero1.png";

const whatsappNumber = "91XXXXXXXXXX";

const products = [
  {
    id: 1,
    name: "Gold Bracelet",
    price: "₹499",
    originalPrice: "₹699",
    badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600",
  },
  {
    id: 2,
    name: "Elegant Necklace",
    price: "₹799",
    badge: "New",
    img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600",
  },
  {
    id: 3,
    name: "Hoop Earrings",
    price: "₹399",
    img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600",
  },
];

const categories = ["Necklaces", "Bracelets", "Earrings", "Rings"];

export default function Home() {
  const [visible, setVisible] = useState(false);
  const heroRef = useRef(null);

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

const images = [
  "https://randomuser.me/api/portraits/women/1.jpg",
  "https://randomuser.me/api/portraits/men/2.jpg",
  "https://randomuser.me/api/portraits/women/3.jpg",
  "https://randomuser.me/api/portraits/men/4.jpg",
  "https://randomuser.me/api/portraits/women/5.jpg",
  "https://randomuser.me/api/portraits/men/6.jpg",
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
              <a href="#products" className="btn-primary">Explore Now</a>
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

      {/* WHY */}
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

      {/* PRODUCTS */}
       <section id="products" className="products">
      <div className="products-header">
        <h2 className="products-title">Featured Collection</h2>
        <div className="products-title-bar" />
      </div>
 
      <div className="product-grid">
        {products.map((item, index) => (
          <div
            className={`product-card product-card--stagger-${index + 1}`}
            key={item.id}
          >
            {/* Image */}
            <div className="card-image-wrap">
              <img src={item.img} alt={item.name} className="card-img" />
 
              {/* Ribbon badge */}
              {item.badge && (
                <div
                  className={`card-ribbon ${
                    item.badge === "New" ? "ribbon-dark" : "ribbon-gold"
                  }`}
                >
                  <span>{item.badge}</span>
                </div>
              )}
            </div>
 
            {/* Card body */}
            <div className="card-body">
              {item.category && (
                <span className="card-category">{item.category}</span>
              )}
              <h3 className="card-name">{item.name}</h3>
 
              <div className="card-divider" />
 
              <div className="card-footer">
                <div className="card-price-wrap">
                  <span className="card-price">{item.price}</span>
                  {item.originalPrice && (
                    <span className="card-price-old">{item.originalPrice}</span>
                  )}
                </div>
 
                <a
                  className="card-whatsapp-btn"
                  href={`https://wa.me/${whatsappNumber}?text=I want to order: ${item.name}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <WhatsAppIcon />
                  Order
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
 
      <div className="products-view-all">
        View all <span className="arrow">→</span>
        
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

      {/* TESTIMONIALS */}
    <section className="testimonials">

      <p className="testi-label">Testimonials</p>

      <h2 className="testi-heading">
        What our customers <span>are saying</span>
      </h2>

      <div className="testi-grid">
        {testimonials.map((t, i) => (
          <div key={i} className={`testi-card ${t.color}`}>

            
            {/* text */}
            <p className="testi-text">“{t.text}”</p>

            {/* user */}
            <div className="testi-user">
              <div className="avatar" />
              <span>{t.name} · {t.city}</span>
            </div>

          </div>
        ))}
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
      <img src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=400" />
      <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400" />
      <img src="https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400" />
      <img src="https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=400" />
    </div>

  </div>

      </section>

      {/* CTA */}
      <section className="hero-gold">

      {/* LEFT IMAGE */}
      <div className="hero-img hero-img-left">
        <img src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800" alt="jewelry" />
      </div>

      {/* RIGHT IMAGE */}
      <div className="hero-img hero-img-right">
        <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800" alt="jewelry" />
      </div>

      {/* CENTER CONTENT */}
      <div className="hero-content">
        <h1>
          GO <span>for</span> <strong>GOLD</strong>
        </h1>


        <a href="#" className="hero-btn">
          SHOP COLLECTION
        </a>
      </div>

    </section>
    </div>
  );
}