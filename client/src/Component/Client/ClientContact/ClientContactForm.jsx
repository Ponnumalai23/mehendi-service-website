import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./ClientContactForm.css";
import contactus from './Contact us.png';
const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/inquiries", formData);
      toast.success("Submitted Successfully!");
      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (error) {
      toast.error("Failed to submit inquiry. Try again.");
    }
  };

  return (
    <section className="section" id="contactform">
       <h2 className="contact-title">Mehendi Service Inquiry</h2>
    <div className="contact-form-container">
      
      <div className="image-container">
        <img src={ contactus} alt="Mehendi Service" />
      </div>

      <div className="form-container">
       
        <ToastContainer position="top-right" autoClose={3000} />
        <form onSubmit={handleSubmit} className="contactform">
          <label>Full Name:</label>
          <input type="text" name="name" value={formData.name} onChange={handleChange} required />

          <label>Email Address:</label>
          <input type="email" name="email" value={formData.email} onChange={handleChange} required />

          <label>Contact Number:</label>
          <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />

          <label>Message:</label>
          <textarea name="message" value={formData.message} onChange={handleChange} required />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
    </section>
  );
};

export default ContactForm;
