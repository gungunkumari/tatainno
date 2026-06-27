import { useState } from "react";
import axios from "axios";

function SupplierForm({ refreshDashboard }) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    supplier_name: "",
    category: "",
    country: "",
    credit_score: "",
    quality_rating: "",
    payment_delay: "",
    delivery_delay: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      await axios.post(
        "http://127.0.0.1:8000/suppliers/",
        {
          ...formData,
          credit_score: Number(formData.credit_score),
          quality_rating: Number(formData.quality_rating),
          payment_delay: Number(formData.payment_delay),
          delivery_delay: Number(formData.delivery_delay)
        }
      );

      alert("Supplier Added Successfully!");

      setFormData({
        supplier_name: "",
        category: "",
        country: "",
        credit_score: "",
        quality_rating: "",
        payment_delay: "",
        delivery_delay: ""
      });

      if (refreshDashboard) {
        refreshDashboard();
      }

    } catch (error) {
      console.error(error);
      alert("Error Adding Supplier");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h2>Add Supplier</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="supplier_name"
          placeholder="Supplier Name"
          value={formData.supplier_name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="country"
          placeholder="Country"
          value={formData.country}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          min="0"
          max="100"
          name="credit_score"
          placeholder="Credit Score (0-100)"
          value={formData.credit_score}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          min="0"
          max="100"
          name="quality_rating"
          placeholder="Quality Rating (0-100)"
          value={formData.quality_rating}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          min="0"
          name="payment_delay"
          placeholder="Payment Delay (days)"
          value={formData.payment_delay}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          min="0"
          name="delivery_delay"
          placeholder="Delivery Delay (days)"
          value={formData.delivery_delay}
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Adding Supplier..." : "Add Supplier"}
        </button>
      </form>
    </div>
  );
}

export default SupplierForm;