import { useState } from "react";
import { Col, Container, Row } from "react-bootstrap";
import "./App.css";
import NavBar from "./components/NavBar";
import HeroCarousel from "./components/HeroCarousel";
import ProductList from "./components/ProductList";
import Footer from "./components/Footer";
import { slides } from "./data/slides";
import { products } from "./data/products";

const CATEGORIES = [
  { name: "Audio", count: "2 items", icon: "🎧" },
  { name: "Wearables", count: "1 item", icon: "⌚" },
  { name: "Travel", count: "1 item", icon: "🎒" },
  { name: "Footwear", count: "1 item", icon: "👟" },
];

// TP1 Concept: Root App component managing cartCount state and passing props down
export default function App() {
  const [cartCount, setCartCount] = useState(0);
  const [cartPop, setCartPop] = useState(false);

  const handleAddToCart = () => {
    setCartCount((prev) => prev + 1);
    setCartPop(true);
    setTimeout(() => setCartPop(false), 340);
  };

  const handleSearchClick = () => {
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="d-flex flex-column min-vh-100">
      <NavBar
        cartCount={cartCount}
        cartPop={cartPop}
        onSearchClick={handleSearchClick}
      />

      <main className="flex-grow-1">
        <HeroCarousel slides={slides} />

        <section id="categories" className="pt-5">
          <Container>
            <Row className="g-3">
              {CATEGORIES.map((cat) => (
                <Col key={cat.name} xs={6} md={3}>
                  <div className="nm-category-pill d-flex align-items-center gap-3">
                    <span className="fs-3" aria-hidden="true">{cat.icon}</span>
                    <div>
                      <div className="fw-bold text-dark">{cat.name}</div>
                      <div className="small text-secondary">{cat.count}</div>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Container>
        </section>

        <ProductList products={products} onAddToCart={handleAddToCart} />
      </main>

      <Footer />
    </div>
  );
}
