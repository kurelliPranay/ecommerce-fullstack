import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-section">
          <h2>ShopEase</h2>
          <p>Your one-stop destination for online shopping.</p>
        </div>

        <div className="footer-section">
          <h3>Quick Links</h3>
          <p>Home</p>
          <p>Products</p>
          <p>Orders</p>
          <p>Cart</p>
        </div>

        <div className="footer-section">
          <h3>Contact</h3>
          <p>📧 support@shopease.com</p>
          <p>📞 +91 9876543210</p>
          <p>📍 Hyderabad, India</p>
        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 ShopEase. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;