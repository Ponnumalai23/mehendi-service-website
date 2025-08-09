import React, { useState, useEffect } from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import "../ClientNavbar/ClientNavbar.css";
import logo from './Images/logo.png';
import userProfile from './Images/userprofile.png';
import notificationIcon from './Images/notification.png';

const ClientNavbar = () => {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);  
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const location = useLocation();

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
        setDropdownOpen((prev) => !prev);
    };

    const handleLogout = () => {
        localStorage.removeItem("userId");
        navigate("/");
    };

    const isDashboardHome = location.pathname === "/client-dashboard";

    return (
        <div className='clientnavbar'>
            <div className='navbar-logo' onClick={() => navigate("/client-dashboard")}>
                <img src={logo} alt="logo" />
                <span className='navbar-title'>Mehendi Magic</span>
            </div>

            <ul className='clientnavbar-list'>
                {isDashboardHome ? (
                    <>
                        <li><ScrollLink to="home" spy={true} smooth={true} offset={-70} duration={500}>Home</ScrollLink></li>
                        <li><ScrollLink to="category" spy={true} smooth={true} offset={-70} duration={500}>Category</ScrollLink></li>
                        <li><ScrollLink to="about" spy={true} smooth={true} offset={-70} duration={500}>About Us</ScrollLink></li>
                        <li><ScrollLink to="team" spy={true} smooth={true} offset={-70} duration={500}>Our Team</ScrollLink></li>
                        <li><ScrollLink to="clientgallery" spy={true} smooth={true} offset={-70} duration={500}>Our Gallery</ScrollLink></li>
                        <li><ScrollLink to="Book" spy={true} smooth={true} offset={-70} duration={500}>Book Us</ScrollLink></li>
                        <li><ScrollLink to="contactform" spy={true} smooth={true} offset={-70} duration={500}>Contact Us</ScrollLink></li>
                    </>
                ) : (
                    <>
                        <li onClick={() => navigate("/client-dashboard")}>Home</li>
                        <li onClick={() => navigate("/client-dashboard/category")}>Category</li>
                        <li onClick={() => navigate("/client-dashboard/clientabout")}>About Us</li>
                        <li onClick={() => navigate("/client-dashboard/clientteam")}>Our Team</li>
                        <li onClick={() => navigate("/client-dashboard/clientgallery")}>Our Gallery</li>
                        <li onClick={() => navigate("/client-dashboard/booking")}>Book Us</li>
                        <li onClick={() => navigate("/client-dashboard/contact")}>Contact Us</li>
                    </>
                )}
            </ul>

            <div className='navbar-right'>
                {/* Notification Button with Count */}
                <div className='notification-container' onClick={() => navigate("/client-dashboard/notifications")}>
                    <img src={notificationIcon} alt="Notifications" className='notification-icon' />
                    {notifications.length > 0 && (
                        <span className='notification-count'>{notifications.length}</span>
                    )}
                </div>

                {/* User Profile Dropdown */}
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
        </div>
    );
};

export default ClientNavbar;
