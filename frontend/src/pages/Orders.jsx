import { useEffect, useState } from "react";
import API from "../services/api";
import "../styles/orders.css";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/orders", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setOrders(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  if (orders.length === 0) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        No Orders Found
      </h2>
    );
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>

      {orders.map((order) => (
        <div className="order-card" key={order._id}>
          <h3>Order ID</h3>
          <p>{order._id}</p>

          <h4>Status</h4>
          <p>{order.status}</p>

          <h4>Total Amount</h4>
          <p>₹ {order.totalPrice}</p>

          <h4>Products</h4>

          {order.items.map((item) => (
            <div className="order-item" key={item.product._id}>
              <img
                src={item.product.image}
                alt={item.product.name}
              />

              <div>
                <h4>{item.product.name}</h4>
                <p>₹ {item.product.price}</p>
                <p>Quantity : {item.quantity}</p>
              </div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Orders;