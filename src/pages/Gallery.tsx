import GalleryFooter from "../components/GalleryFooter";
import { useEffect, useState } from "react";
import "./Gallery.css";
import { categories, galleryProducts } from "../data/galleryData";


const heroImages = [
  "24.webp", "25.webp", "29.webp", "40.webp",
  "48.webp", "58.webp", "69.webp", "71.webp",
  "82.webp", "101.webp", "107.webp", "102.webp",
];

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");

  const [selectedProduct, setSelectedProduct] = useState<
    (typeof galleryProducts)[number] | null
  >(null);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const [hoveredProductId, setHoveredProductId] = useState<string | null>(null);
  const [hoveredImageIndex, setHoveredImageIndex] = useState(0);

  // Automatically change images while hovering over a product card
  useEffect(() => {
    if (!hoveredProductId) return;

    const product = galleryProducts.find(
      (item) => item.id === hoveredProductId
    );

    if (!product || product.images.length < 2) return;

    const interval = window.setInterval(() => {
      setHoveredImageIndex(
        (current) => (current + 1) % product.images.length
      );
    }, 1000);

    return () => window.clearInterval(interval);
  }, [hoveredProductId]);

  // Filter products
  const filteredProducts = galleryProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  // Total number of photos
  const totalPhotos = filteredProducts.reduce(
    (total, product) => total + product.images.length,
    0
  );

  // Open product viewer
 const openProduct = (
  product: (typeof galleryProducts)[number],
  image?: string
) => {
  console.log("Product clicked:", product.name);

  setSelectedProduct(product);

  const imageIndex = image
    ? product.images.findIndex(
        (productImage) => productImage.split("/").pop() === image
      )
    : 0;

  setSelectedImageIndex(imageIndex >= 0 ? imageIndex : 0);
};
  // Close product viewer
  const closeViewer = () => {
    setSelectedProduct(null);
  };

  // Previous image
  const showPreviousImage = () => {
    if (!selectedProduct) return;

    setSelectedImageIndex((current) =>
      current === 0
        ? selectedProduct.images.length - 1
        : current - 1
    );
  };

  // Next image
  const showNextImage = () => {
    if (!selectedProduct) return;

    setSelectedImageIndex(
      (current) => (current + 1) % selectedProduct.images.length
    );
  };

  // Compass indicator follows the selected image
const needleAngle = selectedProduct
  ? (selectedImageIndex / selectedProduct.images.length) * 360
  : 0;
  const productIndex = selectedProduct
  ? galleryProducts.findIndex((p) => p.id === selectedProduct.id)
  : -1;
const prevProduct =
  galleryProducts[(productIndex - 1 + galleryProducts.length) % galleryProducts.length];
const nextProduct = galleryProducts[(productIndex + 1) % galleryProducts.length];

const goToProduct = (product: (typeof galleryProducts)[number]) => {
  setSelectedProduct(product);
  setSelectedImageIndex(0);
};

  return (
    <main>
      {/* ==============================
          HERO SECTION
      ============================== */}
   <section className="table" id="table">
  <div className="canvas">
    {[...heroImages, ...heroImages, ...heroImages].map(
      (image, index) => {
        const matchingProduct = galleryProducts.find((product) =>
          
          product.images.some(
            (productImage) => productImage.split("/").pop() === image
          )
        );
        console.log(
  "Hero image:",
  image,
  "| Matched product:",
  matchingProduct?.name ?? "NOT FOUND"
);

        return (
          <div
            className="tile"
            key={`${image}-${index}`}
            role="button"
            tabIndex={0}
           onClick={() => {
  console.log("HERO IMAGE CLICKED:", image);

  if (matchingProduct) {
    openProduct(matchingProduct, image);
  } else {
    console.log("NO MATCHING PRODUCT:", image);
  }
}}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();

                if (matchingProduct) {
                  openProduct(matchingProduct, image);
                }
              }
            }}
          >
            <img
              src={`/gallery-images/${image}`}
              alt="Athiravan weighing scale"
            />
          </div>
        );
      }
    )}
  </div>

  {/* KEEP YOUR EXISTING HERO CONTENT BELOW */}
  <div className="tvig" />
        <div className="tcap">
          <div className="tcard">
            <span className="eyebrow">
              GALLERY · 124 PHOTOS · 25 SCALES
            </span>

            <h1>
              Every scale,
              <br />
              <span>every side.</span>
            </h1>

            <p>
              Explore our collection of weighing scales.
              Watch the collection move and discover every detail.
            </p>

            <div className="hero-buttons">
              <a href="#product-gallery" className="hero-primary">
                Browse by range ↓
              </a>

              <button
                className="hero-secondary"
                onClick={() => {
                  setSelectedCategory("all");
                  setSearch("");
                }}
              >
                ✳ Surprise me
              </button>
            </div>
          </div>
        </div>

        <div className="thud left">
          TABLE <span>000 · 000</span>
        </div>

        <a className="tscroll" href="#product-gallery">
          SCROLL <i />
        </a>

        <div className="thud right">
          ↔ AUTO-MOVING COLLECTION
        </div>
        </section>
      
      {/* ==============================
          PRODUCT COLLECTION
      ========================*/ }
      <section id="product-gallery" className="product-gallery">
        <div className="collection-intro">
          <div className="collection-title">
            <p className="section-label">─ THE FULL RANGE</p>

            <h2>
              Find it, <span>turn it.</span>
            </h2>
          </div>

          <p className="collection-description">
            Move across a card to explore the scale through its photos.
            Open a product to view all its available images.
          </p>
        </div>

        {/* FILTER AND SEARCH */}
        <div className="collection-toolbar">
          <div className="category-filters">
            {categories.map((category) => {
              const count =
                category.id === "all"
                  ? galleryProducts.length
                  : galleryProducts.filter(
                      (product) => product.category === category.id
                    ).length;

              return (
                <button
                  key={category.id}
                  className={
                    selectedCategory === category.id ? "active" : ""
                  }
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.label}
                  <small>{count}</small>
                </button>
              );
            })}
          </div>

          <div className="collection-search">
            <input
              type="text"
              placeholder="⌕  Search scales"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <span>
              {filteredProducts.length} MODELS · {totalPhotos} PHOTOS
            </span>
          </div>
        </div>

        {/* PRODUCT CARDS */}
        <div className="product-grid">
          {filteredProducts.map((product) => {
            const imageIndex =
              hoveredProductId === product.id
                ? hoveredImageIndex
                : 0;

            return (
              <article
                className="product-card"
                key={product.id}
                onMouseEnter={() => {
                  setHoveredImageIndex(0);
                  setHoveredProductId(product.id);
                }}
               onMouseMove={(event) => {
  const rect = event.currentTarget.getBoundingClientRect();

  const x = event.clientX - rect.left;
  const y = event.clientY - rect.top;

  const distances = {
    top: y,
    right: rect.width - x,
    bottom: rect.height - y,
    left: x,
  };

  const nearestEdge = Object.entries(distances).sort(
    (a, b) => a[1] - b[1]
  )[0][0];

  const card = event.currentTarget;
  card.dataset.edge = nearestEdge;

  if (nearestEdge === "top" || nearestEdge === "bottom") {
    card.style.setProperty("--edge-position", `${x}px`);
  } else {
    card.style.setProperty("--edge-position", `${y}px`);
  }
}}
                onMouseLeave={(event) => {
  setHoveredProductId(null);
  setHoveredImageIndex(0);
  delete event.currentTarget.dataset.edge;
}}
                onClick={() => openProduct(product)}
              >
                <div className="product-image">
                  <span className="photo-count">
                    {product.images.length} PHOTOS
                  </span>

                  <img
                    src={`/gallery-images/${product.images[imageIndex]}`}
                    alt={product.name}
                  />

                  <div className="image-progress">
                    <span
                      style={{
                        width: `${
                          ((imageIndex + 1) / product.images.length) * 100
                        }%`,
                      }}
                    />
                  </div>
                </div>

                <div className="product-info">
                  <p className="product-type">{product.type}</p>

                  <h3>{product.name}</h3>

                  <p className="product-description">
                    {product.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <p className="no-products">
            No products found. Try another search.
          </p>
        )}
      </section>

      {/* ==============================
          FULL-SCREEN PRODUCT VIEWER
      ============================== */}
      
     {selectedProduct && (
  <div className="product-viewer">
    <button
      className="viewer-close"
      onClick={closeViewer}
      aria-label="Close product viewer"
    >
      ×
    </button>

    <div className="viewer-layout">
      {/* LEFT: COMPASS AND PRODUCT IMAGE */}
      <div className="viewer-visual">
        <button
          className="viewer-nav viewer-prev"
          onClick={showPreviousImage}
          aria-label="Previous image"
        >
          ‹
        </button>

        <div className="viewer-dial">
          {/* COMPASS MARKINGS */}
          <div className="viewer-ticks" />
          <div className="viewer-ticks-long" />
          <div className="viewer-marks" />

          {/* SIX COMPASS NUMBERS */}
          <div className="compass-cardinals">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <span
                key={n}
                className={`cardinal ${
                  selectedImageIndex === n - 1 ? "active" : ""
                }`}
                style={
                  { "--a": `${(n - 1) * 60}deg` } as React.CSSProperties
                }
              >
                <b>{n}</b>
              </span>
            ))}
          </div>

          {/* ROTATING ORANGE NEEDLE */}
          <div
            className="compass-indicator"
            style={{
              transform: `rotate(${needleAngle}deg)`,
            }}
          >
            <span className="indicator-line" />
            <span className="indicator-dot" />
          </div>

          {/* PRODUCT IMAGE */}
          <div className="viewer-circle">
            <img
              src={`/gallery-images/${selectedProduct.images[selectedImageIndex]}`}
              alt={selectedProduct.name}
            />
          </div>
        </div>

        <button
          className="viewer-nav viewer-next"
          onClick={showNextImage}
          aria-label="Next image"
        >
          ›
        </button>

        <p className="viewer-hint">
          ↔ SELECT A THUMBNAIL TO CHANGE VIEW
        </p>
      </div>

      {/* RIGHT: PRODUCT INFORMATION */}
      <div className="viewer-details">
        <p className="viewer-eyebrow">
          {selectedProduct.category.toUpperCase()} ·{" "}
          {selectedProduct.images.length} PHOTOS
        </p>

        <h2>{selectedProduct.name}</h2>

        <p className="viewer-product-type">
          {selectedProduct.type}
        </p>

        <p className="viewer-description">
          {selectedProduct.description}
        </p>

        <div className="viewer-photo-heading">
          <span>VIEW</span>
          <strong>
            {selectedImageIndex + 1} / {selectedProduct.images.length}
          </strong>
        </div>

        {/* PRODUCT THUMBNAILS */}
        <div className="viewer-thumbnails">
          {selectedProduct.images.map((image, index) => (
            <button
              key={image}
              className={selectedImageIndex === index ? "active" : ""}
              onClick={() => setSelectedImageIndex(index)}
              aria-label={`View image ${index + 1}`}
            >
              <img
                src={`/gallery-images/${image}`}
                alt={`${selectedProduct.name} view ${index + 1}`}
              />
            </button>
          ))}
        </div>

        {/* ENQUIRY BUTTON */}
        <div className="viewer-actions">
          <a href="/contact" className="viewer-enquire">
            Enquire about this scale ↗
          </a>
        </div>

        {/* PRODUCT NAVIGATION */}
        <div className="viewer-product-navigation">
          <button onClick={() => goToProduct(prevProduct)}>
            ‹ {prevProduct.name}
          </button>

          <button onClick={() => goToProduct(nextProduct)}>
            {nextProduct.name} ›
          </button>
        </div>
      </div>
    </div>
  </div>
)}
      <GalleryFooter />
    </main>
  );
}

export default Gallery;