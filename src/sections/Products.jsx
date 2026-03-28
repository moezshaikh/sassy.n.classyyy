import React, { useState } from "react";
import "../style/products.css";


const products = [
  {
    id: 1,
    name: "Gold Bracelet",
    price: 499,
    originalPrice: 699,
    badge: "Bestseller",
    badgeType: "gold",
    image: null,
    bgColor: "#fdf4e8",
    accentColor: "#c8902a",
    whatsappMsg: "Hi! I'd like to order the Gold Bracelet (₹499)",
  },
  {
    id: 2,
    name: "Elegant Necklace",
    price: 799,
    originalPrice: null,
    badge: "New",
    badgeType: "green",
    image: null,
    bgColor: "#eef4fc",
    accentColor: "#2a6a9a",
    whatsappMsg: "Hi! I'd like to order the Elegant Necklace (₹799)",
  },
  {
    id: 3,
    name: "Hoop Earrings",
    price: 399,
    originalPrice: null,
    badge: null,
    badgeType: null,
    image: null,
    bgColor: "#f5eef5",
    accentColor: "#7a3a8a",
    whatsappMsg: "Hi! I'd like to order the Hoop Earrings (₹399)",
  },
  {
    id: 1,
    name: "Gold Bracelet",
    price: 499,
    originalPrice: 699,
    badge: "Bestseller",
    badgeType: "gold",
    image: null,
    bgColor: "#fdf4e8",
    accentColor: "#c8902a",
    whatsappMsg: "Hi! I'd like to order the Gold Bracelet (₹499)",
  },
  {
    id: 2,
    name: "Elegant Necklace",
    price: 799,
    originalPrice: null,
    badge: "New",
    badgeType: "green",
    image: null,
    bgColor: "#eef4fc",
    accentColor: "#2a6a9a",
    whatsappMsg: "Hi! I'd like to order the Elegant Necklace (₹799)",
  },
  {
    id: 3,
    name: "Hoop Earrings",
    price: 399,
    originalPrice: null,
    badge: null,
    badgeType: null,
    image: null,
    bgColor: "#f5eef5",
    accentColor: "#7a3a8a",
    whatsappMsg: "Hi! I'd like to order the Hoop Earrings (₹399)",
  },
  {
    id: 1,
    name: "Gold Bracelet",
    price: 499,
    originalPrice: 699,
    badge: "Bestseller",
    badgeType: "gold",
    image: null,
    bgColor: "#fdf4e8",
    accentColor: "#c8902a",
    whatsappMsg: "Hi! I'd like to order the Gold Bracelet (₹499)",
  },
  {
    id: 2,
    name: "Elegant Necklace",
    price: 799,
    originalPrice: null,
    badge: "New",
    badgeType: "green",
    image: null,
    bgColor: "#eef4fc",
    accentColor: "#2a6a9a",
    whatsappMsg: "Hi! I'd like to order the Elegant Necklace (₹799)",
  },
  {
    id: 3,
    name: "Hoop Earrings",
    price: 399,
    originalPrice: null,
    badge: null,
    badgeType: null,
    image: null,
    bgColor: "#f5eef5",
    accentColor: "#7a3a8a",
    whatsappMsg: "Hi! I'd like to order the Hoop Earrings (₹399)",
  },
];

const WHATSAPP_NUMBER = "919999999999";

const WhatsAppIcon = () => (
  <svg
    className="fc-wa-icon-svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const ImagePlaceholder = ({ bgColor, accentColor, name }) => (
  <div className="fc-img-placeholder" style={{ background: bgColor }}>
    <div className="fc-img-placeholder-inner">
      <div
        className="fc-img-shape"
        style={{ background: accentColor, opacity: 0.15 }}
      />
      <span className="fc-img-label" style={{ color: accentColor }}>
        {name}
      </span>
    </div>
  </div>
);

const ProductCard = ({ product, index }) => {
  const [hovered, setHovered] = useState(false);

  const handleOrder = () => {
    const encoded = encodeURIComponent(product.whatsappMsg);
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`,
      "_blank"
    );
  };

  return (
    <div
      className={`fc-card fc-card--stagger-${index + 1} ${hovered ? "fc-card--hovered" : ""}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="fc-img-wrap">
        {product.badge && (
          <span className={`fc-badge fc-badge--${product.badgeType}`}>
            {product.badge}
          </span>
        )}

        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="fc-img"
          />
        ) : (
          <ImagePlaceholder
            bgColor={product.bgColor}
            accentColor={product.accentColor}
            name={product.name}
          />
        )}

        <div className="fc-img-overlay" />
      </div>

      <div className="fc-info">
        <div className="fc-divline" />

        <div className="fc-name-row">
          <h3 className="fc-name">{product.name}</h3>
        </div>

        <div className="fc-bottom">
          <div className="fc-price-wrap">
            <span className="fc-price">₹{product.price}</span>
            {product.originalPrice && (
              <s className="fc-price-original">₹{product.originalPrice}</s>
            )}
          </div>

          <button className="fc-wa-btn" onClick={handleOrder}>
            <span className="fc-wa-icon">
              <WhatsAppIcon />
            </span>
            <span className="fc-wa-text">Order</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const FeaturedCollection = () => {
  return (
    <section className="fc-section">
      <div className="fc-container">
        <div className="fc-header">
          <h2 className="fc-title"> Explore Collection</h2>
          <p className="fc-sub">
  Designed only for You
</p>
          <div className="fc-title-bar" />
        </div>

        <div className="fc-grid">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;