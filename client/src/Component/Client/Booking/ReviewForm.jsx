import React, { useState } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ReviewForm = ({ userId, username }) => {
    const [rating, setRating] = useState(5);
    const [reviewText, setReviewText] = useState("");

    const handleReviewSubmit = async (e) => {
        e.preventDefault();

        if (!userId || !username || !reviewText) {
            toast.error("All fields are required.");
            return;
        }

        const reviewData = { userId, username, rating: Number(rating), reviewText };

        try {
            await axios.post("http://localhost:8080/api/reviews", reviewData, {
                headers: { "Content-Type": "application/json" },
            });

            toast.success("Review submitted successfully!");
            setRating(5);
            setReviewText("");
        } catch (error) {
            console.error("Error submitting review:", error.response?.data || error.message);
            toast.error("Error submitting review");
        }
    };

    return (
        <div>
            <h3>Submit a Review</h3>
            <ToastContainer />
            <form onSubmit={handleReviewSubmit}>
                <label>Username:</label>
                <input type="text" value={username} readOnly />

                <label>Rating:</label>
                <select value={rating} onChange={(e) => setRating(e.target.value)}>
                    {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                            {num} Stars
                        </option>
                    ))}
                </select>

                <label>Comment:</label>
                <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} required />

                <button type="submit">Submit Review</button>
            </form>
        </div>
    );
};

export default ReviewForm;
