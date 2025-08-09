import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom"; // Import useNavigate
import axios from "axios";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import "./CategoryDetail.css";

const CategoryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate(); // Initialize navigate
  const [service, setService] = useState(null);
  const [otherServices, setOtherServices] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetchService(id);
  }, [id]);

  const fetchService = async (serviceId) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/services/${serviceId}`);
      setService(res.data);

      const otherRes = await axios.get("http://localhost:8080/api/services");
      setOtherServices(otherRes.data.filter(item => item._id !== serviceId));
    } catch (error) {
      console.error("Error fetching service details:", error);
    }
  };

  const toggleWishlist = (serviceId) => {
    setWishlist(prevWishlist =>
      prevWishlist.includes(serviceId)
        ? prevWishlist.filter(id => id !== serviceId)
        : [...prevWishlist, serviceId]
    );
  };

  const handleBookNow = () => {
    navigate(`/client-dashboard/booking`, { state: { service } }); // Navigate to booking form with state
  };

  if (!service) return <p>Loading...</p>;

  return (
    <div className="service-detail-container">
      <div className="service-detail">
        <img src={`http://localhost:8080/uploads/${service.image}`} alt={service.name} className="service-image"/>
        
        <div className="service-info">
          <div className="wishlist-icon" onClick={() => toggleWishlist(service._id)}>
            {wishlist.includes(service._id) ? <FaHeart color="red" /> : <FaRegHeart />}
          </div>
          <h2>{service.name}</h2>
          <p className="service-description">{service.description}</p>
          <p className="service-price">Price: ₹{service.price}</p>
          <button className="book-now" onClick={handleBookNow}>Book Now</button>
        </div>
      </div>

      <h3 className="other-service-title">Other Services</h3>
      <div className="other-services">
        {otherServices.map(item => (
          <div 
            key={item._id} 
            className="other-service" 
            onClick={() => fetchService(item._id)} 
            style={{ cursor: "pointer" }}
          >
            <div className="wishlist-icon-top-right" onClick={(e) => { e.stopPropagation(); toggleWishlist(item._id); }}>
              {wishlist.includes(item._id) ? <FaHeart color="red" /> : <FaRegHeart />}
            </div>
            <img src={`http://localhost:8080/uploads/${item.image}`} alt={item.name} />
            <h4>{item.name}</h4>
            <p className="other-service-price">₹{item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryDetail;
