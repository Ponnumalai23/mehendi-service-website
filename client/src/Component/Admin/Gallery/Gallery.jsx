import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Gallery.css';
import view from '../Images/view.png';
import Delete from '../Images/delete.png';
const Gallery = () => {
  const [image, setImage] = useState(null);
  const [galleryData, setGalleryData] = useState([]);
  const [showForm, setShowForm] = useState(false);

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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image) {
      alert('Please select an image');
      return;
    }

    const formData = new FormData();
    formData.append('image', image);

    try {
      await axios.post('http://localhost:8080/api/gallery/add', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert('Image uploaded successfully');
      setImage(null);
      fetchGallery();
      setShowForm(false);
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this image?')) return;

    try {
      await axios.delete(`http://localhost:8080/api/gallery/delete/${id}`);
      setGalleryData(galleryData.filter((item) => item._id !== id));
       
    } catch (error) {
      console.error('Error deleting image:', error);
      
    }
  };

  return (
    <div className="gallery-container">
      <h2 className="gallery-header">Gallery</h2>
      <button className="add-service-btn" onClick={() => setShowForm(!showForm)}>
        {showForm ? 'Cancel' : 'Add Image'}
      </button>

      {showForm && (
        <div className="upload-form">
          <form onSubmit={handleSubmit}>
            <input type="file" onChange={(e) => setImage(e.target.files[0])} required />
            <button type="submit">Upload</button>
          </form>
        </div>
      )}

      {galleryData.length > 0 && (
        <table className="gallery-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {galleryData.slice(0,5).map((item) => (
              <tr key={item._id}>
                <td>
                  <img src={`http://localhost:8080${item.imageUrl}`} alt="Gallery" width="100" height="80" />
                </td>
                <td  className="action-buttons">
                  <button  className="icon-btn" onClick={() => window.open(`http://localhost:8080${item.imageUrl}`, '_blank')}>
                       <img src={view} alt="View" />
                  </button>
                  &nbsp;
                  <button className="icon-btn" onClick={() => handleDelete(item._id)}>
                    <img src={Delete} alt="Delete" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Gallery;
