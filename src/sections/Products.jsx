import React, { useState, useEffect } from "react";
import "../style/products.css";
const images = Array.from({ length: 28 }, (_, i) =>
  new URL(`../assets/jew${i + 1}.jpeg`, import.meta.url).href
);
import SEO from "../components/SEO";

const products = [
  {
    id: 1,
    name: "Clover Jewelry Set",
    category: "bracelet",
    price: 249,
    originalPrice: "PRICE",
    badge: "Bestseller",
    badgeType: "gold",
    image: images[0],
    bgColor: "#fdf4e8",
    accentColor: "#c8902a",
  },
  {
    id: 2,
    name: "Evil Eye Charm Bracelet",
    category: "bracelet",
    price: 250,
    originalPrice: "PRICE",
    badge: "New",
    badgeType: "green",
    image: images[1],
    bgColor: "#eef4fc",
    accentColor: "#2a6a9a",
  },
  {
    id: 3,
    name: "Solara Sunburst Necklace",
    category: "necklace",
    price: 200,
    originalPrice: "PRICE",
    image: images[2],
    bgColor: "#f5eef5",
    accentColor: "#7a3a8a",
  },
  {
    id: 4,
    name: "Pearl Blossom Bracelet",
    category: "bracelet",
    price: 249,
    originalPrice: "PRICE",
    badge: "Sale",
    badgeType: "gold",
    image: images[3],
    bgColor: "#fdf0f0",
    accentColor: "#b23a3a",
  },
  {
    id: 5,
    name: "Rainbow Blossom Bracelet",
    category: "bracelet",
    price: 249,
    originalPrice: "PRICE",
    badge: "Premium",
    badgeType: "gold",
    image: images[4],
    bgColor: "#f0f7f6",
    accentColor: "#2f7f7a",
  },
  {
  id: 6,
  name: "Golden Puffy Heart Stud Earrings",
  category: "earrings",
  price: 100,
  originalPrice: "PRICE",
  badge: "Sale",
  badgeType: "gold",
  image: images[5],
  bgColor: "#f4f4f4",
  accentColor: "#6b6b6b",
},
{
  id: 7,
  name: "Golden Leaf Studs",
  category: "earrings",
  price: 100,
  originalPrice: "PRICE",
  badge: "Trending",
  badgeType: "green",
  image: images[6],
  bgColor: "#eefaf3",
  accentColor: "#2f8f5b",
},
{
  id: 8,
  name: "Textured Gold Studs",
  category: "earrings",
  price: 100,
  originalPrice: "PRICE",
  image: images[7],
  bgColor: "#f8f3ee",
  accentColor: "#a67c52",
},
{
  id: 9,
  name: "Golden Blossom Studs",
  category: "earrings",
  price: 100,
  originalPrice: "PRICE",
  badge: "Bestseller",
  badgeType: "gold",
  image: images[8],
  bgColor: "#eef2fb",
  accentColor: "#3a5aa8",
},
{
  id: 10,
  name: "Starfish Studs",
  category: "earrings",
  price: 100,
  originalPrice: "PRICE",
  badge: "New",
  badgeType: "green",
  image: images[9],
  bgColor: "#fff4e6",
  accentColor: "#c77d2b",
},
{
  id: 11,
  name: "Textured Teardrop Hoops",
  category: "earrings",
  price: 70,
  originalPrice: "PRICE",
  image: images[10],
  bgColor: "#f3f3f3",
  accentColor: "#444",
},
{
  id: 12,
  name: "Textured Heart Hoops",
  category: "earrings",
  price: 70,
  originalPrice: "PRICE",
  badge: "Premium",
  badgeType: "gold",
  image: images[11],
  bgColor: "#fff0f5",
  accentColor: "#a83a5e",
},
{
  id: 13,
  name: "Square Hoop Earrings",
  category: "earrings",
  price: 70,
  originalPrice: "PRICE",
  badge: "Trending",
  badgeType: "green",
  image: images[12],
  bgColor: "#f0f0f0",
  accentColor: "#5a5a5a",
},
{
  id: 14,
  name: "Beaded Hoop Earrings",
  category: "earrings",
  price: 70,
  originalPrice: "PRICE",
  badge: "Premium",
  badgeType: "gold",
  image: images[13],
  bgColor: "#fff8e6",
  accentColor: "#b88a2a",
},
{
  id: 15,
  name: "Hammered Crescent Hoops",
  category: "earrings",
  price: 70,
  originalPrice: "PRICE",
  image: images[14],
  bgColor: "#eef9ff",
  accentColor: "#2a7fa8",
},
{
  id: 16,
  name: "Silver Crescent Hoops",
  category: "earrings",
  price: 70,
  originalPrice: "PRICE",
  badge: "Sale",
  badgeType: "gold",
  image: images[15],
  bgColor: "#fff1f3",
  accentColor: "#c94f7c",
},
{
  id: 17,
  name: "Hammered Heart Hoops",
  category: "earrings",
  price: 70,
  originalPrice: "PRICE",
  badge: "Premium",
  badgeType: "gold",
  image: images[16],
  bgColor: "#f9f5ef",
  accentColor: "#8b6f47",
},
{
  id: 18,
  name: "Vintage Choker Set",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[17],
  bgColor: "#fdf6ec",
  accentColor: "#a67c52",
},
{
  id: 19,
  name: "Vintage Pearl Medallion Necklace",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[18],
  bgColor: "#fff7f0",
  accentColor: "#b88a2a",
},
{
  id: 20,
  name: "Golden Bow Necklace",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[19],
},
{
  id: 21,
  name: "Organic Heart Necklace",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[20],
},
{
  id: 22,
  name: "Golden Blossom Necklace",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[21],
},
{
  id: 23,
  name: "Butterfly Charm Necklace",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[22],
},
{
  id: 24,
  name: "Ribbon Bow Necklace",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[23],
},
{
  id: 25,
  name: "Puffy Heart Necklace",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[24],
},
{
  id: 26,
  name: "Enchanted Bloom Necklace",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[25],
},
{
  id: 27,
  name: "Midnight Heart Necklace",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[26],
},
{
  id: 28,
  name: "Ivory Square Necklace",
  category: "necklace",
  price: 125,
  originalPrice: "PRICE",
  image: images[27],
},
];
const WHATSAPP_NUMBER = "919833830816";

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
const message = `Hi! I'd like to place an order.

🛍️ Product: ${product.name}
💰 Price: ₹${product.price}

Customer Details:
• Name:
• Phone:
• Address:
• City:
• PIN Code:

Please share the payment details. Thank you!`;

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

  const scrollToProducts = () => {
  document.getElementById("products")?.scrollIntoView({
    behavior: "smooth",
    block: "start",
  });
};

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
  <>
    <SEO
      title="Shop Jewellery | Sassy & Classyyy"
      description="Browse our collection of premium anti tarnish necklaces, rings, bracelets and earrings."
      url="https://www.sassyandclassy.in/products"
    />
<section id="products" className="fc-section">
    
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
           onClick={() => {
  setCurrentPage((p) => p - 1);
  scrollToProducts();
}}
          >
            ←
          </button>

          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              className={currentPage === i + 1 ? "active" : ""}
              onClick={() => {
  setCurrentPage(i + 1);
  scrollToProducts();
}}
            >
              {i + 1}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => {
  setCurrentPage((p) => p + 1);
  scrollToProducts();
}}
          >
            →
          </button>
        </div>

      </div>
    </section>
  </>
);
};

export default FeaturedCollection;