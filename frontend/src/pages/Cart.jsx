import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "../styles/cart.css";

function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const navigate = useNavigate();

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/cart", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCart(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const updateQuantity = async (productId, quantity) => {
    if (quantity < 1) return;

    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/cart/${productId}`,
        { quantity },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  const removeItem = async (productId) => {
    try {
      const token = localStorage.getItem("token");

      await API.delete(`/cart/${productId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchCart();
    } catch (err) {
      console.log(err);
    }
  };

  const checkout = async () => {
    try {
      const token = localStorage.getItem("token");

      await API.post(
        "/orders",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order Placed Successfully");

      navigate("/orders");
    } catch (err) {
      console.log(err);
      alert("Unable to Place Order");
    }
  };

  const totalPrice = cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <div className="cart-page">
      <h1>Shopping Cart</h1>

      {cart.items.length === 0 ? (
        <h2>Your Cart is Empty</h2>
      ) : (
        <div className="cart-container">
          <div className="cart-left">
            {cart.items.map((item) => (
              <div className="cart-item" key={item.product._id}>
                <img
                  src={item.product.image}
                  alt={item.product.name}
                />

                <div className="cart-details">
                  <h2>{item.product.name}</h2>

                  <p>₹ {item.product.price}</p>

                  <div className="qty-box">
                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product._id,
                          item.quantity - 1
                        )
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        updateQuantity(
                          item.product._id,
                          item.quantity + 1
                        )
                      }
                    >
                      +
                    </button>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeItem(item.product._id)
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Items</span>
              <span>₹ {totalPrice}</span>
            </div>

            <div className="summary-row">
              <span>Delivery</span>
              <span style={{ color: "green" }}>
                FREE
              </span>
            </div>

            <hr />

            <div className="summary-row total">
              <span>Grand Total</span>
              <span>₹ {totalPrice}</span>
            </div>

            <button
              className="checkout-btn"
              onClick={checkout}
            >
              Proceed To Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;