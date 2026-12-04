import { Button, Card } from "react-bootstrap";

const FALLBACK_PRODUCT =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 160 160'%3E%3Ccircle cx='80' cy='80' r='64' fill='%232563EB' opacity='0.15'/%3E%3C/svg%3E";

// TP1 Concept: Reusable Card component receiving product object and callback via props
export default function ProductCard({ product, onAddToCart }) {
  return (
    <Card className="nm-product-card">
      {product.onSale && <span className="nm-sale-ribbon">Sale −20%</span>}

      <div className="nm-product-media">
        <div
          className="nm-pastel-circle"
          style={{ backgroundColor: product.pastelBg }}
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="nm-product-img"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_PRODUCT;
            }}
          />
        </div>
      </div>

      <Card.Body className="d-flex flex-column px-4 pb-4 pt-1">
        <span className="nm-product-category">{product.category}</span>
        <Card.Title as="h3" className="nm-product-title">
          {product.name}
        </Card.Title>
        <Card.Text className="nm-product-desc flex-grow-1">
          {product.description}
        </Card.Text>

        <div className="d-flex align-items-center justify-content-between mt-3 pt-2 border-top border-light-subtle">
          <div className="nm-price-row">
            <span className="nm-price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="nm-price-old">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <Button
            type="button"
            className="nm-add-btn"
            onClick={() => onAddToCart(product)}
          >
            Add to Cart
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}
