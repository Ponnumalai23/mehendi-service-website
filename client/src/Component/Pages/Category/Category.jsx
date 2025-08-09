import React, { useState, useEffect } from "react";
import "./Category.css";
import axios from "axios";

const Category = () => {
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
      <h2 className="Category-title">Categories</h2>
      <div className="category-container">
        <div className="category-list">
          {services.slice(0, 4).map((service) => (
            <div key={service._id} className="category">
              <img 
                src={`http://localhost:8080/uploads/${service.image}`} 
                alt={service.name} 
                className="category-image"
              />
               
                <h3 className="categoryname">{service.name}</h3>
                
                 
               
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
