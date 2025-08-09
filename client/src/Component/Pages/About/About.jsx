import React from "react";
import "./About.css";
import about from './about.jpg';
import about1 from './about1.jpg';
import about2 from './about2.jpg';
const About = () => {
  return (
    <section className="about-section" id="about">
     
      <h2 className="about-title">About Us</h2>
    

      <div className="about-container">
        <div className="about-content">
          <p className="about-text">
            Founded by <strong>####</strong> <br />a passionate mehndi enthusiast,<br /> Mehndi Magic aims
            to bridge the <br /> gap between tradition and technology. <br /> Our team of
            skilled designers and <br />developers strive to provide you with  <br />an
            unparalleled mehndi experience.
          </p>
          <a href="login" className="read-more">
            Read More →
          </a>
        </div>

        <div className="about-image-container">
          <img
            src= {about}
            alt="Mehndi Design"
            className="main-image"
          />
          <img
            src= {about1}
            alt="Small Mehndi"
            className="small-image small-image-top"
          />
          <img
            src={about2}
            alt="Small Mehndi 2"
            className="small-image small-image-bottom"
          />
        </div>
      </div>
    </section>
  );
};

export default About;
