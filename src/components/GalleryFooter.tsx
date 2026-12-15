import "./GalleryFooter.css";
import { Link } from "react-router-dom";

const footerImages = [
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

function GalleryFooter() {
  const galleryRows = [footerImages.slice(0, 6), footerImages.slice(6)];

  return (
    <footer className="gallery-footer">
      <div className="gallery-footer-cta">
        {/* Animated two-row product photos */}
        <div className="gallery-footer-visuals">
          {galleryRows.map((images, rowIndex) => (
            <div
              className={`gallery-footer-row ${
                rowIndex === 0
                  ? "gallery-footer-row-first"
                  : "gallery-footer-row-second"
              }`}
              key={rowIndex}
            >
              <div className="gallery-footer-row-track">
                {[0, 1].map((group) => (
                  <div
                    className="gallery-footer-row-group"
                    key={`${rowIndex}-${group}`}
                  >
                    {images.map((image) => (
                      <div
                        className="gallery-footer-image"
                        key={`${group}-${image}`}
                      >
                        <img
                          src={`/gallery-images/${image}`}
                          alt="Athiravan weighing scale"
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer text */}
        <div className="gallery-footer-content">
          <p className="gallery-footer-eyebrow">SEEN THE ONE?</p>

          <h2>
            Get a quote
            <br />
            for <span>your counter.</span>
          </h2>

          <p className="gallery-footer-description">
            Found the right weighing solution? Let's make it yours. Get in touch
            with our team and we'll help you find the perfect fit.
          </p>

          <div className="gallery-footer-actions">
            <Link to="/contact" className="gallery-footer-primary">
              Enquire now ↗
            </Link>

            <Link to="/contact" className="gallery-footer-secondary">
              Talk to our team →
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom footer */}
      <div className="gallery-footer-bottom">
        <p>
          © {new Date().getFullYear()} Athiravan Scale. All rights reserved.
        </p>

        <div>
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <p>Made with precision in Tamil Nadu.</p>
      </div>
    </footer>
  );
}

export default GalleryFooter;
