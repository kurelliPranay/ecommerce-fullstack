import { useEffect, useState } from "react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";
import API from "../services/api";
import "../styles/home.css";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data.slice(0, 8));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <Hero />

      {/* Featured Products */}
      <section className="featured-section">
        <h2>🔥 Featured Products</h2>

        <div className="featured-grid">
          {products.slice(0, 4).map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="category-section">
        <h2>📱 Shop by Category</h2>

        <div className="category-grid">
          <div className="category-card">📱 Mobiles</div>
          <div className="category-card">💻 Laptops</div>
          <div className="category-card">⌚ Watches</div>
          <div className="category-card">🎧 Accessories</div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <h2>Why ShopEase?</h2>

        <div className="why-grid">
          <div className="why-card">
            🚚
            <h3>Free Delivery</h3>
            <p>Fast delivery across India.</p>
          </div>

          <div className="why-card">
            🔒
            <h3>Secure Payments</h3>
            <p>100% safe transactions.</p>
          </div>

          <div className="why-card">
            💬
            <h3>24/7 Support</h3>
            <p>Always here to help.</p>
          </div>

          <div className="why-card">
            🔄
            <h3>Easy Returns</h3>
            <p>Simple return policy.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;