import { Col, Container, Row } from "react-bootstrap";
import ProductCard from "./ProductCard";

// TP1 Concept: List component mapping an array of products into responsive Grid columns
export default function ProductList({ products, onAddToCart }) {
  return (
    <section id="products" className="nm-section">
      <Container>
        <div className="d-flex flex-wrap align-items-end justify-content-between gap-2 mb-4">
          <div>
            <span className="nm-section-eyebrow">Curated Picks</span>
            <h2 className="nm-section-title mb-0">Featured Products</h2>
          </div>
          <span className="text-secondary small">
            {products.length} items ready to ship
          </span>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-5 bg-white rounded-4 border">
            <p className="mb-0 text-secondary">
              No products are available right now. Check back soon!
            </p>
          </div>
        ) : (
          <Row className="g-4">
            {products.map((product) => (
              <Col key={product.id} xs={12} sm={6} lg={4}>
                <ProductCard product={product} onAddToCart={onAddToCart} />
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </section>
  );
}
