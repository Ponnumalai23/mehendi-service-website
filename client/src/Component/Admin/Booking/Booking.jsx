import React, { useState, useEffect } from "react";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { FaCheck, FaTimes } from "react-icons/fa";
import "./Booking.css";

const Booking = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    fetchBookings();
  }, []);

  // Fetch all bookings from backend
  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/bookings");
      console.log("Fetched Bookings:", res.data); // Debugging
      setBookings(res.data);
    } catch (error) {
      toast.error("Error fetching bookings");
    }
  };

  // Send notification using booked user ID
  const sendNotification = async (userId, message) => {
    console.log("Sending Notification with:", { userId, message }); // Debugging
    try {
      const res = await axios.post("http://localhost:8080/api/notifications", {
        userId,
        message,
      });
      console.log("Notification Response:", res.data); // Debugging
    } catch (error) {
      console.error("Error sending notification:", error.response ? error.response.data : error);
      toast.error("Error storing notification in backend");
    }
  };

  // Handle Accept Booking
  const handleAccept = async (id, userId) => {
    if (!userId) {
      toast.error("User ID is missing for this booking!");
      return;
    }

    try {
      await axios.put(`http://localhost:8080/api/bookings/${id}`, {
        status: "Accepted",
      });

      await sendNotification(userId, "Your booking has been confirmed! Thank you for choosing our service.");

      toast.success("Booking accepted");
      fetchBookings();
    } catch (error) {
      toast.error("Error accepting booking");
    }
  };

  // Handle Cancel Booking
  const handleCancel = async (id, userId) => {
    if (!userId) {
      toast.error("User ID is missing for this booking!");
      return;
    }

    try {
      await axios.put(`http://localhost:8080/api/bookings/${id}`, {
        status: "Cancelled",
      });

      await sendNotification(userId, "Sorry, your booking has been cancelled. Please contact support for further details.");

      toast.info("Booking cancelled");
      fetchBookings();
    } catch (error) {
      toast.error("Error cancelling booking");
    }
  };

  return (
    <div className="booking--container">
      <h2>Booking Management</h2>
      <ToastContainer position="top-right" autoClose={3000} />
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Service</th>
            <th>Date</th>
            <th>Time</th>
            <th>Location</th>
            <th>Artist</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking._id}>
              <td>{booking.name}</td>
              <td>{booking.email}</td>
              <td>{booking.phone}</td>
              <td>{booking.serviceName}</td>
              <td>{booking.date}</td>
              <td>{booking.time}</td>
              <td>{booking.location}</td>
              <td>{booking.artistpreference || "Any"}</td>
              <td>
                <FaCheck
                  className="icon accept"
                  onClick={() => handleAccept(booking._id, booking.userId)}
                  title="Accept Booking"
                />
                <FaTimes
                  className="icon cancel"
                  onClick={() => handleCancel(booking._id, booking.userId)}
                  title="Cancel Booking"
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Booking;
