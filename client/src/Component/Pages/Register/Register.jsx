import React, { useState } from 'react';
import axios from 'axios';
import './Register.css';   
import register from '../Register/Register.png';   
import { useNavigate } from 'react-router-dom';
const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const navigate = useNavigate();
  const [responseMessage, setResponseMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://127.0.0.1:8080/api/register', formData);
      setResponseMessage(response.data.message);
      
       setTimeout(() => setResponseMessage(navigate('/login') ), 3000);
      setFormData({ username: '', email: '', password: '' });
    } catch (error) {
      setResponseMessage('Registration failed. Please try again.');
      setTimeout(() => setResponseMessage(''), 3000);
    }
  };

  return (
    <div className="register-container">
      <div className="register-image">
        <img src={register} alt="Register" />
      </div>
      <div className="register-form">
        <h2>Register</h2>
        <form  className ="form" onSubmit={handleSubmit}>
          <label htmlFor="username">Username:</label>
          <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} required />

          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />

          <label htmlFor="password">Password:</label>
          <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required />

          <button type="submit">Register</button>
        </form>
        {responseMessage && <p>{responseMessage}</p>}
      </div>
    </div>
  );
};

export default Register;
