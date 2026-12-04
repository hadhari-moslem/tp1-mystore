import { Container, Nav, Navbar } from "react-bootstrap";

// TP1 Concept: Functional component receiving cartCount and pop state via props
export default function NavBar({ cartCount, cartPop, onSearchClick }) {
  return (
    <Navbar expand="lg" sticky="top" className="nm-navbar">
      <Container>
        <Navbar.Brand href="#home" className="nm-brand">
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <rect width="32" height="32" rx="9" fill="#0F2747" />
            <path
              d="M9 12.5L16 8L23 12.5V20.5L16 25L9 20.5V12.5Z"
              stroke="#38BDF8"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <circle cx="16" cy="16.5" r="3" fill="#FF6B6B" />
          </svg>
          <span>Nova Market</span>
        </Navbar.Brand>

        <div className="d-flex align-items-center gap-2 order-lg-2">
          <button
            type="button"
            className="nm-icon-btn"
            aria-label="Jump to products search"
            onClick={onSearchClick}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
          </button>

          <a
            href="#products"
            className="nm-icon-btn text-decoration-none"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="17" cy="20" r="1.5" />
              <path d="M3 4h2l2.4 11.2a1 1 0 0 0 1 .8h9.6a1 1 0 0 0 1-.8L21 8H7" />
            </svg>
            <span
              className={`nm-cart-badge ${cartPop ? "nm-cart-badge--pop" : ""}`}
            >
              {cartCount}
            </span>
          </a>

          <Navbar.Toggle aria-controls="nova-nav" className="ms-1 border-0" />
        </div>

        <Navbar.Collapse id="nova-nav" className="order-lg-1">
          <Nav className="mx-auto my-2 my-lg-0">
            <Nav.Link href="#home" className="nm-nav-link">Home</Nav.Link>
            <Nav.Link href="#products" className="nm-nav-link">Products</Nav.Link>
            <Nav.Link href="#categories" className="nm-nav-link">Categories</Nav.Link>
            <Nav.Link href="#about" className="nm-nav-link">About</Nav.Link>
            <Nav.Link href="#contact" className="nm-nav-link">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
