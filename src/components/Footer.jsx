import { Col, Container, Row } from "react-bootstrap";

// TP1 Concept: Static layout component with structured footer columns and inline SVG icons
export default function Footer() {
  return (
    <footer id="contact" className="nm-footer mt-4">
      <Container>
        <Row className="g-4 pb-4 border-bottom border-light border-opacity-10">
          <Col md={4} id="about">
            <h3 className="nm-footer-heading">About us</h3>
            <p className="small mb-3" style={{ color: "rgba(255,255,255,0.72)" }}>
              Nova Market brings together everyday tech, modern wearables, and
              minimalist travel essentials crafted for reliability and style.
            </p>
          </Col>

          <Col sm={6} md={3}>
            <h3 className="nm-footer-heading">Contact</h3>
            <ul className="list-unstyled small mb-0">
              <li>
                <a href="mailto:support@novamarket.example" className="nm-footer-link">
                  support@novamarket.example
                </a>
              </li>
              <li>
                <span className="nm-footer-link">+216 75 000 123</span>
              </li>
              <li>
                <span className="nm-footer-link">Gabès, Tunisia</span>
              </li>
            </ul>
          </Col>

          <Col sm={6} md={2}>
            <h3 className="nm-footer-heading">FAQ</h3>
            <ul className="list-unstyled small mb-0">
              <li>
                <a href="#products" className="nm-footer-link">Shipping &amp; Delivery</a>
              </li>
              <li>
                <a href="#products" className="nm-footer-link">30-Day Returns</a>
              </li>
              <li>
                <a href="#categories" className="nm-footer-link">Warranty Policy</a>
              </li>
            </ul>
          </Col>

          <Col md={3}>
            <h3 className="nm-footer-heading">Follow Us</h3>
            <div className="d-flex gap-2">
              <a href="#home" className="nm-social-btn" aria-label="Nova Market Instagram">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a href="#home" className="nm-social-btn" aria-label="Nova Market X">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4l16 16M20 4L4 20" />
                </svg>
              </a>
              <a href="#home" className="nm-social-btn" aria-label="Nova Market LinkedIn">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M8 11v5M8 8v.01M12 16v-5c0-1.5 2-1.5 2 0v5M14 13c0-1.5 2-1.5 2 0v3" />
                </svg>
              </a>
            </div>
          </Col>
        </Row>

        <div className="pt-3 d-flex flex-wrap justify-content-between align-items-center gap-2 small">
          <span>© 2026 Nova Market. All rights reserved.</span>
          <span style={{ color: "rgba(255,255,255,0.58)" }}>
            TP1 · React Mini Store
          </span>
        </div>
      </Container>
    </footer>
  );
}
