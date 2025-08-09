import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./ClientTeam.css";

const ClientTeam = () => {
  const [artists, setArtists] = useState([]);

  useEffect(() => {
    fetchArtists();
  }, []);

  const fetchArtists = async () => {
    try {
      const res = await axios.get("http://localhost:8080/api/artists");
      setArtists(res.data);
    } catch (error) {
      console.error("Error fetching artists:", error);
    }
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
          <Link to={`/client-dashboard/artist/${artist._id}`} key={artist._id} className="team-card">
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
          </Link>
        ))}
      </div>
    </section>
  );
};

export default ClientTeam;
