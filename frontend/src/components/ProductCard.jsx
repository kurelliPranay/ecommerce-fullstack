import { Link } from "react-router-dom";
import "../styles/productCard.css";
import API from "../services/api";
import { toast } from "react-toastify";

function ProductCard({ product }) {

  const addToCart = async () => {

    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login first");
      return;
    }

    try {

      await API.post(
        "/cart",
        {
          productId: product._id,
          quantity: 1,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      toast.success("Added To Cart");

    } catch (err) {
      console.log(err);
      toast.error("Unable to add product");
    }
  };


  
  return (
    <div className="product-card">

      <Link
        to={`/product/${product._id}`}
        className="product-link"
      >
        <img
          src={product.image}
          alt={product.name}
        />

        <h2>{product.name}</h2>

        <div className="rating">
          ⭐⭐⭐⭐⭐
          <span>(4.8)</span>
        </div>

        <h3>₹ {product.price}</h3>

        <p className="delivery">
          Free Delivery
        </p>

      </Link>

      <button onClick={addToCart}>
        Add To Cart
      </button>

    </div>
  );
}

export default ProductCard;