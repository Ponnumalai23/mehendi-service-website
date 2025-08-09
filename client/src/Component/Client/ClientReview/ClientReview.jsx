import React, { useState, useEffect } from "react";
import axios from "axios";
import "./ClientReview.css";

const ClientReviews = () => {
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

  return (
    <div className="reviews-container">
      <h2 className="reviews-title">What Our Clients Say</h2>
      {reviews.length === 0 ? (
        <p className="no-reviews">No reviews available.</p>
      ) : (
        <div className="reviews-grid">
          {reviews.slice(0,3).map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-header">
                <div className="review-user">
                  <div className="avatar" aria-label="User Avatar">
                    {review.username?.charAt(0).toUpperCase() || "U"}
                  </div>
                  <h3 className="review-username">{review.username || "Unknown"}</h3>
                </div>
                <p className="review-rating">⭐ {review.rating || "N/A"}/5</p>
              </div>
              <p className="review-comment">
                "{review.reviewText?.trim() || "No review provided."}"
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ClientReviews;
