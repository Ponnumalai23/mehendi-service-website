import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './ClientGallery.css';

const ClientGallery  = () => {
  const [galleryData, setGalleryData] = useState([]);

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

  return (
    <section className="section" id="clientgallery">
    <div className="gallery--container">
      <h2 className="gallery-header">Our Gallery</h2>
      <p className="gallery-description">Experience the beauty of mehendi art through our gallery featuring <br /> a curated selection of our finest designs.</p>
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
    </section>
  );
};

export default ClientGallery ;
