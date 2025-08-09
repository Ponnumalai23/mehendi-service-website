import React, { useState, useEffect } from "react";
import Modal from "react-modal";

const FeedbackForm = ({ user }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
    rating: 0,
  });
  const [modalIsOpen, setModalIsOpen] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData((prevData) => ({
        ...prevData,
        name: user.name || "",
        email: user.email || "",
      }));
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleRating = (rating) => {
    setFormData({ ...formData, rating });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setModalIsOpen(true);
        setFormData({ name: user.name || "", email: user.email || "", feedback: "", rating: 0 });
      } else {
        alert("Failed to submit feedback");
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      alert("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="feedback-form" style={{ maxWidth: "400px", margin: "auto" }}>
      <h2>Client Feedback</h2>
      <form onSubmit={handleSubmit}>
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} readOnly />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} readOnly />

        <label>Feedback:</label>
        <textarea
          name="feedback"
          value={formData.feedback}
          onChange={handleChange}
          required
        ></textarea>

        <label>Rating:</label>
        <div className="rating">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              onClick={() => handleRating(star)}
              style={{ cursor: "pointer", color: formData.rating >= star ? "gold" : "gray" }}
            >
              ★
            </span>
          ))}
        </div>

        <button type="submit">Submit</button>
      </form>
      
      <Modal isOpen={modalIsOpen} onRequestClose={() => setModalIsOpen(false)} className="modal" overlayClassName="overlay">
        <h2>Thank You!</h2>
        <p>Your feedback has been submitted successfully.</p>
        <button onClick={() => setModalIsOpen(false)}>Close</button>
      </Modal>
    </div>
  );
};

export default FeedbackForm;
