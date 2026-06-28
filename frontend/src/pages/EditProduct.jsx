import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "../styles/addProduct.css";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  useEffect(() => {
    fetchProduct();
  }, []);

  const fetchProduct = async () => {
    try {
      const res = await API.get("/products");

      const product = res.data.find((p) => p._id === id);

      if (product) {
        setForm(product);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.put(`/products/${id}`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Product Updated Successfully");

      navigate("/admin");

    } catch (err) {
      console.log(err);
      alert("Unable to Update Product");
    }
  };

  return (
    <div className="add-product-page">
      <h1>Edit Product</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        />

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        />

        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          value={form.category}
          onChange={handleChange}
        />

        <input
          type="text"
          name="image"
          value={form.image}
          onChange={handleChange}
        />

        <input
          type="number"
          name="stock"
          value={form.stock}
          onChange={handleChange}
        />

        <button type="submit">
          Update Product
        </button>

      </form>
    </div>
  );
}

export default EditProduct;