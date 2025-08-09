import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Team.css";

const Team = () => {
  const [artists, setArtists] = useState([]);

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = async () => {
    const res = await axios.get("http://localhost:8080/api/artists");
    setArtists(res.data);
  };

  return (
    <section className="team-section" id="team">
      <h2 className="team-title">Meet Our Team</h2>
      <p className="team-text">
        Our team of expert Mehndi artists is the heart and soul of Mehndi Magic. <br /> 
        We are proud to have a dedicated, passionate, and committed team that <br />
        strives for excellence in every design.
      </p>

      <div className="team-profile">
        {artists.map((artist) => (
          <div className="team-card" key={artist._id}>
            <div className="view-icon">👁</div>
            <div className="experience">{artist.experience} years +</div>
            <img 
                src={`http://localhost:8080/uploads/${artist.image}`} 
                alt={artist.name} 
                className="artist-image"
              />
            <h3>{artist.name}</h3>
            <div className="role">{artist.skill}</div>
            <p className="details">{artist.description}</p>
             
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
