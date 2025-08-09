import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import "./ArtistDetail.css";

const ArtistDetail = () => {
  const { id } = useParams();
  const [artist, setArtist] = useState(null);
  const [otherArtists, setOtherArtists] = useState([]);
  const [error, setError] = useState(null);
  const [galleryData, setGalleryData] = useState([]);

  useEffect(() => {
    fetchArtistDetails(id);
  }, [id]);

  const fetchArtistDetails = async (artistId) => {
    try {
      const res = await axios.get(`http://localhost:8080/api/artists/${artistId}`);
      setArtist(res.data);
      fetchOtherArtists(res.data._id);
      fetchGallery(res.data.name);
    } catch (error) {
      console.error("Error fetching artist details:", error);
      setError("Artist not found or an error occurred.");
    }
  };

  

  useEffect(() => {
    fetchGallery();
  }, []);

  const fetchGallery = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/gallery');
      setGalleryData(response.data);
    } catch (error) {
      console.error('Error fetching gallery images:', error);
    }
  };

  const fetchOtherArtists = async (currentArtistId) => {
    try {
      const response = await axios.get("http://localhost:8080/api/artists");
      const filteredArtists = response.data.filter((artist) => artist._id !== currentArtistId);
      setOtherArtists(filteredArtists);
    } catch (error) {
      console.error("Error fetching other artists:", error);
    }
  };

  const handleArtistClick = (newArtist) => {
    setArtist(newArtist);
     
  };

  if (error) return <p className="error-message">{error}</p>;
  if (!artist) return <p className="loading">Loading artist details...</p>;

  return (
    <div className="artist-detail-container">
      <div className="artist-card">
        <img 
          src={`http://localhost:8080/uploads/${artist.image}`} 
          alt={artist.name} 
          className="artist-detail-image"
        />
        <div className="artist-info">
          <h2>{artist.name}</h2>
          <p><strong>Skill:</strong> {artist.skill}</p>
          <p><strong>Experience:</strong> {artist.experience} years</p>
          <p className="artist-description">{artist.description}</p>
        </div>
      </div>

      <div className="artist-gallery">
        <h3>{artist.name}'s Work</h3>
        <div className="gallery-grid">
        {galleryData.map((item) => (
          <img 
            key={item._id} 
            src={`http://localhost:8080${item.imageUrl}`} 
            alt="Gallery" 
            className="gallery-image"
          />
        ))}
        </div>
      </div>

      <div className="other-artists">
        <h3>Meet Our Other Artists</h3>
        <div className="artist-list">
          {otherArtists.map((otherArtist) => (
            <div
              key={otherArtist._id}
              className="artist-card-small"
              onClick={() => handleArtistClick(otherArtist)}
            >
              <img
                src={`http://localhost:8080/uploads/${otherArtist.image}`}
                alt={otherArtist.name}
                className="artist-thumbnail"
              />
              <p>{otherArtist.name}</p>
              <button className="view-profile">View Profile</button>
            </div>
          ))}
        </div>
      </div>

      
    </div>
  );
};

export default ArtistDetail;
