import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Work.css";

const Work = () => {
  const [works, setWorks] = useState([]);

  useEffect(() => {
    fetchWorks();
  }, []);

  const fetchWorks = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/works");
      setWorks(res.data.slice(0, 5)); // Fetch only the first 5 items
    } catch (error) {
      console.error("Error fetching works:", error);
    }
  };

  return (
    <section className="work-section" id="work">
      <h2 className="work-title">Our Team Works</h2>
      <div className="work-container">
        <div className="work-content">
          <p className="work-text">
            Explore our portfolio of intricate, beautiful mehendi designs that <br /> will inspire your next celebration.
          </p>
        </div>
        <div className="work-gallery">
          {works.map((work) => (
            <div className="work-item" key={work._id}>
              <img
                src={`http://localhost:8080${work.imageUrl}`}
                alt={work.title}
                className="work-image"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
