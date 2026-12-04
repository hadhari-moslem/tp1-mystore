import { Carousel, Container } from "react-bootstrap";

const FALLBACK_SLIDE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 500'%3E%3Crect width='1200' height='500' fill='%230F2747'/%3E%3C/svg%3E";

// TP1 Concept: Rendering an array of slides with .map() inside React-Bootstrap Carousel
export default function HeroCarousel({ slides }) {
  return (
    <section id="home" className="pt-3 pt-md-4">
      <Container>
        <div className="nm-carousel-wrap">
          <Carousel fade interval={4500} pause="hover">
            {slides.map((slide) => (
              <Carousel.Item key={slide.id}>
                <div className="nm-slide">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    loading="lazy"
                    className="nm-slide-img"
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_SLIDE;
                    }}
                  />
                  <div className="nm-slide-overlay">
                    <div className="nm-slide-content">
                      <span className="nm-slide-badge">{slide.badge}</span>
                      <h1 className="nm-slide-title">{slide.title}</h1>
                      <p className="nm-slide-subtitle">{slide.subtitle}</p>
                      <a href={slide.target} className="nm-shop-btn">
                        {slide.cta}
                      </a>
                    </div>
                  </div>
                </div>
              </Carousel.Item>
            ))}
          </Carousel>
        </div>
      </Container>
    </section>
  );
}
