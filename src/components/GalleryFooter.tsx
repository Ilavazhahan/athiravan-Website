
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
  return (
    <footer className="gallery-footer">
      <div className="gallery-footer-cta">

        <div className="gallery-footer-visuals">
          {footerImages.map((image, index) => (
            <div
              className={`gallery-footer-image gallery-footer-image-${index + 1}`}
              key={image}
            >
              <img
                src={`/gallery-images/${image}`}
                alt="Athiravan weighing scale"
              />
            </div>
          ))}
        </div>

        <div className="gallery-footer-content">
          <p className="gallery-footer-eyebrow">SEEN THE ONE?</p>

          <h2>
            Get a quote
            <br />
            for <span>your counter.</span>
          </h2>

          <p className="gallery-footer-description">
            Found the right weighing solution?
            Let's make it yours. Get in touch with our team
            and we'll help you find the perfect fit.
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

      <div className="gallery-footer-bottom">
        <p>© {new Date().getFullYear()} Athiravan Scale. All rights reserved.</p>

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
