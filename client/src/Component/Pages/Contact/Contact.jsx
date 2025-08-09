import React, { useState } from 'react';
import axios from 'axios';
import './Contact.css';
import contactUs from '../Contact/Contactus.png';  

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [responseMessage, setResponseMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:8080/api/contact', formData);
      setResponseMessage(response.data.message);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setTimeout(() => setResponseMessage(''), 3000);
    } catch (error) {
      setResponseMessage('Error sending message. Please try again.');
    }
  };

  return (
    <div className="contact">
      <h1 className="title">Contact Us</h1>

      <div className="contact-content">
        <div className="contact-form-container">
          <h2>Get In Touch</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />

            <label htmlFor="email">Email:</label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />

            <label htmlFor="phone">Phone:</label>
            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} required />

            <label htmlFor="message">Message:</label>
            <textarea id="message" name="message" value={formData.message} onChange={handleChange} rows={4} required />

            <button type="submit">Submit</button>
          </form>
          {responseMessage && <p className="response-message">{responseMessage}</p>}
        </div>
        <div className="caller-image">
          <img src={contactUs} alt="contact us" />
         
        </div>
      </div>
      <p>We are here to help you. Reach out for any inquiries.</p>
    </div>
  );
};

export default ContactForm;
