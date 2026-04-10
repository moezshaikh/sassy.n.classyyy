import React, { useState, useEffect } from "react";
import "../style/products.css";
import jew1 from "../assets/jew1.jpeg";
import jew2 from "../assets/jew2.jpeg";
import jew3 from "../assets/jew3.jpeg";
import jew4 from "../assets/jew4.jpeg";
import jew5 from "../assets/jew5.jpeg";
import jew6 from "../assets/jew6.jpeg";
import jew7 from "../assets/jew7.jpeg";
import jew8 from "../assets/jew8.jpeg";
import jew9 from "../assets/jew9.jpeg";
import jew10 from "../assets/jew10.jpeg";
import jew11 from "../assets/jew11.jpeg";
import jew12 from "../assets/jew12.jpeg";
import jew13 from "../assets/jew13.jpeg";
import jew14 from "../assets/jew14.jpeg";
import jew15 from "../assets/jew15.jpeg";
import jew16 from "../assets/jew16.jpeg";
import jew17 from "../assets/jew17.jpeg";

const products = [
  {
    id: 1,
    name: "Gold Bracelet",
    category: "bracelet",
    price: 499,
  originalPrice: "price",
    badge: "Bestseller",
    badgeType: "gold",
    image: jew1,
    bgColor: "#fdf4e8",
    accentColor: "#c8902a",
    whatsappMsg: "Hi! I'd like to order the Gold Bracelet (₹499)",
  },
  {
    id: 2,
    name: "Elegant Necklace",
    category: "necklace",
    price: 799,
    originalPrice: "price",
    badge: "New",
    badgeType: "green",
    image: jew2,
    bgColor: "#eef4fc",
    accentColor: "#2a6a9a",
    whatsappMsg: "Hi! I'd like to order the Elegant Necklace (₹799)",
  },
  {
    id: 3,
    name: "Hoop Earrings",
    category: "earrings",
    price: 399,
  originalPrice: "price",
    badge: null,
    badgeType: null,
    image: jew3,
    bgColor: "#f5eef5",
    accentColor: "#7a3a8a",
    whatsappMsg: "Hi! I'd like to order the Hoop Earrings (₹399)",
  },
  {
    id: 4,
    name: "Classic Ring",
    category: "ring",
    price: 299,
   originalPrice: "price",
    badge: "Sale",
    badgeType: "gold",
    image: jew4,
    bgColor: "#fdf0f0",
    accentColor: "#b23a3a",
    whatsappMsg: "Hi! I'd like to order the Classic Ring (₹299)",
  },
  {
    id: 5,
    name: "Pearl Set",
    category: "necklace",
    price: 999,
    originalPrice: "price",
    badge: "Premium",
    badgeType: "gold",
    image: jew5,
    bgColor: "#f0f7f6",
    accentColor: "#2f7f7a",
    whatsappMsg: "Hi! I'd like to order the Pearl Set (₹999)",
  },
  {
    id: 6,
    name: "Silver Anklet",
    category: "bracelet",
    price: 349,
    originalPrice: "price",
    badge: "Sale",
    badgeType: "gold",
    image: jew6,
    bgColor: "#f4f4f4",
    accentColor: "#6b6b6b",
    whatsappMsg: "Hi! I'd like to order the Silver Anklet (₹349)",
  },
  {
    id: 7,
    name: "Charm Bracelet",
    category: "bracelet",
    price: 549,
    originalPrice: "price",
    badge: "Trending",
    badgeType: "green",
    image: jew7,
    bgColor: "#eefaf3",
    accentColor: "#2f8f5b",
    whatsappMsg: "Hi! I'd like to order the Charm Bracelet (₹549)",
  },
  {
    id: 8,
    name: "Stud Earrings",
    category: "earrings",
    price: 299,
    originalPrice: "price",
    badge: null,
    badgeType: null,
    image: jew8,
    bgColor: "#f8f3ee",
    accentColor: "#a67c52",
    whatsappMsg: "Hi! I'd like to order the Stud Earrings (₹299)",
  },
  {
    id: 9,
    name: "Layered Necklace",
    category: "necklace",
    price: 699,
   originalPrice: "price",
    badge: "Bestseller",
    badgeType: "gold",
    image: jew9,
    bgColor: "#eef2fb",
    accentColor: "#3a5aa8",
    whatsappMsg: "Hi! I'd like to order the Layered Necklace (₹699)",
  },
  {
    id: 10,
    name: "Traditional Bangles",
    category: "bracelet",
    price: 799,
    originalPrice: "price",
    badge: "New",
    badgeType: "green",
    image: jew10,
    bgColor: "#fff4e6",
    accentColor: "#c77d2b",
    whatsappMsg: "Hi! I'd like to order the Traditional Bangles (₹799)",
  },
  {
    id: 11,
    name: "Minimal Ring",
    category: "ring",
    price: 399,
    originalPrice: "price",
    badge: null,
    badgeType: null,
    image: jew11,
    bgColor: "#f3f3f3",
    accentColor: "#444",
    whatsappMsg: "Hi! I'd like to order the Minimal Ring (₹399)",
  },
  {
    id: 12,
    name: "Kundan Necklace",
    category: "necklace",
    price: 1199,
 originalPrice: "price",
    badge: "Premium",
    badgeType: "gold",
    image: jew12,
    bgColor: "#fff0f5",
    accentColor: "#a83a5e",
    whatsappMsg: "Hi! I'd like to order the Kundan Necklace (₹1199)",
  },
  {
    id: 13,
    name: "Oxidised Earrings",
    category: "earrings",
    price: 449,
    originalPrice: "price",
    badge: "Trending",
    badgeType: "green",
    image: jew13,
    bgColor: "#f0f0f0",
    accentColor: "#5a5a5a",
    whatsappMsg: "Hi! I'd like to order the Oxidised Earrings (₹449)",
  },
  {
    id: 14,
    name: "Temple Jewellery Set",
    category: "necklace",
    price: 1499,
 originalPrice: "price",
    badge: "Premium",
    badgeType: "gold",
    image: jew14,
    bgColor: "#fff8e6",
    accentColor: "#b88a2a",
    whatsappMsg: "Hi! I'd like to order the Temple Jewellery Set (₹1499)",
  },
  {
    id: 15,
    name: "Crystal Bracelet",
    category: "bracelet",
    price: 599,
    originalPrice: "price",
    badge: null,
    badgeType: null,
    image: jew15,
    bgColor: "#eef9ff",
    accentColor: "#2a7fa8",
    whatsappMsg: "Hi! I'd like to order the Crystal Bracelet (₹599)",
  },
  {
    id: 16,
    name: "Rose Gold Ring",
    category: "ring",
    price: 699,
   originalPrice: "price",
    badge: "Sale",
    badgeType: "gold",
    image: jew16,
    bgColor: "#fff1f3",
    accentColor: "#c94f7c",
    whatsappMsg: "Hi! I'd like to order the Rose Gold Ring (₹699)",
  },
  {
    id: 17,
    name: "Antique Necklace",
    category: "necklace",
    price: 1299,
     originalPrice: "price",
    badge: "Premium",
    badgeType: "gold",
    image: jew17,
    bgColor: "#f9f5ef",
    accentColor: "#8b6f47",
    whatsappMsg: "Hi! I'd like to order the Antique Necklace (₹1299)",
  },
];
const WHATSAPP_NUMBER = "919970622941";

/* ---------------- ICON ---------------- */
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

/* ---------------- PRODUCT CARD ---------------- */
const ProductCard = ({ product, index }) => {
  const [hovered, setHovered] = useState(false);

 const handleOrder = (product) => {
  const message = `Hi, I want to order:

Product: ${product.name}
Price: ₹${product.price}

My details:
Name:
City:`;

  const encoded = encodeURIComponent(message);

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
};

  return (
     <div
      className={`fc-card fc-card--stagger-${index + 1} ${
        hovered ? "fc-card--hovered" : ""
      }`}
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

      <div className="content-box">
      
        <div className="fc-name-row">
  <p className="category">{product.category || 'Jewelry'}</p>
  <h3 className="fc-name">{product.name}</h3>
</div>
       <div className="fc-divline" />
        <div className="fc-bottom">
          <div className="fc-price-wrap">
            <div className="price-group">
  {product.originalPrice && (
    <span className="was">{product.originalPrice}</span>
  )}
  <span className="now">₹{product.price}</span>
</div>
          </div>

          <button
  className="fc-wa-btn"
  onClick={() => handleOrder(product)}
>
  <span className="fc-wa-icon">
    <WhatsAppIcon />
  </span>
  <span className="fc-wa-text">Buy Now</span>
</button>
        </div>
      </div>
    </div>
  )
};

/* ---------------- MAIN COMPONENT ---------------- */
const FeaturedCollection = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 6;

  // FILTER + SEARCH
  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      activeFilter === "all" || p.category === activeFilter;

    const matchesSearch = p.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // PAGINATION
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const currentProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter, searchQuery]);

  return (
    <section className="fc-section">
      <div className="fc-container">

        {/* HEADER */}
     <header className="collection-header">
  {/* The Whisper: Use high-status descriptors */}
  <span className="sub-title">Designed to be worn, remembered</span>
  
  {/* The Statement: Use high-end nouns */}
  <h2 className="main-title">
     Our <span>Collection</span>
  </h2>
  
  {/* The Anchor */}
  <div className="accent-line" />
</header>

        {/* FILTER */}
        <div className="fc-filters">
          {["all", "bracelet", "necklace", "ring", "earrings"].map((cat) => (
            <button
              key={cat}
              className={activeFilter === cat ? "active" : ""}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
            
          ))}
        </div>

        {/* GRID */}
        <div className="fc-grid">
          {currentProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* PAGINATION */}
        <div className="fc-pagination">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            ←
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={currentPage === i + 1 ? "active" : ""}
              onClick={() => setCurrentPage(i + 1)}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            →
          </button>
        </div>

      </div>
    </section>
  );
};

export default FeaturedCollection;