import React from 'react';
import { Link as ScrollLink } from 'react-scroll';
import { Link as RouterLink } from 'react-router-dom';
import "../Navbar/Navbar.css";
import logo from '../Images/logo.png';

const Navbar = () => {
  return (
    <div className='navbar'>
      <div className='navbar-logo'>
        <img src={logo} alt="logo" />
        <span className='navbar-title'>Mehendi Magic</span>
      </div>
      <ul className='navbar-list'>
        
        <li>
          <ScrollLink to="home" spy={true} smooth={true} offset={-70} duration={500}>
            Home
          </ScrollLink>
        </li>
        <li>
          <ScrollLink to="clientcategory" spy={true} smooth={true} offset={-70} duration={500}>
            Category
          </ScrollLink>
        </li>
        <li>
          <ScrollLink to="about" spy={true} smooth={true} offset={-70} duration={500}>
            About Us
          </ScrollLink>
        </li>
        <li>
          <ScrollLink to="team" spy={true} smooth={true} offset={-70} duration={500}>
            Our Team
          </ScrollLink>
        </li>
        <li>
          <ScrollLink to="work" spy={true} smooth={true} offset={-70} duration={500}>
            Our Gallery
          </ScrollLink>
        </li>
        <li>
          <ScrollLink to="Book" spy={true} smooth={true} offset={-70} duration={500}>
            Book Us
          </ScrollLink>
        </li>
        <li>
          <ScrollLink to="contact" spy={true} smooth={true} offset={-70} duration={500}>
            Contact-Us
          </ScrollLink>
        </li>
        <li>
          <RouterLink to="/login" >
            Login
          </RouterLink>
           
        </li>
      </ul>
    </div>
  );
}

export default Navbar;
