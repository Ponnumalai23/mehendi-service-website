import React, { useState, useEffect } from "react";
import axios from "axios";
 

const Notification = () => {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/notifications");
      setNotifications(res.data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  return (
    <div className="notification-container">
      <h3>Notifications</h3>
      <ul>
        {notifications.length > 0 ? (
          notifications.map((notification, index) => (
            <li key={index}>{notification.message}</li>
          ))
        ) : (
          <p>No notifications available</p>
        )}
      </ul>
    </div>
  );
};

export default Notification;
