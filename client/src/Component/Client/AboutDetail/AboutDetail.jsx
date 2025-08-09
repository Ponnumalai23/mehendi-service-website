import React from "react";
import { Link } from "react-router-dom";
import "./AboutDetail.css";

const AboutDetail = () => {
  return (
    <section className="about-detail-section">
      <div className="about-detail-content">
        <h2 className="about-detail-title">Discover Mehndi Magic</h2>
        <p className="about-detail-text">
          Mehndi Magic was founded with a passion for bringing the beauty of henna artistry to people of all ages.
          Our talented artists specialize in intricate designs, blending traditional and modern styles.
        </p>
        <p className="about-detail-text">
          Whether it’s a wedding, festival, or a casual event, we strive to offer the best mehndi experience.
          Using high-quality, organic henna, our designs ensure a rich stain and long-lasting beauty.
        </p>
        <p className="about-detail-text">
          Our mission is to celebrate culture, creativity, and elegance through the art of mehndi.
          We believe in making every occasion special with artistic and personalized henna designs.
        </p>
      </div>

      <div className="about-detail-image-container">
        <img
          src="https://source.unsplash.com/800x400/?mehndi,henna"
          alt="Mehndi Design"
          className="about-detail-image"
        />
      </div>

      <div className="about-detail-footer">
        <Link to="/client-dashboard" className="back-link">← Back to Dashboard</Link>
      </div>
    </section>
  );
};

export default AboutDetail;
