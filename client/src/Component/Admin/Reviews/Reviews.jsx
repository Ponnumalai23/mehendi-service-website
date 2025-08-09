import React, { useState, useEffect } from "react";
import axios from "axios";
import editIcon from "../Images/edit.png";
import viewIcon from "../Images/view.png";
import deleteIcon from "../Images/delete.png";
import "./Reviews.css";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/reviews");
        setReviews(res.data);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      }
    };
    fetchReviews();
  }, []);

  const handleEdit = (id) => {
    console.log("Edit review:", id);
  };

  const handleDelete = (id) => {
    console.log("Delete review:", id);
  };

  const handleView = (id) => {
    console.log("View review:", id);
  };

  return (
    <div className="reviews-container">
      <h2>Client Reviews</h2>
      <table className="reviews-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Username</th>
            <th>Rating</th>
            <th>Review</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review, index) => (
            <tr key={review._id}>
              <td>{index + 1}</td>
              <td>{review.username}</td>
              <td>⭐ {review.rating}/5</td>
              <td>{review.reviewText}</td>
              <td>
                <button className="icon-btn" onClick={() => handleEdit(review._id)}>
                  <img src={editIcon} alt="Edit" className="action-icon" />
                </button>
                <button className="icon-btn" onClick={() => handleView(review._id)}>
                  <img src={viewIcon} alt="View" className="action-icon" />
                </button>
                <button className="icon-btn" onClick={() => handleDelete(review._id)}>
                  <img src={deleteIcon} alt="Delete" className="action-icon" />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Reviews;
