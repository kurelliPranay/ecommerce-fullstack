import "../styles/hero.css";

function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
        <h1>Big Summer Sale</h1>

        <p>
          Up to 70% OFF on Mobiles, Laptops, Watches & Accessories
        </p>

        <button
          onClick={() => (window.location.href = "/products")}
        >
          Shop Now
        </button>
      </div>
    </div>
  );
}

export default Hero;