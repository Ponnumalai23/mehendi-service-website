import React, { useState, useEffect } from "react";
import axios from "axios";
import "./service.css";
import edit from '../Images/edit.png';
import view from '../Images/view.png';
import Delete from '../Images/delete.png';
 

const Services = () => {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState({
    _id: "",
    name: "",
    category: "",
    price: "",
    description: "",
    image: null,
  });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchServices();
    fetchCategories();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/services");
      setServices(res.data);
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/categories");
      setCategories(res.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setForm({ ...form, image: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    Object.keys(form).forEach((key) => formData.append(key, form[key]));

    try {
      if (form._id) {
        await axios.put(`http://localhost:8080/api/services/${form._id}`, formData);
      } else {
        await axios.post("http://localhost:8080/api/services", formData);
      }
      fetchServices();
      setShowForm(false);
      setForm({ _id: "", name: "", category: "", price: "", description: "", image: null });
    } catch (error) {
      console.error("Error saving service:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/services/${id}`);
      fetchServices();
    } catch (error) {
      console.error("Error deleting service:", error);
    }
  };

  const handleEdit = (service) => {
    setForm({
      _id: service._id,
      name: service.name,
      category: service.category,
      price: service.price,
      description: service.description,
      image: service.image,
    });
    setShowForm(true);
  };

  const handleView = (service) => {
    alert(`Viewing service: ${service.name}\nDescription: ${service.description}`);
  };

  return (
    <div className="services-container">
      <h2>Manage Services</h2>

      <button className="add-service-btn" onClick={() => setShowForm(!showForm)}>
         {showForm ? "Close Form" : "Add Service"}
      </button>

      {showForm && (
        <form className={`service-form ${showForm ? "visible" : ""}`} onSubmit={handleSubmit}>
          <label htmlFor="name">Service Name</label>
          <input type="text" name="name" value={form.name} onChange={handleChange} required />

          <label htmlFor="category">Category</label>
          <select name="category" value={form.category} onChange={handleChange} required>
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <label htmlFor="price">Price (RS)</label>
          <input type="number" name="price" value={form.price} onChange={handleChange} required />

          <label htmlFor="description">Description</label>
          <textarea name="description" value={form.description} onChange={handleChange}></textarea>

          <label htmlFor="image">Upload Image</label>
          <input type="file" onChange={handleImageChange} required={!form._id} />

          <div className="service-buttons">
            <button className="submit" type="submit">
              {form._id ? "Update Service" : "Add Service"}
            </button>
          </div>
        </form>
      )}

      <table className="services-table">
        <thead>
          <tr>
            <th>Service Name</th>
            <th>Category</th>
            <th>Price (RS)</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {services.map((service) => (
            <tr key={service._id}>
              <td>{service.name}</td>
              <td>{service.category}</td>
              <td>{service.price}</td>
              <td>{service.description}</td>
              <td className="action-buttons" >
                <button className="icon-btn" onClick={() => handleView(service)}>
                    <img src={view} alt="View" />
                </button>
                <button className="icon-btn" onClick={() => handleEdit(service)}>
                  <img src={edit} alt="Edit" />
                </button>
                <button className="icon-btn" onClick={() => handleDelete(service._id)}>
                   <img src={Delete} alt="Delete" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Services;
