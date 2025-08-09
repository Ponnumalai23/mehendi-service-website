import React, { useState, useEffect } from "react";
import "./ClientCategory.css";
import axios from "axios";
import { Link } from "react-router-dom";

const ClientCategory = () => {
  const [services, setServices] = useState([]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/services");
      setServices(res.data);
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  return (
    <section id="categories" className="categories">
      <h2 className="Category-title">Our Mehndi Categories</h2>
      <div className="category-container">
        <div className="category-list">
          {services.slice(0, 4).map((service) => (
            <div key={service._id} className="category">
              <img
                src={`http://localhost:8080/uploads/${service.image}`}
                alt={service.name}
                className="category-image"
              />
              <div className="category-info">
                <h3 className="categoryname">{service.name}</h3>
                <p className="category-price">Price: ₹{service.price}</p>
                <div className="actions">
                  <Link to={`/client-dashboard/categorydetail/${service._id}`} className="book-now">
                    Book Now
                  </Link>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientCategory;
