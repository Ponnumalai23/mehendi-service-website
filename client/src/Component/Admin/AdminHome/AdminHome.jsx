import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  FaCalendarCheck,
  FaUserCheck,
  FaUsers,
  FaLayerGroup,
} from "react-icons/fa";
import "./AdminHome.css";

const AdminHome = () => {
  const [totalBookings, setTotalBookings] = useState(null);
  const [registeredArtists, setRegisteredArtists] = useState(null);
  const [totalCustomers, setTotalCustomers] = useState(null);
  const [categoryCount, setCategoryCount] = useState(null);
  const [recentBookings, setRecentBookings] = useState([]);
  const [artists, setArtists] = useState([]);
  const [loading, setLoading] = useState(true);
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

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookingsRes, artistsRes, customersRes, categoriesRes] = await Promise.all([
          fetch("http://localhost:8080/api/bookings"),
          fetch("http://localhost:8080/api/artists"),
          fetch("http://127.0.0.1:8080/api/register/total-users"),
          fetch("http://localhost:8080/api/categories"),
        ]);

        const bookingsData = await bookingsRes.json();
        setTotalBookings(bookingsData.length);
        setRecentBookings(bookingsData.slice(-3).reverse());

        const artistsData = await artistsRes.json();
        setRegisteredArtists(artistsData.length);

        const customersData = await customersRes.json();
        setTotalCustomers(customersData.totalUsers);

        const categoriesData = await categoriesRes.json();
        setCategoryCount(categoriesData.length);

        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    const fetchArtists = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/artists");
        const latestThree = res.data.slice(-3).reverse();
        setArtists(latestThree);
      } catch (err) {
        console.error("Error fetching artists:", err);
      }
    };

    fetchData();
    fetchArtists();
  }, []);

  return (
    <div className="admin-home">
      <h2>Dashboard Overview</h2>

      {loading ? (
        <p className="loading-text">Loading...</p>
      ) : (
        <div className="dashboard-sections">
          <Link to="/admin-dashboard/booking" className="card-title-link">
            <div className="dashboard-card blue">
              <div className="card-icon"><FaCalendarCheck /></div>
              <div className="card-info">
                <h3>Total Bookings</h3>
                <p>{totalBookings}</p>
              </div>
            </div>
          </Link>

          <Link to="/admin-dashboard/artist" className="card-title-link">
            <div className="dashboard-card green">
              <div className="card-icon"><FaUserCheck /></div>
              <div className="card-info">
                <h3>Registered Artists</h3>
                <p>{registeredArtists}</p>
              </div>
            </div>
          </Link>

          <Link to="/admin-dashboard/user" className="card-title-link">
            <div className="dashboard-card yellow">
              <div className="card-icon"><FaUsers /></div>
              <div className="card-info">
                <h3>Total Customers</h3>
                <p>{totalCustomers}</p>
              </div>
            </div>
          </Link>

          <Link to="/admin-dashboard/categorys" className="card-title-link">
            <div className="dashboard-card purple">
              <div className="card-icon"><FaLayerGroup /></div>
              <div className="card-info">
                <h3>Category Counts</h3>
                <p>{categoryCount}</p>
              </div>
            </div>
          </Link>
        </div>
      )}

      {/* ✅ Top Section with 30% & 70% split */}
      <div className="top-section">
        <div className="recent-bookings-box">
          <h3>Recent Bookings</h3>
          {recentBookings.length === 0 ? (
            <p>No bookings found</p>
          ) : (
            recentBookings.map((booking, index) => (
              <div key={index} className="recent-booking-item">
                <strong>{booking.name}</strong>&nbsp;booked&nbsp;
                <em>{booking.serviceName}</em>&nbsp;on&nbsp;
                {new Date(booking.date).toLocaleDateString()}
              </div>

            ))
          )}
          <Link to="/admin-dashboard/booking" className="view-link">
            View All Bookings
          </Link>
        </div>


        <div className="artist-card1">
          <h3 className="team-title">Top Rated Artists</h3>
          <div className="team-profile1">
            {artists.length === 0 ? (
              <p>No artist data available</p>
            ) : (
              artists.map((artist) => (
                <Link
                  to={`/client-dashboard/artist/${artist._id}`}
                  key={artist._id}
                  className="team-card1"
                >
                  
                  <div className="experience">{artist.experience} years +</div>
                  <img
                    src={`http://localhost:8080/uploads/${artist.image}`}
                    alt={artist.name}
                    className="artist-image"
                  />
                  <h3>{artist.name}</h3>
                  <div className="role">{artist.skill}</div>
                  <p className="details">{artist.description}</p>
                </Link>
              ))
            )}
          </div>
          <Link to="/admin-dashboard/artist" className="view-link">
            View All Artists
          </Link>
        </div>

      </div>


      <div className="bottom-section">
        <div className="bottom-card">
          <h3>Customer Reviews</h3>
          <p>
            Monitor customer feedback to improve services and ensure client satisfaction.
          </p>

          <div className="reviews-container">
            {reviews.slice(0, 4).map((review, index) => (
              <div key={index} className="review-card">
                <h4>{review.username || "Anonymous"}</h4>
                <p><strong>"{review.reviewText}"</strong></p>

                <small>
                <span style={{ color: "#000", fontWeight: "bold" }}>Rating:</span>{" "} {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
                </small>

              </div>
            ))}
          </div>

          <Link to="/admin-dashboard/feedback" className="view-link">
            View Feedback
          </Link>
        </div>
      </div>
    </div>

  );
};

export default AdminHome;
