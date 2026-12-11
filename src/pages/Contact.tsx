
import { useEffect, useState } from "react";
import "./Gallery.css";
import { categories, galleryProducts } from "../data/galleryData";

const heroImages = [
  "24.webp",
  "25.webp",
  "29.webp",
  "40.webp",
  "48.webp",
  "58.webp",
  "69.webp",
  "71.webp",
  "82.webp",
  "101.webp",
  "107.webp",
  "102.webp",
];

function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");

  const [selectedProduct, setSelectedProduct] = useState<
    (typeof galleryProducts)[number] | null
  >(null);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Hover slideshow states
  const [hoveredProductId, setHoveredProductId] = useState<string | null>(
    null
  );
  const [hoverImageIndex, setHoverImageIndex] = useState(0);

  // Automatically change images while hovering
  useEffect(() => {
    if (!hoveredProductId) return;

    const product = galleryProducts.find(
      (item) => item.id === hoveredProductId
    );

    if (!product || product.images.length <= 1) return;

    const interval = window.setInterval(() => {
      setHoverImageIndex((current) => (current + 1) % product.images.length);
    }, 1000);

    return () => window.clearInterval(interval);
  }, [hoveredProductId]);

  const filteredProducts = galleryProducts.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const totalPhotos = filteredProducts.reduce(
    (total, product) => total + product.images.length,
    0
  );

 const openProduct = (
  product: (typeof galleryProducts)[number],
  image?: string
) => {
  setSelectedProduct(product);

  const imageIndex = image
    ? product.images.findIndex(
        (productImage) => productImage.split("/").pop() === image
      )
    : 0;

  setSelectedImageIndex(imageIndex >= 0 ? imageIndex : 0);
};
  return (
    <main>
      {/* HERO SECTION */}
     <section className="table" id="table">
  <div className="canvas">
    {[...heroImages, ...heroImages, ...heroImages].map(
      (image, index) => {
        const matchingProduct = galleryProducts.find((product) =>
          product.images.some(
            (productImage) => productImage.split("/").pop() === image
          )
        );

        return (
          <div
            className="tile"
            key={`${image}-${index}`}
            onClick={() => {
              console.log("HERO IMAGE CLICKED:", image);

              if (matchingProduct) {
                openProduct(matchingProduct, image);
              } else {
                console.log("NO MATCHING PRODUCT:", image);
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

      {/* PRODUCT COLLECTION */}
      <section id="product-gallery" className="product-gallery">
        <div className="collection-intro">
          <div className="collection-title">
            <p className="section-label">─ THE FULL RANGE</p>

            <h2>
              Find it, <span>turn it.</span>
            </h2>
          </div>

          <p className="collection-description">
            Move across a card to explore the scale through its
            photos. Open a product to view all its available images.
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

        {/* PRODUCT GRID */}
        <div className="product-grid">
          {filteredProducts.map((product) => (
            <article
              className="product-card"
              key={product.id}
              onMouseEnter={() => {
                setHoveredProductId(product.id);
                setHoverImageIndex(0);
              }}
              onMouseLeave={() => {
                setHoveredProductId(null);
                setHoverImageIndex(0);
              }}
              onClick={() => openProduct(product)}
            >
              <div className="product-image">
                <span className="photo-count">
                  {product.images.length} PHOTOS
                </span>

                <img
                  src={`/gallery-images/${
                    hoveredProductId === product.id
                      ? product.images[hoverImageIndex]
                      : product.images[0]
                  }`}
                  alt={product.name}
                />

                <div className="image-progress">
                  <span />
                </div>

                <button
                  className="product-arrow"
                  aria-label={`View ${product.name}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    openProduct(product);
                  }}
                >
                  ↗
                </button>
              </div>

              <div className="product-info">
                <p className="product-type">{product.type}</p>

                <h3>{product.name}</h3>

                <p className="product-description">
                  {product.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <p className="no-products">
            No products found. Try another search.
          </p>
        )}
      </section>

      {/* CLICKED PRODUCT VIEWER */}
      {selectedProduct && (
        <div
          className="viewer-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="viewer-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="viewer-close"
              onClick={() => setSelectedProduct(null)}
            >
              ×
            </button>

            <p className="section-label">PRODUCT VIEWER</p>

            <h2>{selectedProduct.name}</h2>

            <div className="viewer-main-image">
              <img
                src={`/gallery-images/${selectedProduct.images[selectedImageIndex]}`}
                alt={selectedProduct.name}
              />
            </div>

            <div className="viewer-thumbnails">
              {selectedProduct.images.map((image, index) => (
                <button
                  key={image}
                  className={
                    selectedImageIndex === index ? "active" : ""
                  }
                  onClick={() => setSelectedImageIndex(index)}
                >
                  <img
                    src={`/gallery-images/${image}`}
                    alt={`View ${index + 1}`}
                  />
                </button>
              ))}
            </div>

            <p className="viewer-description">
              {selectedProduct.description}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

export default Gallery;
