import React, { useState, useEffect, useCallback } from "react";
import axios from "axios";
import "./Notifications.css";

const Notifications = () => {
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(null);

  const userId = localStorage.getItem("userId");

  const fetchUserDetails = useCallback(async () => {
    if (!userId) return;
    try {
      const response = await axios.get(`http://localhost:8080/api/user/${userId}`);
      setUser(response.data);
    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  }, [userId]);

  const fetchNotifications = useCallback(async () => {
    if (!userId) return;
    try {
      const res = await axios.get(`http://localhost:8080/api/notifications/${userId}`);
      setNotifications(res.data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  }, [userId]);

  useEffect(() => {
    fetchUserDetails();
    fetchNotifications();
  }, [fetchUserDetails, fetchNotifications]);

  const handleMarkAsRead = async (notificationId) => {
    try {
      await axios.put(`http://localhost:8080/api/notifications/read/${notificationId}`);
      setNotifications((prevNotifications) =>
        prevNotifications.filter((notification) => notification._id !== notificationId)
      );
    } catch (error) {
      console.error("Error marking notification as read:", error);
    }
  };

  return (
    <div className="notifications-container">
      <h2>Notifications</h2>
      <h3>Welcome {user ? user.username : "Guest"}</h3>

      <h4>Recent Alerts</h4>
      <ul className="notifications-list">
        {notifications.length > 0 ? (
          notifications.map((notification) => (
            <li key={notification._id} className="notification-item">
              {notification.message}
              <button className="read-button" onClick={() => handleMarkAsRead(notification._id)}>
                Mark as Read
              </button>
            </li>
          ))
        ) : (
          <p className="no-notifications">No notifications found.</p>
        )}
      </ul>
    </div>
  );
};

export default Notifications;
