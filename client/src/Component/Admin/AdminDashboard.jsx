import React, { useState, useEffect } from "react";
import { Outlet, Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { FaHome, FaLayerGroup, FaConciergeBell, FaCalendarCheck, FaUsers, FaUserTie, FaBriefcase, FaPlay, FaImages, FaStar, FaMoneyBill, FaBell } from "react-icons/fa";
import "./AdminDashboard.css";
import userProfile from './Images/userprofile.png';
import notificationIcon from './Images/notification.png';
import logo from "../Images/logo.png";
import axios from 'axios';
const Admindashboard = () => {
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [user, setUser] = useState(null);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    if (userId) {
      fetchUserDetails(userId);
      fetchNotifications(userId);
    }
  }, [userId]);

  const fetchUserDetails = async (userId) => {
    try {
      const response = await axios.get(`http://localhost:8080/api/user/${userId}`);
      setUser(response.data);
    } catch (error) {
      console.error("Error fetching user details:", error);
    }
  };

  const fetchNotifications = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/notifications/${userId}`);
      setNotifications(res.data);
    } catch (error) {
      console.error("Error fetching notifications:", error);
    }
  };

  const toggleDropdown = () => {
    setDropdownOpen(!dropdownOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("userId");
    navigate("/");
  };

  const toggleNotifications = () => {
    setNotificationOpen(!notificationOpen);
  };

  return (
    <div className="admin-dashboard">
      {/* Header */}
      <header className="admin-header">
        <div className="header-left">
          <img src={logo} alt="Logo" className="Logo" />
          <h1 className="name">Mehendi Magic</h1>
        </div>
        <div className="navbar-right">

          <div className="notification-container" onClick={toggleNotifications}>
            <img src={notificationIcon} alt="Notifications" className="notification-icon" />
            {notificationOpen && (
              <div className="notification-dropdown">
                <ul>
                  <li>No Notifications</li>
                </ul>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className='profile-container' onClick={toggleDropdown}>
            <img src={userProfile} alt="User Profile" className='profile-icon' />
            {dropdownOpen && (
              <div className='dropdown-menu'>
                <ul>
                  <li>Welcome {user && user.username ? user.username : "Guest"}</li>
                  <li>WishList</li>
                  <li onClick={handleLogout} style={{ cursor: "pointer" }}>Logout</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <aside className="sidebar">
        <nav className="nav-menu">
          <ul>
            <li><Link to="/admin-dashboard/adminhome"><FaHome /> Home</Link></li>
            <li><Link to="/admin-dashboard/categorys"><FaLayerGroup /> Category</Link></li>
            <li><Link to="/admin-dashboard/service"><FaConciergeBell /> Service</Link></li>
            <li><Link to="/admin-dashboard/booking"><FaCalendarCheck /> Bookings</Link></li>
            <li><Link to="/admin-dashboard/user"><FaUsers /> User</Link></li>
            <li><Link to="/admin-dashboard/artist"><FaUserTie /> Artist</Link></li>
            <li><Link to="/admin-dashboard/addwork"><FaBriefcase /> Our Works</Link></li>
            <li><Link to="/admin-dashboard/trynow"><FaPlay /> Try Now</Link></li>
            <li><Link to="/admin-dashboard/gallery"><FaImages /> Gallery</Link></li>
            <li><Link to="/admin-dashboard/reviews"><FaStar /> Reviews</Link></li>
           {/*  <li><Link to="/admin-dashboard/payment"><FaMoneyBill /> Payments</Link></li>
            <li><Link to="/admin-dashboard/notification"><FaBell /> Notification</Link></li> */}
          </ul>
        </nav>
      </aside>

      <main className="content-area">
        <Outlet />
      </main>
    </div>
  );
};

export default Admindashboard;
