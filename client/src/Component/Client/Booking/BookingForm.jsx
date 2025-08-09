import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import Modal from "react-modal";
import "react-toastify/dist/ReactToastify.css";
import ReviewForm from "./ReviewForm"; // Import Review Form
import "./BokkingForm.css";

Modal.setAppElement("#root");

const BookingForm = () => {
  const location = useLocation();
  const service = location.state?.service;
  const loggedInUserId = localStorage.getItem("userId");

  const [artists, setArtists] = useState([]);
  const [services, setServices] = useState([]);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [username, setUsername] = useState(localStorage.getItem("username") || "");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    location: "",
    serviceName: service?.name || "",
    price: service?.price || "",
    artistpreference: "",
    image: service?.image || "",
    userId: loggedInUserId || "",
  });

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/artists");
        setArtists(res.data);
      } catch (error) {
        toast.error("Error fetching artists");
      }
    };
    fetchArtists();
  }, []);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/services");
        setServices(res.data);
      } catch (error) {
        toast.error("Error fetching services");
      }
    };
    fetchServices();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!loggedInUserId) {
      toast.error("Please log in to book a service.");
      return;
    }

    try {
      const updatedData = { ...formData, userId: loggedInUserId };

      await axios.post("http://localhost:8080/api/bookings", updatedData);
      toast.success("Booking Confirmed!");

      // Store username in localStorage
      localStorage.setItem("username", formData.name);
      setUsername(formData.name); // Update state

      setIsReviewModalOpen(true);

      setFormData((prev) => ({
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        location: "",
        serviceName: "",
        price: "",
        artistpreference: "",
        image: "",
        userId: prev.userId, // Retain userId
      }));
    } catch (error) {
      toast.error("Booking failed. Try again.");
    }
  };

  return (
    <div className="booking-container">
      <h2>Booking Form</h2>
      <ToastContainer position="top-right" autoClose={3000} />

      <form onSubmit={handleSubmit}>
        <label>Service Name:</label>
        <select name="serviceName" value={formData.serviceName} onChange={handleChange}>
          <option value="">Select a Service</option>
          {services.map((srv) => (
            <option key={srv._id} value={srv.name}>
              {srv.name}
            </option>
          ))}
        </select>

        <label>Price:</label>
        <input type="text" name="price" value={`₹${formData.price}`} readOnly />

        {formData.image && (
          <div>
            <label>Service Image:</label>
            <img src={`http://localhost:8080/uploads/${formData.image}`} alt={formData.serviceName} width="200" />
          </div>
        )}

        <label>Full Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} required />

        <label>Email Address:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} required />

        <label>Contact Number:</label>
        <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />

        <label>Booking Date:</label>
        <input type="date" name="date" value={formData.date} onChange={handleChange} required />

        <label>Preferred Time:</label>
        <input type="time" name="time" value={formData.time} onChange={handleChange} required />

        <label>Address/Location:</label>
        <textarea name="location" value={formData.location} onChange={handleChange} required />

        <label>Preferred Mehndi Artist:</label>
        <select name="artistpreference" value={formData.artistpreference} onChange={handleChange}>
          <option value="">Select Artist</option>
          {artists.map((artist) => (
            <option key={artist._id} value={artist.name}>
              {artist.name}
            </option>
          ))}
        </select>

        <button type="submit">Confirm Booking</button>
      </form>

      {/* Review Form Modal */}
      <Modal isOpen={isReviewModalOpen} onRequestClose={() => setIsReviewModalOpen(false)} className="review-modal">
        <button className="close-modal" onClick={() => setIsReviewModalOpen(false)}>X</button>
        <ReviewForm userId={loggedInUserId} username={username} />
      </Modal>
    </div>
  );
};

export default BookingForm;
